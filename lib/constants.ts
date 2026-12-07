export const SITE_NAME = "Stoop";

// Temporary tiles (free, no API key). Swap this URL when we move to MapTiler.
export const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

export const NYC_VIEW = {
  longitude: -73.96,
  latitude: 40.72,
  zoom: 10.8,
};

// The five boroughs: [west, south, east, north]. Zooming out stops once this
// whole area fits on screen.
export const NYC_BOUNDS = [-74.259, 40.476, -73.7, 40.918] as const;

// Everything outside the five boroughs, greyed out on the map.
// Made from NYC Planning's borough boundaries (water included).
export const OUTSIDE_NYC_URL = "/outside-nyc.geojson";
