import { useEffect, useMemo, useRef, useState } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";

const INDIA_CENTER = [22.5, 79];
// Reverse geocoding cache and request queue
const reverseGeocodeCache = new Map();

let reverseGeocodeQueue = Promise.resolve();
let lastReverseRequestAt = 0;

async function reverseGeocode(latitude, longitude) {
  const cacheKey = `${latitude.toFixed(5)},${longitude.toFixed(5)}`;

  if (reverseGeocodeCache.has(cacheKey)) {
    return reverseGeocodeCache.get(cacheKey);
  }

  const request = reverseGeocodeQueue.then(async () => {
    if (reverseGeocodeCache.has(cacheKey)) {
      return reverseGeocodeCache.get(cacheKey);
    }

    // Respect Nominatim's one-request-per-second limit
    const wait = Math.max(
      0,
      1100 - (Date.now() - lastReverseRequestAt)
    );

    if (wait > 0) {
      await new Promise((resolve) => setTimeout(resolve, wait));
    }

    lastReverseRequestAt = Date.now();

    const url = new URL(
      "https://nominatim.openstreetmap.org/reverse"
    );

    url.search = new URLSearchParams({
      format: "jsonv2",
      lat: latitude,
      lon: longitude,
      zoom: "14",
      addressdetails: "1",
    }).toString();

    const response = await fetch(url, {
      headers: {
        "Accept-Language": "en",
      },
      referrerPolicy: "strict-origin-when-cross-origin",
    });

    if (!response.ok) {
      throw new Error("Location lookup failed");
    }

    const data = await response.json();
    const address = data.address || {};

    const locality =
      address.city ||
      address.town ||
      address.village ||
      address.hamlet ||
      address.municipality ||
      address.suburb ||
      address.county ||
      address.state_district;

    const location = [
      locality,
      address.state,
      address.country,
    ]
      .filter((value, index, array) =>
        value && array.indexOf(value) === index
      )
      .join(", ") || data.name || data.display_name;

    if (!location) {
      throw new Error("Location name unavailable");
    }

    reverseGeocodeCache.set(cacheKey, location);

    return location;
  });

  reverseGeocodeQueue = request.catch(() => null);

  return request;
}
const TILE_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

function readCoordinate(value, min, max) {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= min && number <= max
    ? number
    : null;
}

function normalizeSightings(sightings) {
  if (!Array.isArray(sightings)) return [];
  return sightings
    .map((sighting) => {
      const latitude = readCoordinate(sighting?.latitude, -90, 90);
      const longitude = readCoordinate(sighting?.longitude, -180, 180);
      if (latitude === null || longitude === null) return null;
      return { ...sighting, latitude, longitude };
    })
    .filter(Boolean);
}

function MapFrame({ children, className, height }) {
  return (
    <div className={className} style={{ height, width: "100%", minHeight: 220 }}>
      {children}
    </div>
  );
}

function FitMapToSightings({ points }) {
  const map = useMap();
  const safePoints = Array.isArray(points) ? points : [];
  const signature = safePoints
    .map((point) => `${point?.id ?? ""}:${point?.latitude ?? ""}:${point?.longitude ?? ""}`)
    .join("|");

  useEffect(() => {
    if (safePoints.length === 0) {
      map.setView(INDIA_CENTER, 4);
      return;
    }
    if (safePoints.length === 1) {
      map.setView([safePoints[0].latitude, safePoints[0].longitude], 8, {
        animate: true,
      });
      return;
    }
    const bounds = L.latLngBounds(
      safePoints.map((point) => [point.latitude, point.longitude]),
    );
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 9, animate: true });
  }, [map, signature]);

  return null;
}

function CenterOnSelection({ latitude, longitude }) {
  const map = useMap();
  useEffect(() => {
    if (latitude === null || longitude === null) return;
    map.setView([latitude, longitude], Math.max(map.getZoom(), 8), {
      animate: true,
    });
  }, [map, latitude, longitude]);
  return null;
}

function MapClickHandler({ onSelect, onLookupStatus }) {
  const latestClick = useRef(0);

  useMapEvents({
    click: async (event) => {
      const clickId = ++latestClick.current;

      const coordinates = {
        latitude: Number(event.latlng.lat.toFixed(6)),
        longitude: Number(event.latlng.lng.toFixed(6)),
      };

      // Immediately show the selected marker
      onSelect?.({
        ...coordinates,
        location: "",
      });

      onLookupStatus?.("Finding location name...");

      try {
        const location = await reverseGeocode(
          coordinates.latitude,
          coordinates.longitude
        );

        // Ignore an older lookup if the user clicked elsewhere
        if (clickId !== latestClick.current) return;

        onSelect?.({
          ...coordinates,
          location,
        });

        onLookupStatus?.(`Location found: ${location}`);
      } catch (error) {
        if (clickId !== latestClick.current) return;

        onLookupStatus?.(
          "Location name unavailable. You can enter it manually."
        );
      }
    },
  });

  return null;
}

