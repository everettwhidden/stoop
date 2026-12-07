export type LocationType = "business" | "intersection" | "park" | "subway";

export type Post = {
  id: string;
  title: string;
  body: string;
  locationType: LocationType;
  placeName: string;
  longitude: number;
  latitude: number;
  author: {
    name: string;
    from: string;
    isNative: boolean;
  };
};

export const LOCATION_TYPES: Record<
  LocationType,
  { label: string; emoji: string }
> = {
  business: { label: "Bodega", emoji: "🥪" },
  intersection: { label: "Intersection", emoji: "🚦" },
  park: { label: "Park", emoji: "🌳" },
  subway: { label: "Subway station", emoji: "🚇" },
};

// Example posts with made-up authors. Replaced by Supabase in the next step.
export const EXAMPLE_POSTS: Post[] = [
  {
    id: "rockys-deli",
    title: "Know the Brooklyn Tech schedule",
    body: "This deli is full of Brooklyn Tech students from 7:30 to 9:00am and again from 2:00 to 4:30pm, so try to avoid this corner at those times lol",
    locationType: "business",
    placeName: "Rocky's Deli, Fulton St & Fort Greene Pl",
    longitude: -73.9764188,
    latitude: 40.6872429,
    author: { name: "Dre", from: "Fort Greene, Brooklyn", isNative: true },
  },
  {
    id: "atlantic-and-court",
    title: "My favorite intersection in the entire city",
    body: "It has a Trader Joe's, a YMCA, and a nice Japanese spot for cheap onigiri.",
    locationType: "intersection",
    placeName: "Atlantic Ave & Court St, Brooklyn",
    longitude: -73.9923676,
    latitude: 40.6896884,
    author: { name: "Sam", from: "Columbus, Ohio", isNative: false },
  },
  {
    id: "jj-byrne",
    title: "JJ Byrne Park",
    body: "This was my childhood lmao",
    locationType: "park",
    placeName: "J.J. Byrne Playground, Park Slope",
    longitude: -73.9841181,
    latitude: 40.6727719,
    author: { name: "Marisol", from: "Park Slope, Brooklyn", isNative: true },
  },
  {
    id: "bergen-st",
    title: "Check your direction before you tap",
    body: "This station makes you cross the street if you wanna go the opposite way, so keep that in mind before tapping your OMNY.",
    locationType: "subway",
    placeName: "Bergen St station (F, G), at Smith St",
    longitude: -73.990862,
    latitude: 40.686145,
    author: { name: "Kev", from: "Astoria, Queens", isNative: true },
  },
];
