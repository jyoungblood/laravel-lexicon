# Lexicon

**Laravel Lexicon** is a visual guide to Laravel and its ecosystem.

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

An interactive isometric application map, a step-by-step request walkthrough, and a searchable glossary of 125 entries. Select a concept to see its details below the full-width map. Exploring and filtering leave the address bar unchanged. Opening a link with a valid `term` adds the concept to the browser title, as in “Storage | Laravel Lexicon”. The glossary starts with Laravel as the provider. Select “All providers” to see the full catalog. Code examples appear in the map details. Each title links to its primary documentation.

The default exploration is **The Workshop**: 61 selectable concepts arranged as grey, outlined machinery on a white drafting surface. Exploded stacks show dependencies and conceptual relationships. Callouts identify the machines; selection reveals definitions, code locations, related pieces, and documentation. Color appears on interaction. Use “Follow a request” in the header to trace an example through the scene. The [original Cube](_ref/README.md) is archived separately.

Drag to rotate. Hold Cmd or Shift while scrolling to zoom, or use pinch / the vertical + and − buttons at the top-right. Ordinary scrolling moves the page. Keyboard controls: arrow keys rotate, `+` / `-` zoom, and `Home` restores the initial view. Select a machine or label to see its definition. If WebGL2 is unavailable, the guide shows an accessible list.

- [Ecosystem reference and sources](docs/ecosystem-research.md)
- [Experience, visual direction, and content model](docs/guide-blueprint.md)
- [Workshop layout, visual model, and implementation notes](docs/the-workshop.md)

The glossary focuses on Laravel PHP 13.x. It covers core concepts, tools for common tasks, and selected community packages. Research checked December 7, 2026.

## Run locally

Open [lexicon.test](http://lexicon.test/) in Flock. It serves the project root without a separate development server.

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

Deploy only the contents of `dist/` to a static host. The build and tests work without `_ref/`. The build excludes all reference files from deployment. No backend or database is required.

## Editing the guide

- `docs/ecosystem-research.md` contains the sourced inventory. Run `npm run catalog` after updating its tables.
- `src/catalog.js` supplies short map definitions, classifications, relationships, and walkthrough steps.
- `src/app.js` connects the map, search, filters, details, and URL state.
- `src/workshop/layout.js` defines the Workshop's concepts, positions, shapes, relationships, and code locations.
- `src/workshop/scene.js` builds actual Three.js geometry, stippled surfaces, exploded guides, and highlights.
- `src/workshop/map.js` connects WebGL, picking, callouts, camera controls, and cleanup.
- `src/workshop/labels.js` lays out readable callouts without overlap.
- `src/camera.js` configures the perspective camera and Three.js OrbitControls.
- `src/styles.css` contains the responsive design, including the mobile layer list.

The official Laravel mark comes from [laravel/art](https://github.com/laravel/art/blob/master/laravel-logo.svg). Fonts load from Google Fonts with local sans-serif and monospace fallbacks.

Automated tests exercise actual Three.js geometry, raycasting, and OrbitControls with a DOM implementation, without a GPU or browser. WebGL output and visual layout still need human verification; browser preview/debugging is intentionally not part of this project's agent workflow.
