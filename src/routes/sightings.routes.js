"use strict";

const express = require("express");
const { db } = require("../config/db");
const { requireAuth, optionalAuth } = require("../middleware/auth");
const { isNonEmptyString, validate } = require("../utils/validators");

const router = express.Router();

function optionalCoordinate(value, min, max) {
  if (value === undefined || value === null) return true;
  if (typeof value !== "number" && typeof value !== "string") return false;
  if (typeof value === "string" && value.trim() === "") return false;
  const number = Number(value);
  return Number.isFinite(number) && number >= min && number <= max;
}

function hasCoordinatePair(body) {
  const hasLatitude = body.latitude !== undefined && body.latitude !== null;
  const hasLongitude = body.longitude !== undefined && body.longitude !== null;
  return hasLatitude === hasLongitude;
}

const sightingSchema = {
  animal_id: (value) => Number.isInteger(Number(value)) && Number(value) > 0,
  location: (value) => isNonEmptyString(value, { min: 1, max: 150 }),
  seen_on: (value) => isNonEmptyString(value, { min: 1, max: 40 }),
  notes: (value) => value === undefined || value === null || value === "" || isNonEmptyString(value, { min: 1, max: 1000 }),
  latitude: (value) => optionalCoordinate(value, -90, 90),
  longitude: (value) => optionalCoordinate(value, -180, 180),
};

function getSightingDetails(id, user = null) {
  const row = db
    .prepare(`
      SELECT
        sightings.*,
        users.username,
        animals.name AS animal_name,
        animals.icon AS animal_icon,
        animals.scientific_name
      FROM sightings
      JOIN users ON users.id = sightings.user_id
      JOIN animals ON animals.id = sightings.animal_id
      WHERE sightings.id = ?
    `)
    .get(id);

  if (!row) return null;
  return {
    ...row,
    is_owner: Boolean(user && user.id === row.user_id),
  };
}

// GET /api/sightings?animalId=&userId=&page=&pageSize= - public feed
router.get("/", optionalAuth, (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const pageSize = Math.min(Math.max(parseInt(req.query.pageSize, 10) || 20, 1), 100);
    const offset = (page - 1) * pageSize;
    const clauses = [];
    const params = {};

    if (req.query.animalId) {
      clauses.push("sightings.animal_id = @animalId");
      params.animalId = req.query.animalId;
    }
    if (req.query.userId) {
      clauses.push("sightings.user_id = @userId");
      params.userId = req.query.userId;
    }

    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    const total = db
      .prepare(`SELECT COUNT(*) AS c FROM sightings ${where}`)
      .get(params).c;

    const rows = db
      .prepare(`
        SELECT
          sightings.*,
          users.username,
          animals.name AS animal_name,
          animals.icon AS animal_icon,
          animals.scientific_name
        FROM sightings
        JOIN users ON users.id = sightings.user_id
        JOIN animals ON animals.id = sightings.animal_id
        ${where}
        ORDER BY sightings.seen_on DESC, sightings.id DESC
        LIMIT @limit OFFSET @offset
      `)
      .all({ ...params, limit: pageSize, offset });

    const sightings = rows.map((row) => ({
      ...row,
      is_owner: Boolean(req.user && req.user.id === row.user_id),
    }));

    res.json({ total, page, pageSize, sightings });
  } catch (error) {
    next(error);
  }
});

router.post("/", requireAuth, (req, res, next) => {
  try {
    const body = req.body || {};
    const errors = validate(body, sightingSchema);
    if (errors.length) {
      return res.status(400).json({
        error: `Invalid or missing fields: ${errors.join(", ")}`,
      });
    }
    if (!hasCoordinatePair(body)) {
      return res.status(400).json({
        error: "Latitude and longitude must be provided together.",
      });
    }

    const animal = db.prepare("SELECT id FROM animals WHERE id = ?").get(Number(body.animal_id));
    if (!animal) {
      return res.status(404).json({ error: "That animal doesn't exist." });
    }

    const latitude = body.latitude == null ? null : Number(body.latitude);
    const longitude = body.longitude == null ? null : Number(body.longitude);

    const info = db
      .prepare(`
        INSERT INTO sightings
          (user_id, animal_id, location, seen_on, notes, latitude, longitude)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        req.user.id,
        Number(body.animal_id),
        body.location.trim(),
        body.seen_on,
        body.notes ? body.notes.trim() : null,
        latitude,
        longitude,
      );

    const sighting = getSightingDetails(info.lastInsertRowid, req.user);
    const io = req.app.get("io");
    if (io) io.emit("sighting:new", sighting);

    return res.status(201).json({ sighting });
  } catch (error) {
    next(error);
  }
});

function assertOwner(req, res) {
  const sighting = db.prepare("SELECT * FROM sightings WHERE id = ?").get(req.params.id);
  if (!sighting) {
    res.status(404).json({ error: "Sighting not found." });
    return null;
  }
  if (sighting.user_id !== req.user.id && req.user.role !== "admin") {
    res.status(403).json({ error: "You can only modify your own sightings." });
    return null;
  }
  return sighting;
}

router.put("/:id", requireAuth, (req, res, next) => {
  try {
    const current = assertOwner(req, res);
    if (!current) return;

    const merged = { ...current, ...(req.body || {}) };
    const errors = validate(merged, sightingSchema);
    if (errors.length) {
      return res.status(400).json({ error: `Invalid or missing fields: ${errors.join(", ")}` });
    }
    if (!hasCoordinatePair(merged)) {
      return res.status(400).json({
        error: "Latitude and longitude must be provided together.",
      });
    }

    db.prepare(`
      UPDATE sightings
      SET location = ?, seen_on = ?, notes = ?, animal_id = ?, latitude = ?, longitude = ?
      WHERE id = ?
    `).run(
      merged.location.trim(),
      merged.seen_on,
      merged.notes ? String(merged.notes).trim() : null,
      Number(merged.animal_id),
      merged.latitude == null ? null : Number(merged.latitude),
      merged.longitude == null ? null : Number(merged.longitude),
      req.params.id,
    );

    const updated = getSightingDetails(req.params.id, req.user);
    const io = req.app.get("io");
    if (io) io.emit("sighting:updated", updated);
    return res.json({ sighting: updated });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", requireAuth, (req, res, next) => {
  try {
    const sighting = assertOwner(req, res);
    if (!sighting) return;

    db.prepare("DELETE FROM sightings WHERE id = ?").run(req.params.id);
    const io = req.app.get("io");
    if (io) io.emit("sighting:deleted", { id: Number(req.params.id) });
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