export function LiveSightingsMap({ sightings = [], liveConnected = false }) {
  const [tileError, setTileError] = useState(false);
  const points = useMemo(() => normalizeSightings(sightings), [sightings]);

  return (
    <section className="live-map-panel" aria-label="Live wildlife sightings map">
      <div className="live-map-heading">
        <div>
          <span className="live-map-eyebrow">WILDLIFE EXPLORER</span>
          <h2>Live <em>field map</em></h2>
          <p>Explore community sightings with verified GPS coordinates.</p>
        </div>
        <span className={`live-map-connection${liveConnected ? " is-live" : ""}`}>
          <span className="live-status-dot" />
          {liveConnected ? "LIVE CONNECTION" : "CONNECTING"}
        </span>
      </div>

      <MapFrame className="live-map-canvas" height={460}>
        <MapContainer
          center={INDIA_CENTER}
          zoom={4}
          scrollWheelZoom
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution={TILE_ATTRIBUTION}
            url={TILE_URL}
            eventHandlers={{ tileerror: () => setTileError(true) }}
          />
          <FitMapToSightings points={points} />
          {points.map((sighting) => (
            <CircleMarker
              key={sighting.id ?? `${sighting.latitude},${sighting.longitude}`}
              center={[sighting.latitude, sighting.longitude]}
              radius={10}
              pathOptions={{
                color: "#193525",
                weight: 2,
                fillColor: "#c9e58d",
                fillOpacity: 0.96,
              }}
            >
              <Popup>
                <div className="wildlife-map-popup">
                  <strong>
                    {sighting.animal_icon ? `${sighting.animal_icon} ` : ""}
                    {sighting.animal_name || "Wildlife sighting"}
                  </strong>
                  {sighting.scientific_name && <em>{sighting.scientific_name}</em>}
                  <span>{sighting.location || "Location not specified"}</span>
                  {sighting.seen_on && <span>Seen: {sighting.seen_on}</span>}
                  {sighting.username && <span>Reported by: {sighting.username}</span>}
                  {sighting.notes && <p>{sighting.notes}</p>}
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
        {points.length === 0 && (
          <div className="live-map-empty">
            <strong>No GPS sightings yet</strong>
            <span>Select a point on the form map when you submit a new sighting.</span>
          </div>
        )}
        {tileError && (
          <div className="live-map-fallback" role="status">
            <strong>Map tiles could not load</strong>
            <span>Check your internet connection. OpenStreetMap tiles are provided separately from the app.</span>
          </div>
        )}
      </MapFrame>
      <div className="live-map-footer">
        <span>
          {points.length} geotagged {points.length === 1 ? "sighting" : "sightings"} on map
        </span>
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap contributors
        </a>
      </div>
    </section>
  );
}
export function SightingLocationPicker({
  position = null,
  onChange,
}) {
  const [lookupStatus, setLookupStatus] = useState("");

  const latitude = readCoordinate(
    position?.latitude, -90, 90
  );

  const longitude = readCoordinate(
    position?.longitude, -180, 180
  );

  const hasPosition =
    latitude !== null && longitude !== null;

  const center = hasPosition
    ? [latitude, longitude]
    : INDIA_CENTER;

  return (
    <div className="sighting-location-picker">
      <MapFrame height={320}>
        <MapContainer
          center={center}
          zoom={hasPosition ? 9 : 4}
          scrollWheelZoom
          style={{
            height: "100%",
            width: "100%",
          }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapClickHandler
            onSelect={onChange}
            onLookupStatus={setLookupStatus}
          />

          {hasPosition && (
            <CircleMarker
              center={[latitude, longitude]}
              radius={10}
              pathOptions={{
                color: "#193525",
                weight: 2,
                fillColor: "#c9e58d",
                fillOpacity: 0.95,
              }}
            >
              <Popup>Selected sighting location</Popup>
            </CircleMarker>
          )}
        </MapContainer>
      </MapFrame>

      <p
        className="sighting-location-picker__hint"
        role="status"
        aria-live="polite"
      >
        {lookupStatus ||
          "Click the map to select a location. Its name will be filled automatically."}
      </p>

      {hasPosition && (
        <p className="sighting-location-picker__coordinates">
          Latitude: {latitude.toFixed(6)} ·
          Longitude: {longitude.toFixed(6)}
        </p>
      )}
    </div>
  );
}