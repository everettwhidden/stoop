# Stoop (placeholder name) — NYC Blog Map

## What it is
A web app with an interactive map of NYC where users pin blog posts to specific locations. A map-based encyclopedia of NYC culture, written by New Yorkers.

## What makes it different from Google Maps
Pins aren't limited to businesses. A post can be about any location: a street intersection, a block, a restaurant or bodega, a park, a subway station, anything with a place on the map.

## Users
- Every user lists where they're from: city, borough, and optionally neighborhood (or another place entirely).
- This shows readers whether a post comes from a native New Yorker.

## Core features
- Write a blog post and pin it to a location
- Like / dislike, favorite, reply
- Q&A: users ask, natives answer (planned)

## Purpose and tone
- A community for New Yorkers where natives teach newcomers the culture: local favorites, unwritten rules, the cheeky things you only know if you are from nyc.
- Welcoming to newcomers, no hating on transplants.
- UI will feel human and NYC, not generic tech (details later).

## Tech stack
- Frontend: Next.js (App Router) + TypeScript + Tailwind
- Map: MapLibre GL via react-map-gl, tiles from MapTiler, place search via a geocoding API
- Backend: Supabase (Postgres + PostGIS, Auth, Storage)
- Hosting: Vercel
- Later: FastAPI (Python) for spam detection, ranking, recommendations
- Conventional, widely known tools only so others can collaborate.
- Plan to make it open source

## Conventions
- Product name lives in one constant (SITE_NAME). Never hardcode it in the UI.
- Database changes go in as Supabase CLI migration files, committed to the repo.
- Load only pins in the visible map area; spatial index on location.
- posts has score + is_flagged columns; store one row per vote.

## Build order
Thin vertical slices, each working and deployed:
setup → map with hardcoded pins → posts from Supabase → login + profiles → create posts → votes/favorites/replies → Q&A