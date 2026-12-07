import { useEffect } from "react";
import { useMap } from "react-map-gl/maplibre";
import { getMapLimits } from "@/lib/mapLimits";

// Stops people from zooming or panning away from NYC, on any screen size.
export function MapLimits() {
  const { current: mapRef } = useMap();

  useEffect(() => {
    const map = mapRef?.getMap();
    if (!map) return;

    function applyLimits() {
      if (!map) return;
      const { clientWidth, clientHeight } = map.getContainer();
      if (!clientWidth || !clientHeight) return;
      const { minZoom, maxBounds } = getMapLimits(clientWidth, clientHeight);
      map.setMinZoom(minZoom);
      // MapLibre keeps a copy of the camera until a move ends, and that copy
      // would overwrite new bounds. This clears it, so set the bounds last.
      map.jumpTo({});
      map.setMaxBounds(maxBounds);
    }

    applyLimits();
    map.touchZoomRotate.disableRotation();
    map.keyboard.disableRotation();
    map.on("resize", applyLimits);
    return () => {
      map.off("resize", applyLimits);
    };
  }, [mapRef]);

  return null;
}
