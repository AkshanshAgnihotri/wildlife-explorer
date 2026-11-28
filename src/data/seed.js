
"use strict";

const { db } = require("../config/db");
const animals = require("./seedAnimals");
const animalProfiles = require("./animalProfiles");

function syncAnimalProfiles() {
  const findAnimal = db.prepare(
    "SELECT id FROM animals WHERE scientific_name = ?"
  );

  const upsertProfile = db.prepare(`
    INSERT INTO animal_profiles (animal_id, profile_json)
    VALUES (?, ?)
    ON CONFLICT(animal_id) DO UPDATE SET
      profile_json = excluded.profile_json,
      updated_at = datetime('now')
  `);

  const syncMany = db.transaction(() => {
    for (const [scientificName, profile] of Object.entries(animalProfiles)) {
      const animal = findAnimal.get(scientificName);

      if (!animal) {
        console.warn(`No animal found for profile: ${scientificName}`);
        continue;
      }

      upsertProfile.run(animal.id, JSON.stringify(profile));
    }
  });

  syncMany();
}

function seedIfEmpty() {
  const findAnimal = db.prepare(
    "SELECT id FROM animals WHERE scientific_name = ?"
  );

  const insertAnimal = db.prepare(`
    INSERT INTO animals
      (
        name,
        scientific_name,
        category,
        habitat,
        conservation_status,
        icon,
        diet,
        lifespan,
        population,
        description,
        fun_fact
      )
    VALUES
      (
        @name,
        @scientific_name,
        @category,
        @habitat,
        @conservation_status,
        @icon,
        @diet,
        @lifespan,
        @population,
        @description,
        @fun_fact
      )
  `);

  const addMissingAnimals = db.transaction(() => {
    let insertedCount = 0;

    for (const animal of animals) {
      const existing = findAnimal.get(animal.scientific_name);

      if (existing) {
        continue;
      }

      insertAnimal.run(animal);
      insertedCount += 1;
    }

    return insertedCount;
  });

  const insertedCount = addMissingAnimals();

  syncAnimalProfiles();

  const finalCount = db
    .prepare("SELECT COUNT(*) AS count FROM animals")
    .get().count;

  return {
    seeded: insertedCount > 0,
    insertedCount,
    count: finalCount,
    profilesSynced: Object.keys(animalProfiles).length
  };
}

module.exports = { seedIfEmpty };
