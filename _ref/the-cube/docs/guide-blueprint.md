# Anatomy of Laravel

**A visual guide to the framework and its ecosystem.**

Research and product direction · December 7, 2026 · Proposed experience, not an implemented site.

**Current implementation direction:** Keep the lean interface, muted role colors, and pan/zoom. The user replaced the city analogy with six vertically stacked square layers sharing a common footprint. Foundational components occupy wider slices. Component names sit centered on the front faces, skewed to the face angle, in a darker shade of the same color; category labels sit on the opposite face. All 18 map components remain visible in one map, with a single “Follow a request” toggle. This supersedes the older multiple-map-mode, neighborhood, fixed-view, and hero-copy directions. Preview through Flock at `http://laravel-sandwich.test/`; do not launch a separate server.

## Product decision

Build one concise reference with two synchronized views: **Map** and **Glossary**. Start with Laravel PHP; distinguish language and version explicitly. The default experience should explain a small application in about a minute. The complete catalog stays searchable without filling the opening screen.

Recommended public name: **Anatomy of Laravel**. Alternatives: **Laravel, Explained** or **A Map of Laravel**. Keep `laravel-sandwich` as the project name if useful.

## What the visual should teach

Use an exploded isometric application with neighboring groups of tools. Height shows conceptual placement, not strict dependencies, installation order, or request execution order.

| Area | Visible at first | What it teaches |
| --- | --- | --- |
| Interface | Blade; expandable frontend choices | What the visitor sees |
| Request handling | Routes, middleware, controllers | How a request reaches your code |
| Application | Your logic; validation and authorization | Where your application's decisions happen |
| Capabilities | Eloquent, storage, cache, queues | Services your code can use |
| Foundation | Container and providers | How Laravel connects and starts its components |
| Infrastructure | PHP, database, files | Where code runs and data lives |
| Alongside the application | Build, test, inspect, deploy | Tools used across the application, outside the conceptual layers |

These are teaching groups, not mandated architectural tiers. Controllers, models, services, and queues are not all required for every request. A database is needed when the application's features need persistence. A service class is ordinary application code; Laravel does not require a service layer or `app/Services` directory. [Structure](https://laravel.com/php/docs/13.x/structure), [routing](https://laravel.com/php/docs/13.x/routing), [container](https://laravel.com/php/docs/13.x/container).

