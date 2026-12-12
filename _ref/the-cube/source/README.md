# Anatomy of Laravel

A visual guide to the framework and its ecosystem.

**Saved baseline:** [The Cube](http://laravel-sandwich.test/visualizers/the-cube/) · [snapshot notes and restore instructions](visualizers/the-cube/README.md). Keep new visualizer experiments outside that frozen directory.

## Start here

**Laravel gives your application a structure and a set of reusable capabilities. You choose which ones to use.**

| Name | Plain English |
| --- | --- |
| Route | Connects a URL and HTTP method to your code. |
| Middleware | Checks or changes requests and responses. |
| Controller | Handles a request and returns a response. |
| Model / Eloquent | Your database record class / Laravel's system for working with those classes. |
| View / Blade | Your page template / Laravel's template language. |
| Service | A class that does a job for other code; often one you write. |
| Container | Creates objects and supplies their dependencies. |
| Service provider | Registers and initializes application components. |
| Facade | A convenient way to call an underlying Laravel service. |
| Artisan | Laravel's command-line interface. |

Example: **request → route → controller → model → view → response**. Middleware wraps request handling; models and views are optional in this simplified example. [Official lifecycle](https://laravel.com/php/docs/13.x/lifecycle).

## Explore further

An interactive isometric application map, a step-by-step request walkthrough, and a searchable glossary of 192 entries. Selection, search, and filters are shareable through the page URL.

The map is one stack of six square layers, colored by role. Foundational components have wider slices; names are centered on the block faces in darker shades of each layer's color. “Follow a request” highlights a walkthrough on the same stack. Drag to rotate. Hold Cmd or Shift while scrolling to zoom, or use pinch / the vertical + and − buttons at the top-right. Ordinary scrolling moves the page. The stack stays centered. Keyboard controls: arrow keys rotate, `+` / `-` zoom, and `Home` restores the initial view. Definitions appear on selection, without hover tooltips.

- [Ecosystem reference and sources](docs/ecosystem-research.md)
- [Experience, visual direction, and content model](docs/guide-blueprint.md)

The proposed first release focuses on Laravel PHP 13.x. Other language frameworks are identified separately. Research checked December 7, 2026.

## Run locally

Preview with Flock at **http://laravel-sandwich.test/**. Flock serves the project root; no separate development server is needed.

Node.js 22 or later is needed only for the development scripts and tests. Three.js is bundled locally with esbuild; no CDN or application server is needed.

```sh
npm install
npm run build
```

An optional standalone server is available via `npm run dev` for environments without Flock.

```sh
npm test       # Three.js geometry/controls, catalog, state, and DOM checks
npm run build  # Rebuild public/app.js for Flock and the static dist/ output
npm run watch  # Optional source watcher for Flock; starts no server
```

Deploy the contents of `dist/` to any static host. No backend or database is required.

## Editing the guide

- `docs/ecosystem-research.md` contains the sourced inventory. Run `npm run catalog` after updating its tables.
- `src/catalog.js` supplies short map definitions, classifications, relationships, and walkthrough steps.
- `src/app.js` connects the map, search, filters, details, and URL state.
- `src/scene.js` creates Three.js box meshes, zone materials, and highlight states.
- `src/map.js` owns WebGL rendering, textured face labels, raycast selection, and resource cleanup.
- `src/lighting.js` supplies neutral matte lighting and cached shadows between layers.
- `src/camera.js` configures the perspective camera and Three.js OrbitControls.
- `src/styles.css` contains the responsive design, including the mobile layer list.

The official Laravel mark comes from [laravel/art](https://github.com/laravel/art/blob/master/laravel-logo.svg). Fonts load from Google Fonts with local sans-serif and monospace fallbacks.

Automated tests exercise actual Three.js geometry, raycasting, and OrbitControls with a DOM implementation, without a GPU or browser. WebGL output and visual layout still need human verification; browser preview/debugging is intentionally not part of this project's agent workflow.

The stack has equal width, height, and depth, with padded face labels. Drag or use arrow keys to rotate horizontally and vertically. Only the camera moves: the cube dimensions, layer geometry, and object scales stay fixed. Panning and cursor-centered zoom are disabled so the stack stays horizontally and vertically centered. Home restores the initial view. Group labels use a lighter color and regular weight.

Selected blocks and the active request step use deep shades of their own zone color across all three faces. Related blocks use a distinct medium shade, with light lettering on both highlight states.

The renderer uses [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer) with a 40° perspective camera, a low starting elevation matched to the reference screenshot, and close default framing. A projection offset keeps the visible silhouette centered during rotation and zoom. Zoom moves the camera toward or away from the cube. Matte Lambert materials, neutral ambient and directional lighting, and soft shadows add depth while preserving the zone hues; GPU depth testing handles occlusion. Labels are canvas textures on 3D planes, not CSS overlays. Frames render on interaction or resize, with device pixel ratio capped at 2. The layer list is available on every screen and is the fallback if WebGL2 is unavailable.

Lighting uses [MeshLambertMaterial](https://threejs.org/docs/pages/MeshLambertMaterial.html) and a filtered directional shadow map. Shadow resources are disposed with the scene; the static shadow map is reused during camera movement.
