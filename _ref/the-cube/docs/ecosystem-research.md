# Laravel ecosystem research

Verified against primary sources on **2026-12-07**. Beginner scope: **Laravel PHP 13.x**. This is a content inventory for an explorable guide, not an installation checklist. “Official” means presented or maintained by Laravel; it does not mean installed, free, or necessary. Community coverage is representative, not every available package.

## Scope and classification

- **Core:** framework capability; some drivers still need extensions, credentials, or libraries.
- **Included tooling:** a separate dependency shipped by the inspected application skeleton.
- **Optional package:** install when the application needs it.
- **Starter:** application code and a selected dependency stack generated for a new project.
- **Service/product:** hosted service or desktop/commercial product, separate from framework code.
- **External:** infrastructure or a library supplied by another project/company.
- **Legacy:** retain for recognizing existing projects, outside the beginner default path.

Laravel now presents **Laravel PHP, Laravel Rust, Laravel Go, and Inertia** as its frameworks. Rust and Go have separate implementations and documentation; PHP packages and instructions must not be presented as interchangeable with them. The PHP guide can show these as neighboring destinations. [Laravel](https://laravel.com/), [Rust](https://laravel.com/rust), [Go](https://laravel.com/go)

The inspected PHP 13.x skeleton requires `laravel/framework` and `laravel/tinker`; its development dependencies include Pail, PAO, Pint, Faker, Mockery, Collision, and PHPUnit. Its frontend dependencies include Tailwind, Vite, Laravel's Vite plugin, and concurrently, with Multiplex optional. Starter kits/installer choices can differ. Do not label every official package “built in.” [composer.json](https://github.com/laravel/laravel/blob/13.x/composer.json), [package.json](https://github.com/laravel/laravel/blob/13.x/package.json)

## Core: application anatomy and wiring

| Term | Beginner card / useful distinction | Source |
| --- | --- | --- |
| Laravel PHP | A framework that organizes server code and supplies common application features. | [Installation](https://laravel.com/php/docs/13.x) |
| PHP | The language/runtime executing this Laravel application. | [Prerequisites](https://laravel.com/php/docs/13.x#installing-php-and-the-laravel-cli) |
| Composer | Installs PHP packages and generates the autoloader. | [Lifecycle](https://laravel.com/php/docs/13.x/lifecycle) |
| `laravel/framework` / Illuminate | The framework dependency; `Illuminate` is the namespace used by its components. | [Facades](https://laravel.com/php/docs/13.x/facades) |
| `laravel/laravel` | The application skeleton you customize; distinct from framework source. | [Skeleton](https://github.com/laravel/laravel/blob/13.x/composer.json) |
| `public/index.php` | The web request's entry point; loads the application. | [Lifecycle](https://laravel.com/php/docs/13.x/lifecycle) |
| `bootstrap/app.php` | Creates/configures the application and its HTTP entry behavior. | [Lifecycle](https://laravel.com/php/docs/13.x/lifecycle) |
| HTTP / console kernel | Runs the framework's request or command pipeline. | [Lifecycle](https://laravel.com/php/docs/13.x/lifecycle) |
| Service | An object doing a job, such as sending mail; also a common name for your own application classes. | [Container](https://laravel.com/php/docs/13.x/container) |
| Dependency injection | A class receives the objects it needs instead of constructing every dependency itself. | [Container](https://laravel.com/php/docs/13.x/container) |
| Service container | Builds objects and resolves their dependencies. Concrete classes often need no manual binding. | [Container](https://laravel.com/php/docs/13.x/container) |
| Binding | Tells the container which implementation to supply, particularly for an interface. | [Container](https://laravel.com/php/docs/13.x/container#binding-interfaces-to-implementations) |
| Singleton / scoped binding | Controls how long a resolved instance is reused. Scoped instances reset between request/job lifecycles. | [Container](https://laravel.com/php/docs/13.x/container#binding-basics) |
| Service provider | Registers and boots services. Application providers are listed in `bootstrap/providers.php`. | [Providers](https://laravel.com/php/docs/13.x/providers) |
| `register` / `boot` | Register container bindings first; boot integrations after providers have registered. | [Providers](https://laravel.com/php/docs/13.x/providers) |
| Contract | A PHP interface specifying what a service must support. | [Contracts](https://laravel.com/php/docs/13.x/contracts) |
| Facade | A convenient static-looking proxy to an object in the container, such as `Cache::get()`. | [Facades](https://laravel.com/php/docs/13.x/facades) |
| Driver | A selectable implementation behind a shared API, such as database versus Redis cache. | [Cache](https://laravel.com/php/docs/13.x/cache) |
| Adapter | Integration code translating an API to a particular system; storage uses Flysystem adapters. Not a mandatory application folder. | [Filesystem](https://laravel.com/php/docs/13.x/filesystem) |
| Package / package discovery | Reusable Composer code; discovery can automatically register a package's providers. | [Packages](https://laravel.com/php/docs/13.x/packages) |
| Configuration / `.env` | Configuration files describe settings; environment values vary by machine/deployment. | [Configuration](https://laravel.com/php/docs/13.x/configuration) |
| `app/` | Application classes, including models, HTTP classes, and providers. | [Structure](https://laravel.com/php/docs/13.x/structure) |
| `routes/` | Web/console route definitions; additional route files depend on installed features. | [Structure](https://laravel.com/php/docs/13.x/structure) |
| `resources/` | Editable templates, CSS, and JavaScript sources. | [Structure](https://laravel.com/php/docs/13.x/structure) |
| `database/` | Migrations, factories, and seeders. | [Structure](https://laravel.com/php/docs/13.x/structure) |
| `public/` | Public web entry and assets; the web server should serve this directory. | [Structure](https://laravel.com/php/docs/13.x/structure) |
| `storage/` | Generated files, logs, caches, and application files. | [Structure](https://laravel.com/php/docs/13.x/structure) |
| `tests/` | Application tests. | [Structure](https://laravel.com/php/docs/13.x/structure) |
| `vendor/` | Composer-managed dependencies. | [Structure](https://laravel.com/php/docs/13.x/structure) |

“Service,” “provider,” and “driver” are different roles. An authentication **user provider** retrieves users; a **service provider** boots application services; an **AI provider** is a model vendor/integration. [Authentication](https://laravel.com/php/docs/13.x/authentication), [Providers](https://laravel.com/php/docs/13.x/providers), [AI SDK](https://laravel.com/php/docs/13.x/ai-sdk)

## Core: requests, UI, data, and security

| Term | Beginner card | Source |
| --- | --- | --- |
| Route | Maps an HTTP method and URL to a handler. | [Routing](https://laravel.com/php/docs/13.x/routing) |
| Named route / URL generation | Gives a route a reusable name instead of scattering literal URLs. | [Routing](https://laravel.com/php/docs/13.x/routing#named-routes) |
| Route model binding | Resolves a URL parameter into an Eloquent model. | [Routing](https://laravel.com/php/docs/13.x/routing#route-model-binding) |
| Middleware | Checks or transforms requests/responses around the handler. | [Middleware](https://laravel.com/php/docs/13.x/middleware) |
| Controller | Groups request handlers, such as showing or saving a sandwich. | [Controllers](https://laravel.com/php/docs/13.x/controllers) |
| Request | Gives access to input, headers, cookies, and uploaded files. | [Requests](https://laravel.com/php/docs/13.x/requests) |
| Validation | Checks whether submitted data meets application rules. | [Validation](https://laravel.com/php/docs/13.x/validation) |
| Form Request | A dedicated request class for validation and request authorization. | [Validation](https://laravel.com/php/docs/13.x/validation#form-request-validation) |
| Response | Sends HTML, JSON, a redirect, a file, or streamed content back. | [Responses](https://laravel.com/php/docs/13.x/responses) |
| View / Blade | Server-rendered templates with components and directives. Blade is core; Livewire is an additional framework. | [Blade](https://laravel.com/php/docs/13.x/blade) |
| Blade component / layout | Reusable markup and page structure. | [Blade](https://laravel.com/php/docs/13.x/blade#components) |
| Database connection | Configuration linking Laravel to a database engine. | [Database](https://laravel.com/php/docs/13.x/database) |
| SQL / query builder | Query the database directly or with Laravel's fluent query API. | [Queries](https://laravel.com/php/docs/13.x/queries) |
| Eloquent ORM / model | Represents database records as PHP objects that can be queried and saved. | [Eloquent](https://laravel.com/php/docs/13.x/eloquent) |
| Migration / schema | Versioned changes defining tables, columns, and indexes. | [Migrations](https://laravel.com/php/docs/13.x/migrations) |
| Seeder | Inserts initial or demonstration database content. | [Seeding](https://laravel.com/php/docs/13.x/seeding) |
| Factory | Produces repeatable example model data for tests and seeding. | [Factories](https://laravel.com/php/docs/13.x/eloquent-factories) |
| Eloquent relationship | Expresses links between models: a user has orders, an order belongs to a user. | [Relationships](https://laravel.com/php/docs/13.x/eloquent-relationships) |
| Pivot table / many-to-many | Connects many records on both sides, such as sandwiches and ingredients. | [Relationships](https://laravel.com/php/docs/13.x/eloquent-relationships#many-to-many) |
| Polymorphic relationship | Lets one relation refer to several model types, such as comments on posts or videos. | [Relationships](https://laravel.com/php/docs/13.x/eloquent-relationships#polymorphic-relationships) |
| Eager loading | Fetches related records together to reduce repeated queries. | [Relationships](https://laravel.com/php/docs/13.x/eloquent-relationships#eager-loading) |
| Scope / observer / soft delete | Reusable queries, model lifecycle reactions, and recoverable deletion behavior. | [Eloquent](https://laravel.com/php/docs/13.x/eloquent) |
| Accessor / mutator / cast | Converts attributes when reading or writing model values. | [Mutators](https://laravel.com/php/docs/13.x/eloquent-mutators) |
| API resource / serialization | Shapes model data sent to API clients; current resources include JSON:API support. | [Resources](https://laravel.com/php/docs/13.x/eloquent-resources) |
| Transaction | Groups database writes so they succeed or roll back together. | [Database](https://laravel.com/php/docs/13.x/database#database-transactions) |
| Authentication | Identifies the current user. | [Authentication](https://laravel.com/php/docs/13.x/authentication) |
| Guard / user provider | A guard decides how to authenticate; a user provider retrieves user records. | [Authentication](https://laravel.com/php/docs/13.x/authentication) |
| Authorization / gate / policy | Decides what a user may do; policies organize checks around models. | [Authorization](https://laravel.com/php/docs/13.x/authorization) |
| Session / cookies | Maintains state between requests; a session backend is configurable. | [Session](https://laravel.com/php/docs/13.x/session) |
| CSRF protection | Protects browser-authenticated actions from cross-site forged requests. | [CSRF](https://laravel.com/php/docs/13.x/csrf) |
| Password hashing | Stores a one-way password representation and verifies submitted passwords. | [Hashing](https://laravel.com/php/docs/13.x/hashing) |
| Encryption | Protects data that the application must later decrypt using its key. | [Encryption](https://laravel.com/php/docs/13.x/encryption) |

## Core: work, infrastructure APIs, and developer utilities

| Term | Beginner card / dependency boundary | Source |
| --- | --- | --- |
| Job | A unit of application work that can be dispatched. | [Queues](https://laravel.com/php/docs/13.x/queues) |
| Queue / connection / worker | A queue holds work; a connection selects its backend; a worker processes it. Async queues need running workers. | [Queues](https://laravel.com/php/docs/13.x/queues) |
| Event / listener | Announces something happened and lets separate handlers react. Listeners may be queued. | [Events](https://laravel.com/php/docs/13.x/events) |
| Scheduler | Expresses when commands/jobs should run; deployment must invoke the scheduler. | [Scheduling](https://laravel.com/php/docs/13.x/scheduling) |
| Broadcasting | Sends server events to connected clients through a configured broadcaster. | [Broadcasting](https://laravel.com/php/docs/13.x/broadcasting) |
| Cache | Reuses computed/retrieved values through interchangeable storage backends. | [Cache](https://laravel.com/php/docs/13.x/cache) |
| Atomic lock | Coordinates competing processes through a supported shared cache store. | [Cache](https://laravel.com/php/docs/13.x/cache#atomic-locks) |
| Rate limiter | Limits how often an action happens using cache-backed counters. | [Rate limiting](https://laravel.com/php/docs/13.x/rate-limiting) |
| Storage / filesystem disk | A named storage configuration, backed by local files or a remote filesystem. | [Filesystem](https://laravel.com/php/docs/13.x/filesystem) |
| Image API | Resizes/crops/encodes images; requires Intervention Image 4 and GD or Imagick. | [Images](https://laravel.com/php/docs/13.x/images) |
| Search | Core database full-text/vector APIs; this documentation topic is not a separate `laravel/search` package. | [Search](https://laravel.com/php/docs/13.x/search) |
| Vector search / embeddings | Searches meaning using numeric representations; documented database requirements and AI SDK apply. | [Search](https://laravel.com/php/docs/13.x/search) |
| Mail / mailable / transport | Builds email messages and passes them to SMTP or a configured delivery provider. | [Mail](https://laravel.com/php/docs/13.x/mail) |
| Notification / channel | Sends one application notification through selected channels such as mail or database. | [Notifications](https://laravel.com/php/docs/13.x/notifications) |
| HTTP client | Calls external APIs, with retries, timeouts, pooling, and testing fakes. | [HTTP client](https://laravel.com/php/docs/13.x/http-client) |
| Process API | Runs and tests operating-system processes. | [Processes](https://laravel.com/php/docs/13.x/processes) |
| Concurrency | Executes independent PHP closures concurrently. | [Concurrency](https://laravel.com/php/docs/13.x/concurrency) |
| Collections / lazy collections | Transforms groups of values; lazy collections can process values incrementally. | [Collections](https://laravel.com/php/docs/13.x/collections) |
| Helpers / strings / dates | Common utility operations available throughout the application. | [Helpers](https://laravel.com/php/docs/13.x/helpers) |
| Localization | Selects translated strings and plural forms for the active locale. | [Localization](https://laravel.com/php/docs/13.x/localization) |
| Context | Carries useful contextual data through request/job logging. | [Context](https://laravel.com/php/docs/13.x/context) |
| Logging / channels | Sends diagnostic messages to configured destinations; Laravel integrates Monolog. | [Logging](https://laravel.com/php/docs/13.x/logging) |
| Exceptions / error reporting | Reports failures and renders suitable HTTP error responses. | [Errors](https://laravel.com/php/docs/13.x/errors) |
| Artisan | Runs application commands and generates common classes. | [Artisan](https://laravel.com/php/docs/13.x/artisan) |
| Tests / fakes / mocks | Checks behavior while controlling databases, requests, and external interactions. | [Testing](https://laravel.com/php/docs/13.x/testing) |

## Every entry in the current PHP documentation's Packages sidebar

All 24 sidebar entries are represented below (counting each Cashier variant separately). Installation status is separate from official status. [Sidebar source](https://laravel.com/php/docs/13.x)

| Package | Classification | Beginner card / gotcha | Source |
| --- | --- | --- | --- |
| Cashier (Stripe) | Optional | Subscription/billing integration with Stripe; Stripe remains the external payment service. | [Cashier Stripe](https://laravel.com/php/docs/billing) |
| Cashier (Paddle) | Optional | Billing integration with Paddle; separate package from Stripe Cashier. | [Cashier Paddle](https://laravel.com/php/docs/13.x/cashier-paddle) |
| Dusk | Optional dev | Browser automation/testing. Current docs recommend Pest browser testing for new projects. | [Dusk](https://laravel.com/php/docs/13.x/dusk) |
| Envoy | Optional dev | Runs scripted remote-server tasks using Blade-like syntax. Distinct from hosted Envoyer. | [Envoy](https://laravel.com/php/docs/envoy) |
| Fortify | Optional; starter dependency | Supplies authentication routes/actions without supplying a frontend. | [Fortify](https://laravel.com/php/docs/13.x/fortify) |
| Folio | Optional | Creates page routes from Blade template files. | [Folio](https://laravel.com/php/docs/13.x/folio) |
| Head | Optional | Manages titles, metadata, social cards, and structured data with Blade, Livewire, or Inertia. | [Head](https://laravel.com/php/docs/head) |
| Homestead | Legacy | Vagrant development environment; explicitly no longer actively maintained. | [Homestead](https://laravel.com/php/docs/13.x/homestead) |
| Horizon | Optional | Monitors and manages Redis queue workers. Requires Redis; not a generic dashboard for every queue backend. | [Horizon](https://laravel.com/php/docs/13.x/horizon) |
| Mix | Legacy | Webpack build wrapper; explicitly no longer actively maintained. Vite replaced it in new apps. | [Mix](https://laravel.com/php/docs/mix) |
| Octane | Optional | Keeps the application in memory under FrankenPHP, RoadRunner, or Swoole/Open Swoole. Watch long-lived state. | [Octane](https://laravel.com/php/docs/13.x/octane) |
| Passport | Optional | Makes the application an OAuth2 authorization server. Choose only when OAuth2 is needed. | [Passport](https://laravel.com/php/docs/13.x/passport) |
| Pennant | Optional | Feature flags for controlled rollout and experiments. | [Pennant](https://laravel.com/php/docs/13.x/pennant) |
| Pint | Included dev tooling | Formats PHP code; built on PHP CS Fixer. | [Pint](https://laravel.com/php/docs/13.x/pint) |
| Precognition | Core support + client integration | Runs validation before submitting the actual action; controller methods do not execute during precognition. | [Precognition](https://laravel.com/php/docs/13.x/precognition) |
| Prompts | Included package | Builds interactive terminal forms for Artisan or other PHP commands. | [Prompts](https://laravel.com/php/docs/13.x/prompts) |
| Pulse | Optional | Application performance/usage dashboard; its first-party storage needs MySQL, MariaDB, or PostgreSQL. | [Pulse](https://laravel.com/php/docs/13.x/pulse) |
| Reverb | Optional | Laravel's WebSocket server; one choice of server for broadcasting, alongside external alternatives. | [Reverb](https://laravel.com/php/docs/13.x/reverb) |
| Sail | Optional dev | CLI and Docker Compose development environment; Docker containers are different from the service container. | [Sail](https://laravel.com/php/docs/13.x/sail) |
| Sanctum | Optional | Personal access tokens and first-party SPA cookie authentication; not an OAuth2 server. | [Sanctum](https://laravel.com/php/docs/13.x/sanctum) |
| Scout | Optional | Model search/index synchronization; database/collection engines or Algolia, Meilisearch, Typesense, Turbopuffer drivers. | [Scout](https://laravel.com/php/docs/13.x/scout) |
| Socialite | Optional | Signs users in through external OAuth providers, such as GitHub or Google. | [Socialite](https://laravel.com/php/docs/13.x/socialite) |
| Telescope | Optional | Inspects individual requests, queries, exceptions, jobs, mail, and more; especially useful locally. | [Telescope](https://laravel.com/php/docs/13.x/telescope) |
| Valet | Optional local tool | Lightweight macOS development web server with local `.test` domains. | [Valet](https://laravel.com/php/docs/13.x/valet) |

Dusk also appears under Testing.

## Official tools and closely integrated frontend ecosystem

| Name | Classification | Beginner card / relationship | Source |
| --- | --- | --- | --- |
| Laravel AI SDK (`laravel/ai`) | Optional | Common API for model providers, agents, tools, structured output, images, audio, and embeddings. | [AI SDK](https://laravel.com/php/docs/13.x/ai-sdk) |
| Converse (`laravel/converse`) | Optional | Connects bots to Slack, Telegram, GitHub, Teams, or web chat; integrates with the AI SDK. | [Converse](https://laravel.com/php/docs/13.x/converse) |
| Laravel MCP | Optional | Exposes application tools/resources/prompts through MCP and supports calling other MCP servers. | [MCP](https://laravel.com/php/docs/13.x/mcp) |
| Boost | Optional dev | Gives coding agents Laravel documentation, tools, guidelines, and skills. It assists development. | [Boost](https://laravel.com/php/docs/13.x/boost) |
| Agent Kit | Starter | Combines AI SDK, Converse, and MCP for agent projects; no web frontend or user authentication. | [Agent Kit](https://laravel.com/php/docs/13.x/agent-kit) |
| Inertia | Optional framework/adapters | Connects server routes/controllers to React, Vue, or Svelte pages without requiring a separate API. Laravel presents it as one of its frameworks. | [Inertia](https://laravel.com/inertia) |
| Laravel Livewire | Optional framework | Builds reactive interfaces with PHP and Blade. Current docs/site call it Laravel Livewire. | [Livewire](https://livewire.laravel.com/), [Frontend](https://laravel.com/php/docs/13.x/frontend) |
| Alpine.js | Livewire ecosystem | Lightweight browser interactivity; Livewire ships with it. Avoid adding a second copy blindly. | [Livewire](https://livewire.laravel.com/) |
| Flux UI | Livewire ecosystem; free/paid components | Component library from the Livewire/Alpine team; used by Laravel's Livewire starter. React beta also appears on its site. | [Flux](https://fluxui.dev/) |
| Volt | Historical/add-on | Single-file Livewire approach. Livewire 4 supports class-based single-file components directly and documents migration from Volt. | [Livewire upgrade](https://livewire.laravel.com/docs/4.x/upgrading#upgrading-volt) |
| Blaze | Optional Livewire ecosystem | Optimizes Blade component compilation/rendering; separate `livewire/blaze` package. | [Blaze](https://blazephp.dev/) |
| Echo | Optional JS package | Browser-side broadcasting subscriptions; pairs with Reverb or another broadcaster. | [Broadcasting](https://laravel.com/php/docs/13.x/broadcasting) |
| Echo React / Vue / Svelte helpers | Optional JS integrations | Framework-specific wrappers for Echo subscriptions. | [Broadcasting](https://laravel.com/php/docs/13.x/broadcasting) |
| Laravel Vite plugin | Included build integration | Connects external Vite asset tooling to Laravel development and Blade asset loading. | [Vite](https://laravel.com/php/docs/13.x/vite) |
| Wayfinder + Vite plugin | Optional; beta | Generates typed TypeScript functions for Laravel controllers/routes. README explicitly marks its API beta. | [Wayfinder](https://github.com/laravel/wayfinder) |
| Tinker | Included package | Interactive PHP shell with the application loaded. | [Artisan](https://laravel.com/php/docs/13.x/artisan#tinker) |
| Pail | Included dev tooling | Streams and filters application logs in the terminal. | [Pail](https://github.com/laravel/pail) |
| PAO | Included dev tooling | Condenses PHP tool output for AI agents, while preserving normal human terminal output. | [PAO](https://github.com/laravel/pao) |
| Multiplex | Optional skeleton dependency | Tabbed terminal interface for running several development commands. | [Multiplex](https://github.com/laravel/multiplex) |
| Roster | Supporting library | Detects packages and approaches used in a Laravel project. | [Roster](https://github.com/laravel/roster) |
| Serializable Closure | Supporting library | Serializes PHP closures for capabilities that need to transport/store them. | [Source](https://github.com/laravel/serializable-closure) |
| Laravel CLI / older Installer | Local tool | Creates projects; current CLI replaces the older Composer installer workflow and may conflict on PATH. | [Installation](https://laravel.com/php/docs/13.x#installing-php-and-the-laravel-cli) |

Do not label Livewire or Inertia generically “unofficial third-party Laravel addons.” Current primary sources explicitly integrate their branding and documentation. This research establishes present positioning, not corporate ownership or acquisition dates.

### Starter choices and older names

| Starter | Card / status | Source |
| --- | --- | --- |
| React | Laravel + Inertia + React + TypeScript + Tailwind + shadcn/ui. | [Starter kits](https://laravel.com/php/docs/13.x/starter-kits) |
| Vue | Laravel + Inertia + Vue + TypeScript + Tailwind + shadcn-vue. | [Starter kits](https://laravel.com/php/docs/13.x/starter-kits) |
| Svelte | Laravel + Inertia + Svelte + TypeScript + Tailwind + shadcn-svelte. | [Starter kits](https://laravel.com/php/docs/13.x/starter-kits) |
| Livewire | Laravel + Livewire + Tailwind + Flux UI. | [Starter kits](https://laravel.com/php/docs/13.x/starter-kits) |
| WorkOS variants | Starter authentication connected to an external identity service. | [Starter kits](https://laravel.com/php/docs/13.x/starter-kits#workos) |
| Agent Kit | Bot/agent starting point, distinct from authenticated web UI starters. | [Agent Kit](https://laravel.com/php/docs/13.x/agent-kit) |
| Breeze | Older minimal authentication scaffolding; README targets Laravel 11.x and prior. | [Breeze](https://github.com/laravel/breeze) |
| Jetstream | Older application scaffolding; README directs new projects to current kits and targets 11.x/prior. | [Jetstream](https://github.com/laravel/jetstream) |
| Laravel UI | Legacy Bootstrap authentication scaffolding. Its old recommendation of Breeze/Jetstream is superseded by current kit docs. | [UI](https://github.com/laravel/ui) |

Standard web starter kits use Fortify and provide editable application code. They are optional; a fresh Laravel app is valid without one. Frontend libraries are not all installed together. [Starter kits](https://laravel.com/php/docs/13.x/starter-kits)

## Official hosted/commercial/local products

| Product | Beginner card | Verified status / distinction | Source |
| --- | --- | --- | --- |
| Cloud | Managed application deployment, compute, workers, storage, and databases. | Active; now supports multiple languages/frameworks, not only Laravel PHP. | [Cloud](https://laravel.com/cloud) |
| Forge | Provisions/manages servers and deployments while retaining server control. | Active; current offering includes Laravel VPS and zero-downtime deployment. | [Forge](https://laravel.com/forge) |
| Laravel VPS | Server offering available through Forge. | Infrastructure product; distinct from framework code and Cloud's managed app model. | [Forge](https://laravel.com/forge) |
| Nightwatch | Hosted monitoring for Laravel requests, jobs, exceptions, and performance. | Active; works regardless of deployment platform. | [Nightwatch](https://laravel.com/nightwatch) |
| Herd / Herd Pro | Native local development environment and optional paid capabilities. | Active on macOS/Windows; current site also supports Laravel Rust/Go. Not production hosting. | [Herd](https://herd.laravel.com/) |
| Vapor | AWS-powered serverless Laravel deployment platform. | **No new signups**; landing page directs teams toward Cloud. No shutdown date verified. | [Vapor](https://vapor.laravel.com/) |
| Envoyer | Hosted deployment orchestration for PHP servers. | Signup/pricing still present; do not confuse with Envoy or infer retirement from Forge feature overlap. | [Envoyer](https://envoyer.io/) |
| Nova | Licensed administration panel integrated with Eloquent and policies. | Purchase/docs active. Distinct from open-source Filament. | [Nova](https://nova.laravel.com/) |
| Spark | Licensed subscription billing portal for Laravel applications. | Purchase page active; supports Stripe/Paddle. Its page still names older kits, so current kit docs govern new scaffolding choices. | [Spark](https://spark.laravel.com/) |

## Community ecosystem and external building blocks

| Name | Beginner card / relationship | Primary source |
| --- | --- | --- |
| Filament | Open-source framework for admin panels and business software; built around Laravel/Livewire. | [Filament](https://filamentphp.com/), [Livewire](https://livewire.laravel.com/) |
| Pest | PHP test framework with concise tests, browser tests, and AI evaluations; homepage currently advertises Pest 5. | [Pest](https://pestphp.com/) |
| PHPUnit / Mockery / Faker / Collision | Testing runner, mocking, sample data, and terminal error tooling present in the inspected skeleton. | [Skeleton dependencies](https://github.com/laravel/laravel/blob/13.x/composer.json) |
| Larastan / PHPStan | Laravel-aware static analysis: finds code/type issues without exercising every path. | [Larastan](https://github.com/larastan/larastan) |
| Debugbar | Development toolbar integrating PHP Debug Bar. Current package is `fruitcake/laravel-debugbar`; old Barry vd. Heuvel URL redirects. | [Debugbar](https://github.com/fruitcake/laravel-debugbar) |
| Ziggy | Tighten's JavaScript route helper using Laravel's named routes. An alternative/complement to typed route tooling depending on project. | [Ziggy](https://github.com/tighten/ziggy) |
| Laravel Excel | Spreadsheet import/export ecosystem, maintained separately from Laravel. | [Laravel Excel](https://docs.laravel-excel.com/4.x/) |
| Statamic | Laravel-based CMS for content-driven sites. | [Statamic](https://statamic.com/) |
| Sentry | External error/performance monitoring with a Laravel integration. | [Sentry Laravel](https://docs.sentry.io/platforms/php/guides/laravel/) |
| Flare | Spatie's hosted error/performance/log monitoring product. | [Flare](https://flareapp.io/) |
| Socialite Providers | Community adapters adding authentication providers beyond Socialite's built-in list. | [Socialite](https://laravel.com/php/docs/13.x/socialite) |
| MongoDB Laravel integration | `mongodb/laravel-mongodb`, officially maintained by MongoDB; not built-in SQL Eloquent support. | [Database](https://laravel.com/php/docs/13.x/database) |
| Spatie Permission | Adds stored roles and permissions that integrate with Laravel authorization. | [Permission](https://spatie.be/docs/laravel-permission/v8/introduction) |
| Spatie Media Library | Associates files with Eloquent models and uses Laravel Storage disks; optional Pro adds upload-management UI. | [Media Library](https://spatie.be/docs/laravel-medialibrary/v11/introduction) |
| Spatie Activitylog | Records application/user activity. | [Spatie packages](https://spatie.be/docs) |
| Spatie Backup | Creates application backups. | [Spatie packages](https://spatie.be/docs) |
| Spatie Data | Defines structured data objects. | [Spatie packages](https://spatie.be/docs) |
| Spatie Query Builder | Builds Eloquent queries from API request filters and sorts. | [Spatie packages](https://spatie.be/docs) |
| Spatie Health | Checks application/service health. | [Spatie packages](https://spatie.be/docs) |
| Spatie Multitenancy | Supports applications serving multiple tenants. | [Spatie packages](https://spatie.be/docs) |
| Spatie Event Sourcing | Models application state from recorded events. | [Spatie packages](https://spatie.be/docs) |
| Spatie PDF / Response Cache | Generates PDFs / caches full responses; separate optional packages. | [Spatie packages](https://spatie.be/docs) |
| React / Vue / Svelte | External frontend technologies used through Inertia or a separate API. | [Inertia](https://laravel.com/inertia) |
| Tailwind / shadcn variants | External styling/component tools selected by starters, not Laravel core. | [Starter kits](https://laravel.com/php/docs/13.x/starter-kits) |
| Vite / Node / npm / Bun | Frontend build/runtime/package tools; Laravel provides integration. | [Vite](https://laravel.com/php/docs/13.x/vite), [Installation](https://laravel.com/php/docs/13.x) |
| SQLite / PostgreSQL / MySQL / MariaDB / SQL Server | External database engines with first-party Laravel SQL support. | [Database](https://laravel.com/php/docs/13.x/database) |
| Redis / Memcached | External stores used through features such as cache; Redis can also back queues. | [Cache](https://laravel.com/php/docs/13.x/cache), [Queues](https://laravel.com/php/docs/13.x/queues) |
| S3 / SFTP / local storage / Flysystem | Storage destinations/protocols and the abstraction library underneath Laravel Storage. | [Filesystem](https://laravel.com/php/docs/13.x/filesystem) |
| Algolia / Meilisearch / Typesense / Turbopuffer | External search services/engines connected through Scout drivers. | [Scout](https://laravel.com/php/docs/13.x/scout) |
| Stripe / Paddle | Payment services wrapped by the corresponding Cashier integration. | [Stripe Cashier](https://laravel.com/php/docs/billing), [Paddle Cashier](https://laravel.com/php/docs/13.x/cashier-paddle) |
| SMTP / Mailgun / Postmark / Resend / SES / Cloudflare | External mail delivery transports/services supported by Laravel's mail integration. | [Mail](https://laravel.com/php/docs/13.x/mail) |
| Carbon | Date/time library encountered through Laravel date helpers and model date values. | [Helpers](https://laravel.com/php/docs/13.x/helpers#dates-and-time) |
| Symfony Mailer / Monolog / Guzzle | Libraries underneath Laravel mail/logging/HTTP capabilities. | [Mail](https://laravel.com/php/docs/13.x/mail), [Logging](https://laravel.com/php/docs/13.x/logging), [HTTP client](https://laravel.com/php/docs/13.x/http-client) |
| Intervention Image / GD / Imagick | Image library and PHP image-processing extensions powering the image API. | [Images](https://laravel.com/php/docs/13.x/images) |
| Docker / Vagrant / Nginx | External container, VM, and web-server tooling used by local/deployment products. | [Sail](https://laravel.com/php/docs/13.x/sail), [Homestead](https://laravel.com/php/docs/13.x/homestead), [Valet](https://laravel.com/php/docs/13.x/valet) |
| FrankenPHP / RoadRunner / Swoole | Application servers used by Octane; not replacements for Laravel's application code. | [Octane](https://laravel.com/php/docs/13.x/octane) |
| OpenAI / Anthropic / Gemini and other AI vendors | Model providers reached through AI SDK integrations; provider capability support varies. | [AI SDK](https://laravel.com/php/docs/13.x/ai-sdk) |

## Relationship stories for the interactive guide

These are editorial examples assembled from the documented relationships, not prescribed application architecture.

1. **Open the menu:** browser → `public/index.php` → application/providers → middleware → route → controller → Eloquent → database → Blade or Inertia response. [Lifecycle](https://laravel.com/php/docs/13.x/lifecycle), [Frontend](https://laravel.com/php/docs/13.x/frontend)
2. **Place an order:** Form Request checks input → policy checks permission → application code saves models in a transaction → event announces the order. An event is not automatically a browser message. [Validation](https://laravel.com/php/docs/13.x/validation), [Authorization](https://laravel.com/php/docs/13.x/authorization), [Database](https://laravel.com/php/docs/13.x/database), [Events](https://laravel.com/php/docs/13.x/events)
3. **Email a receipt:** app dispatches job → configured queue backend holds it → worker handles job → mailable → mail transport → delivery service. Horizon is added only on the Redis queue branch. [Queues](https://laravel.com/php/docs/13.x/queues), [Mail](https://laravel.com/php/docs/13.x/mail), [Horizon](https://laravel.com/php/docs/13.x/horizon)
4. **Show live kitchen status:** broadcast event → broadcaster/Reverb server → Echo subscription → browser updates UI. Queue processing is commonly part of broadcasting. [Broadcasting](https://laravel.com/php/docs/13.x/broadcasting), [Reverb](https://laravel.com/php/docs/13.x/reverb)
5. **Save a menu photo:** uploaded file → image API → Storage disk → local storage or S3 adapter. A facade, service, adapter, and external storage are separate parts of the same path. [Images](https://laravel.com/php/docs/13.x/images), [Filesystem](https://laravel.com/php/docs/13.x/filesystem), [Facades](https://laravel.com/php/docs/13.x/facades)
6. **Find a sandwich:** Eloquent/database full-text search may suffice → optionally Scout manages a searchable model → select a database or external engine. Semantic search is a separate capability with embedding/database prerequisites. [Search](https://laravel.com/php/docs/13.x/search), [Scout](https://laravel.com/php/docs/13.x/scout)
7. **Log in:** UI starter → Fortify → core authentication/session. A first-party SPA can use Sanctum cookies; personal tokens serve API clients; Passport adds OAuth2; Socialite signs in through somebody else's identity provider. [Fortify](https://laravel.com/php/docs/13.x/fortify), [Sanctum](https://laravel.com/php/docs/13.x/sanctum), [Passport](https://laravel.com/php/docs/13.x/passport), [Socialite](https://laravel.com/php/docs/13.x/socialite)
8. **Build a support bot:** Converse receives a platform message → AI SDK agent → model provider/tool → Converse sends response. MCP exposes or consumes tools; Boost helps the developer's coding agent. [Converse](https://laravel.com/php/docs/13.x/converse), [MCP](https://laravel.com/php/docs/13.x/mcp), [Boost](https://laravel.com/php/docs/13.x/boost)
9. **Ship and observe:** local Herd/Sail → application repository → Cloud or Forge → Nightwatch. Telescope inspects individual app events; Pulse summarizes app activity; Horizon focuses on Redis queues. [Herd](https://herd.laravel.com/), [Cloud](https://laravel.com/cloud), [Forge](https://laravel.com/forge), [Nightwatch](https://laravel.com/nightwatch), [Telescope](https://laravel.com/php/docs/13.x/telescope), [Pulse](https://laravel.com/php/docs/13.x/pulse), [Horizon](https://laravel.com/php/docs/13.x/horizon)

## Beginner gotchas and editorial guardrails

- **Core versus available:** docs navigation is a catalog, not an installed dependency list. Check the skeleton and package installation instructions.
- **Default versus requirement:** SQLite is a default starting database; Redis, Docker, a paid platform, and a JavaScript framework are not universal Laravel prerequisites. [Installation](https://laravel.com/php/docs/13.x), [Sail](https://laravel.com/php/docs/13.x/sail)
- **Queue versus scheduler:** the scheduler decides when to dispatch; a worker executes queued work. Merely creating a job class does not run a background process. [Queues](https://laravel.com/php/docs/13.x/queues), [Scheduling](https://laravel.com/php/docs/13.x/scheduling)
- **Model versus schema:** a model defines application behavior; migrations define database structure. Relationships do not remove the need to design keys/indexes. [Eloquent](https://laravel.com/php/docs/13.x/eloquent), [Migrations](https://laravel.com/php/docs/13.x/migrations)
- **Validation versus authorization:** valid input does not imply permission to perform the action. [Authorization](https://laravel.com/php/docs/13.x/authorization)
- **Roles versus policies:** roles/permissions packages can feed policy decisions; they do not replace core authorization checks. [Authorization](https://laravel.com/php/docs/13.x/authorization), [Spatie](https://spatie.be/docs)
- **Facade versus singleton:** static-looking syntax does not mean an ordinary global static service; container lifecycle still matters. [Facades](https://laravel.com/php/docs/13.x/facades), [Container](https://laravel.com/php/docs/13.x/container)
- **Octane lifecycle:** persistent workers make retained request-specific state and memory leaks meaningful. [Octane](https://laravel.com/php/docs/13.x/octane)
- **Version scope:** PHP 13.x documentation, Livewire 4, Inertia 3 starter examples, and Pest 5 marketing were observed. Do not silently apply older tutorial instructions. [Starters](https://laravel.com/php/docs/13.x/starter-kits), [Livewire](https://livewire.laravel.com/docs/4.x/upgrading), [Pest](https://pestphp.com/)
- **Dusk wording lag:** Dusk documentation names Pest 4 in its recommendation while Pest's homepage advertises 5. Say “Pest browser testing” without implying version 4 is latest. [Dusk](https://laravel.com/php/docs/13.x/dusk), [Pest](https://pestphp.com/)
- **Known status limits:** no verified shutdown date for Vapor; no verified retirement notice for Spark/Nova/Envoyer; no acquisition-date claims for Livewire/Inertia. Show observed product state, not speculation.
- **Documentation routes:** several canonical sidebar links omit the version (`/php/docs/head`, `/php/docs/billing`, `/php/docs/mix`, `/php/docs/envoy`). Keep resolved URLs and the verification date; do not assume every guessed `/13.x/name` URL resolves.

## Suggested card metadata

Use `name`, `shortDefinition`, `kind`, `ownership`, `installation`, `purpose`, `dependsOn`, `worksWith`, `alternatives`, `status`, `sourceUrl`, and `verifiedAt`. Keep the main map progressive: start with a request, then reveal supporting packages/products. Draw required dependencies differently from optional integrations. Treat all “why choose this?” wording as editorial guidance separate from sourced factual descriptions.