Show facades and dependency injection as ways of accessing services, rather than separate processing layers. Providers register and initialize components; the container resolves their dependencies. [Container](https://laravel.com/php/docs/13.x/container), [providers](https://laravel.com/php/docs/13.x/providers), [facades](https://laravel.com/php/docs/13.x/facades).

## Opening experience

1. Title, one sentence, persistent search.
2. `Start here` selected; approximately 10–12 visible selectable concepts, with grouped capabilities rather than every package.
3. Isometric diagram on the left; a short explanation on the right after selection.
4. Controls: `Start here`, `Explore everything`, `Follow a request`; separate `Map / Glossary` view switch.
5. Small visible scope: `PHP · 13.x · Checked Dec 7, 2026`.

`Explore everything` reveals category groups progressively. Do not render hundreds of overlapping blocks. Search can find every entry even while its category is collapsed.

## A request is a separate walkthrough

Illustrate one concrete example: opening a list of posts.

`Browser → global middleware → router → route middleware → controller → Eloquent → database`

Then show the return: `controller → Blade view → response → middleware → browser`. The database branch is optional; the controller can return HTML, JSON, or another response. Bootstrapping/container/providers appear as initialization context. Route callbacks can replace controllers. This is a simplified example of the documented lifecycle, not a universal sequence of mandatory components. [Lifecycle](https://laravel.com/php/docs/13.x/lifecycle), [responses](https://laravel.com/php/docs/13.x/responses).

Offer a separate `Background job` example later. Jobs, scheduled commands, and listeners should not be forced into the HTTP request sequence.

## Entry template

Keep the initial detail card to approximately 45–65 words plus labels and links:

> **Horizon**
>
> Monitor and manage Laravel jobs running through Redis queues.
>
> Official package · Optional
>
> **Use when:** You want visibility into background jobs.
>
> **Requires:** Redis-backed Laravel queues.
>
> **Related:** Queues · Jobs · Workers
>
> Read the docs ↗

Source: [Horizon](https://laravel.com/php/docs/13.x/horizon).

Rules: lead with a familiar verb; explain acronyms; one primary documentation link; expandable deeper context; logos only where a real project logo exists. Concepts such as middleware use consistent neutral icons. Never imply that a logo makes something first-party.

## Classification: keep separate questions separate

| Question | Stored information | Concise display |
| --- | --- | --- |
| What kind of thing? | Concept, application component, capability, library, package, starter kit, application, hosted service, infrastructure | `Package` |
| Who provides it? | Laravel, independent project/vendor, underlying dependency; source evidence | `Official` or named provider |
| How does it arrive? | Framework, fresh skeleton, selected kit, separate install, external service | `Built in` / `Add on` / `External` |
| Do I need it? | Always for selected setup, needed for a feature, optional; dependency conditions | `Optional` / `Needed for…` |
| Where does it run? | Browser, application process, worker, developer machine, hosted platform | Detail only |
| Is this current? | Current, older approach, unmaintained, uncertain; supported language/version | Badge when relevant |

“Included” never means “you must use it.” A package included by a starter kit is still distinct from the framework. Official packages can be optional; third-party dependencies can already be installed. Paid/free is a separate property and may differ by edition.

## Relationships worth making explorable

| Select | Highlight | Label |
| --- | --- | --- |
| Eloquent | Models, database, query builder | Works through / uses |
| Storage | Disks, drivers, Flysystem adapters, local files or S3 | Connects through |
| Queues | Jobs, backend, worker | Dispatches to / processed by |
| Horizon | Laravel queues, Redis | Requires |
| Reverb | Broadcasting, Echo, browser | WebSocket server / browser client |
| Livewire | Blade, Alpine; optional Flux | Works with |
| Inertia | Laravel routing, React or Vue or Svelte | Connects to one frontend choice |
| Sanctum / Passport | API authentication | Different use cases; compare |
| Herd / Sail / Valet | Local development | Alternative setups |
| Cloud / Forge; Vapor for existing users | Deployment | Different operating models |
| Telescope / Pulse / Nightwatch | Inspection and monitoring | Different scopes; may coexist |

Sources: [Eloquent](https://laravel.com/php/docs/13.x/eloquent), [storage](https://laravel.com/php/docs/13.x/filesystem), [queues](https://laravel.com/php/docs/13.x/queues), [Horizon](https://laravel.com/php/docs/13.x/horizon), [broadcasting](https://laravel.com/php/docs/13.x/broadcasting), [frontend](https://laravel.com/php/docs/13.x/frontend), [authentication](https://laravel.com/php/docs/13.x/authentication), and the individual product sources in [the inventory](ecosystem-research.md).

Render connection lines only for the selected concept. Use explicit labels. “Requires” means a documented requirement; “works with” is compatible usage; “alternative” means a choice for a stated task, not identical functionality. Separate a recommended combination from an installation dependency.

Vapor remains useful vocabulary for existing applications, but its site says it is closed to new signups. Do not present it as a new-user setup choice. [Vapor](https://vapor.laravel.com/).

## Glossary and discovery

Use a same-page `Glossary` view with shareable URLs, plus a link below the map. Both views use the same content records and selected entry.

Default columns: **Name · What it does · Type · Included?**. Expanding a row shows relationships, practical need, and official docs. Filters: category, availability, provider, language; tuck uncommon filters behind `More filters`.

Search names, explanations, aliases, and tasks. Examples: `ORM` finds Eloquent; `upload photos` finds Storage and Media Library; `cron` finds Scheduling; `login` separates authentication, Fortify, starter kits, Sanctum, and Socialite; `Docker` finds Sail.

Preserve query, filters, selected concept, and mode in the URL. Provide sensible empty results and a clear-filters button. Older names remain findable with guidance toward current choices.

## Visual direction

Reference: [Laravel's current marketing site](https://laravel.com/). Proposed treatment: generous neutral surfaces, restrained vivid red, large regular-weight headlines, fine grid lines, small monospace annotations, and geometric linework. Keep the diagram precise and architectural; avoid sandwich illustrations, spinning scenes, and ornamental 3D effects.

Provisional typography: Instrument Sans for interface text, IBM Plex Mono for annotations. A recent [independent site inspection](https://sitepeel.dev/design-md/laravel.com/) reports these families and red `#F53003`. Treat these as provisional: exact current marketing CSS could not be independently retrieved during this research pass. Confirm the visual match with the user before calling it verified.

Use genuine product marks from their official sites or repositories; Laravel provides [official artwork](https://github.com/laravel/art). Keep a distinct guide identity and a discreet community-guide attribution.

## Interaction and implementation direction

- Fixed isometric view with expand/collapse and selected-block highlighting. Keep labels horizontal and fully readable.
- Use Three.js WebGLRenderer with real box meshes, textured face labels, raycast selection, and OrbitControls (updated at the user’s request). Preserve the zone hues with matte Lambert materials, neutral lighting and subtle shadows; retain a semantic HTML layer list. Default dragging rotates a centered stack; Cmd/Shift-scroll zooms.
- Hover can preview a definition; click, tap, or keyboard selection opens the persistent detail card. Essential information must never depend on hover.
- On narrow screens, use an ordered layer list with the same selection behavior; retain an optional diagram view.
- Provide keyboard focus, Escape to dismiss, visible selection, reduced-motion support, and text equivalents. Do not use color alone for categories.
- Keep frontend choice independent of the reference's subject. A static searchable site can serve this content; choose the app stack when implementation starts.
- No browser preview or browser debugging unless the user requests it. Ask the user to verify the rendered design.

## Content record

Store `id`, `name`, `aliases`, `summary`, `category`, `kind`, `provider`, `availability`, `necessity`, `runtime`, `languages`, `versions`, `status`, `docsUrl`, optional `logo`, `relationships`, and `verifiedAt`.

Each relationship stores source, target, type, a plain-language condition, and evidence URL. Keep provider and installation facts sourced independently. Avoid encoding all information in a single mutually exclusive badge.

## Scope and maintenance

The official site currently presents Laravel PHP, Go, Rust, and Inertia. Their shared vocabulary does not establish package compatibility. Launch the detailed guide with PHP 13.x and small overview entries for other language frameworks. Add complete language maps only after separate audits. [Laravel](https://laravel.com/), [Rust](https://laravel.com/rust), [Go](https://laravel.com/go).

Coverage target: the core documentation concepts, every named package in the current official docs navigation, named Laravel products/tools, starter kit terminology, and a curated community shortlist. This is not a catalog of every internal class or transitive package. Date-stamp the inventory and track missing or uncertain claims explicitly.

Acceptance criteria: a beginner can identify what ships with Laravel, explain one request, distinguish a model from Eloquent, distinguish a provider from a service, find a named tool, and tell whether two tools require each other or are alternatives—all without reading a tutorial.

No additional context is necessary for this direction. Public name and final implementation stack remain reversible choices.
