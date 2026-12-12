# The Workshop

The Workshop is Lexicon’s default visualizer for Laravel PHP. Preview it at [lexicon.test](http://lexicon.test/). [The Cube](../_ref/README.md) is a separate frozen snapshot and shares no files with the live Workshop bundle.

## Visual model

61 selectable concepts across eight groups: requests, application code, data, views and responses, background work, files and integrations, foundation, and tools. Six workbenches share a container platform above a PHP base. Development, observation, and deployment tools occupy a rear rack.

The supplied software-factory illustrations inspired outlined machines, stippled sides, fasteners, exploded parts, and leader-line callouts. There is no grid-paper background. The scene uses real Three.js meshes: cylinders, plates, terminals, gates, presses, racks, conveyors, parcels, a clock, and an antenna. The geometry is authored in code, not extracted from the illustrations.

Grey is the resting state. Existing zone families supply accent colors for hover, keyboard focus, selection, and related concepts. A selected item is more saturated than its related items. Dotted vertical lines connect exploded supports; dashed colored lines show selected relationships. Solid directional lines show the current example request step. No ground shadow or idle animation.

## What the placement means

Placement is an explanatory metaphor, not a mandatory dependency graph or execution sequence. The inspector supplies qualifications for the most easily misunderstood arrangements:

- Models use Eloquent, which accesses a database. Migrations are separate schema-management work.
- Redis is one optional cache/queue backend. Horizon specifically requires Redis-backed queues.
- Livewire and Inertia are different optional frontend approaches.
- Disks configure Storage access through adapters.
- Queued jobs run outside the web request; jobs can also run synchronously.
- App folders indicate common code locations. A service class and `app/Services` are conventions rather than mandatory Laravel structures.

The request walkthrough illustrates a successful `/posts` page using a controller, Eloquent, and Blade. Those choices are not required for every application. Its initial path includes entry and bootstrapping, and the final response returns through middleware. The shared glossary retains its original classifications and sources.

Sources: [request lifecycle](https://laravel.com/php/docs/13.x/lifecycle), [application structure](https://laravel.com/php/docs/13.x/structure), [queues](https://laravel.com/php/docs/13.x/queues), plus the concept-specific links in the [ecosystem reference](ecosystem-research.md). Dashed guide implementation follows the [Three.js LineDashedMaterial API](https://threejs.org/docs/pages/LineDashedMaterial.html).

## Implementation and reproduction

| File | Responsibility |
| --- | --- |
| `src/workshop/layout.js` | 61 concept IDs, dimensions, shapes, coordinates, exploded lifts, supports, groups, relationships, context notes, and code locations |
| `src/workshop/scene.js` | Geometry, outlines, object-space stipple shader, guides, material states, request arrows, and resource disposal |
| `src/workshop/map.js` | WebGL, camera initialization, raycasting, DOM callouts, selection, resize, and input lifecycle |
| `src/workshop/labels.js` | Exterior callout placement with a 20px illustration clearance, collision avoidance, and reserved zoom-control space |
| `src/workshop/projection.js` | Projects a conservative silhouette of all machines and platforms after camera or geometry changes |
| `src/camera.js` | Workshop camera position, framing, and controls |
| `src/app.js` | Inspector, glossary, walkthrough, fallback list, and URL state |
| `src/catalog.js` | Definitions, inclusion status, official docs, and the eight walkthrough steps |
| `src/styles.css` | App shell and appended Workshop styles |

The default perspective camera has a 34° field of view, −42.5° azimuth, and 30° elevation. The physical board is 26 × 19 units. Geometry is centered once; perspective framing centers its projected bounds on resize and rotation. Initial framing reserves 20% of viewport width on each side (up to 180px) and 18% of viewport height above and below (up to 125px) for exterior callouts. Rendering is on demand, with a device-pixel ratio capped at two. The neutral surfaces use `MeshBasicMaterial` with an object-space face-shading/stipple shader; outlines use `EdgesGeometry`. No external models or runtime texture assets are required.

Exploded mode and labels start enabled. Camera, explosion, and label visibility are local viewing state; selections, filters, and request steps also leave the address bar unchanged. The panel below the map groups the definition and usage notes above a list of connections. Callouts use actual projected 3D anchors and screen-space text. Every label stays outside the entire projected illustration with at least a 20px gap, including during orbit, zoom, and explosion changes. Longer leader lines terminate at the nearest label edge; text never occupies gaps between machines. Their priority favors inspected items and core concepts. When zoom or a narrow viewport leaves insufficient exterior space, some callouts hide rather than cover the illustration; their meshes remain selectable and every concept remains in List view and the glossary. Rotating exposes otherwise occluded geometry.

Use `npm run build` to regenerate `public/app.js` for Flock and `dist/` for deployment. Do not run a separate development server for this workspace. Keep future experiments outside `_ref/`; its manifest and tarball preserve the accepted Cube exactly.

## Verification

Automated checks cover concept IDs and connections, exploded geometry, raycast depth, reversible color states, callout bounds and overlap at multiple widths and rotations, camera controls, and existing search/glossary/request interactions. They do not replace visual review of the WebGL result. The user reviews the scene through Flock; no browser automation is used.
