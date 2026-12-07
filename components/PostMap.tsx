"use client";

import { useRef } from "react";
import {
  AttributionControl,
  Layer,
  Map,
  Marker,
  NavigationControl,
  Source,
  type MapRef,
  type MapStyleDataEvent,
} from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { MapLimits } from "@/components/MapLimits";
import { MAP_STYLE_URL, NYC_VIEW, OUTSIDE_NYC_URL } from "@/lib/constants";
import { LOCATION_TYPES, type Post } from "@/lib/posts";

// Hides the dashed city, borough and state lines that come with the map style.
function hideBoundaryLines({ target: map }: MapStyleDataEvent) {
  for (const id of map.getLayersOrder()) {
    const layer = map.getLayer(id);
    if (
      layer?.type === "line" &&
      layer.sourceLayer === "boundary" &&
      map.getLayoutProperty(id, "visibility") !== "none"
    ) {
      map.setLayoutProperty(id, "visibility", "none");
    }
  }
}

type PostMapProps = {
  posts: Post[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onClear: () => void;
};

export function PostMap({
  posts,
  selectedId,
  onSelect,
  onClear,
}: PostMapProps) {
  const mapRef = useRef<MapRef>(null);

  function selectPost(post: Post) {
    onSelect(post.id);

    const map = mapRef.current;
    if (!map) return;
    // Keep the pin centered in the part of the map the panel doesn't cover.
    const { clientHeight } = map.getContainer();
    const isDesktop = window.matchMedia("(width >= 48rem)").matches;
    map.flyTo({
      center: [post.longitude, post.latitude],
      zoom: Math.max(map.getZoom(), 14.5),
      offset: isDesktop ? [-192, 0] : [0, -clientHeight / 4],
      duration: 1200,
    });
  }

  return (
    <Map
      ref={mapRef}
      initialViewState={NYC_VIEW}
      dragRotate={false}
      touchPitch={false}
      maxPitch={0}
      mapStyle={MAP_STYLE_URL}
      onClick={onClear}
      onStyleData={hideBoundaryLines}
      attributionControl={false}
    >
      <MapLimits />
      {/* Bottom left so the desktop panel never covers the map credits. */}
      <AttributionControl position="bottom-left" compact />
      <NavigationControl position="top-left" showCompass={false} />
      <Source id="outside-nyc" type="geojson" data={OUTSIDE_NYC_URL}>
        <Layer
          id="outside-nyc"
          type="fill"
          paint={{ "fill-color": "#a8a29e", "fill-opacity": 0.7 }}
        />
      </Source>
      {posts.map((post) => {
        const isSelected = post.id === selectedId;
        return (
          <Marker
            key={post.id}
            longitude={post.longitude}
            latitude={post.latitude}
            style={{ zIndex: isSelected ? 1 : 0 }}
            onClick={(event) => {
              // Otherwise the map also gets this click and closes the panel.
              event.originalEvent.stopPropagation();
              selectPost(post);
            }}
          >
            <button
              type="button"
              data-post-id={post.id}
              aria-label={`${post.title}, ${post.placeName}`}
              aria-pressed={isSelected}
              className={`flex size-8 cursor-pointer items-center justify-center rounded-full border-2 text-base shadow-md transition-transform hover:scale-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isSelected
                  ? "scale-125 border-white bg-neutral-900"
                  : "border-neutral-900 bg-white"
              }`}
            >
              <span aria-hidden="true">
                {LOCATION_TYPES[post.locationType].emoji}
              </span>
            </button>
          </Marker>
        );
      })}
    </Map>
  );
}
