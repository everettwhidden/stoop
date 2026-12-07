import { NYC_BOUNDS } from "@/lib/constants";

const TILE_SIZE = 512;
const EDGE_PADDING = 24;

// Web Mercator: the whole world is a 1x1 square, with y pointing down.
const toX = (lng: number) => (lng + 180) / 360;
const toY = (lat: number) =>
  0.5 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / (2 * Math.PI);
const toLng = (x: number) => x * 360 - 180;
const toLat = (y: number) =>
  (Math.atan(Math.sinh((0.5 - y) * 2 * Math.PI)) * 180) / Math.PI;

// For a map of this size in pixels: the zoom where the whole city just fits,
// and the area visible at that zoom, as [west, south, east, north].
export function getMapLimits(width: number, height: number) {
  const [west, south, east, north] = NYC_BOUNDS;
  const left = toX(west);
  const right = toX(east);
  const top = toY(north);
  const bottom = toY(south);

  const worldSize = Math.min(
    Math.max(width - EDGE_PADDING * 2, 1) / (right - left),
    Math.max(height - EDGE_PADDING * 2, 1) / (bottom - top),
  );
  const centerX = (left + right) / 2;
  const centerY = (top + bottom) / 2;
  const halfWidth = width / worldSize / 2;
  const halfHeight = height / worldSize / 2;

  const maxBounds: [number, number, number, number] = [
    toLng(centerX - halfWidth),
    toLat(centerY + halfHeight),
    toLng(centerX + halfWidth),
    toLat(centerY - halfHeight),
  ];
  return { minZoom: Math.log2(worldSize / TILE_SIZE), maxBounds };
}
