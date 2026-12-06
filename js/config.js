/**
 * Central API & Mock Data Configuration (Requirement H3)
 * Switch USE_MOCK_DATA to false and update ENDPOINTS next semester
 * when connecting to the backend server and third-party APIs.
 */
export const APP_CONFIG = Object.freeze({
  USE_MOCK_DATA: true,
  REQUEST_TIMEOUT_MS: 5000,
  SITE_BASE_URL: "https://prague-outdoors.example",
  ENDPOINTS: Object.freeze({
    places: "../data/places.json",
    trails: "../data/trails.json",
    events: "../data/events.json",
    local: "../data/local.json",
    weather: "../data/weather.json",
    mapPoints: "../data/map-points.json",
    contactSubmit: "../data/contact-response.json"
  }),
  THIRD_PARTY_PLACEHOLDERS: Object.freeze({
    weatherProvider: "Open-Meteo / Czech Hydrometeorological Institute (next semester)",
    mapProvider: "Mapy.cz / Leaflet + OpenStreetMap tiles (next semester)",
    pragueCoordinates: { lat: 50.0755, lon: 14.4378 }
  })
});
