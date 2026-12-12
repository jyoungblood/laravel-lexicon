# The Cube — frozen v1

Accepted state saved December 7, 2026. This is a separate, self-contained visualizer baseline. Do not edit this directory when exploring alternatives.

Open the saved preview at [The Cube](http://laravel-sandwich.test/visualizers/the-cube/). To inspect PHP, use [this view](http://laravel-sandwich.test/visualizers/the-cube/?term=php). Without a query, the original app selects Eloquent.

## What is preserved

- `source/`: verbatim application source, full catalog and editorial overrides, styles, build scripts, tests, package manifest, exact dependency lockfile, original compiled bundle, and research documents.
- `index.html`, `public/`, `src/styles.css`, `docs/`: a ready-to-serve frozen preview. Its asset links are relative, and both font families are archived locally with their licenses. It does not import live project code or data.
- `data.json`: all 192 resolved glossary entries, six layer groups / 18 map components, relationships, tool groups, request steps, category names, verification date, and default URL state.
- `visual-settings.json`: camera framing, cube dimensions, component weights, every zone color, highlight rules, typography, lighting, shadows, and gestures.
- `manifest.json`: SHA-256 hashes for every frozen file, dependency versions, and environment details.

The package lock pins Three.js 0.187.0, esbuild 0.28.2, and LinkeDOM 0.18.15. The compiled preview needs no npm install. Source builds require Node.js 22+; the recorded build used Node.js 26.13.1 on macOS arm64.

## Reproduce or restore

Verify the snapshot from the project root:

```sh
node visualizers/the-cube/restore.mjs --verify
```

Restore a working copy into a new or empty directory:

```sh
node visualizers/the-cube/restore.mjs /absolute/path/to/the-cube-copy
```

The restore checks every hash first and refuses to overwrite existing work. It copies the frozen source, then installs the portable entry page, compiled bundle, and local fonts. Only resource URLs differ from the original source; the interface, data, and renderer are the frozen version. Serve that directory as a site root, or run `npm ci`, `npm test`, and `npm run build` there to resume development.

To restore only the exact original source bytes, copy `source/` into an empty directory. Its original entry page references Google Fonts; use the portable restore above to eliminate that external dependency.

## Renderer and behavior

The source is authoritative; the following is the implementation map.

| Concern | Frozen source |
| --- | --- |
| Six tiers, weighted component slices, 7×7×7 dimensions, material shades | `source/src/scene.js` |
| 40° perspective, −24.5° azimuth / 15.5° elevation, responsive fit, silhouette centering | `source/src/camera.js` |
| WebGL, face-mounted text textures, hit testing, hover/selection, font loading, cleanup | `source/src/map.js` |
| Neutral matte lights, cached soft shadows between layers; no ground shadow | `source/src/lighting.js` |
| Full records and editorial meanings / relationships | `source/src/catalog.generated.js`, `source/src/catalog.js` |
| Search, URL query parsing, defaults and escaping | `source/src/state.js` |
| Inspector, request walkthrough, list fallback, glossary and DOM events | `source/src/app.js` |
| Page layout, responsive canvas dimensions, controls and typography | `source/index.html`, `source/src/styles.css` |

The final reference viewport is 888×650 CSS pixels: the left-forward silhouette is approximately 556×541 pixels. Its projected bounds are centered horizontally and vertically. The user-provided target image is saved in `reference/left-forward-user-reference.png`; it is a reference, not an automated capture. Drag or arrow keys freely orbit. Cmd/Shift-scroll, pinch, or +/− zoom. Panning is disabled. Home restores the saved initial view. The inspector is click-driven, with no hover descriptions. The default inspector, query state, and data are preserved separately from camera state; manual rotations are not serialized in the URL.

Labels use Instrument Sans and utility text uses IBM Plex Mono. Six distinct zone palettes remain consistent in selected and related states. Selected/active request blocks use deep shades; related blocks use medium shades. Group titles are lighter. Frame rendering is event-driven; device pixel ratio is capped at 2. Mobile starts with the semantic layer list; desktop can toggle to it. The list also handles WebGL2 unavailability.

## Boundaries for the next exploration

Keep the next visualizer's data and geometry separate. Do not point this snapshot at the live `src/catalog.js`, regenerate its catalog, replace its bundle, or update its dependencies. Start new visualizer work outside this folder. Shared data can be reconsidered later; this snapshot remains the source for reproducing the accepted Cube.

Fourteen automated tests passed before freezing, including real Three.js geometry, raycasting, controls, highlights, reference framing, data integrity and DOM interactions. No browser capture was performed. Exact raster pixels can vary with viewport size, font rasterization, browser and GPU; the code, assets, data and camera configuration are preserved.
