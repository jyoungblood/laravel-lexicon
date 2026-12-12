// Generated from docs/ecosystem-research.md. Run npm run catalog.
export default [
  {
    "name": "Laravel PHP",
    "group": "Foundation",
    "classification": "",
    "summary": "A framework that organizes server code and supplies common application features.",
    "note": "",
    "sources": [
      {
        "label": "Installation",
        "url": "https://laravel.com/php/docs/13.x"
      }
    ]
  },
  {
    "name": "PHP",
    "group": "Foundation",
    "classification": "",
    "summary": "The language/runtime executing this Laravel application.",
    "note": "",
    "sources": [
      {
        "label": "Prerequisites",
        "url": "https://laravel.com/php/docs/13.x#installing-php-and-the-laravel-cli"
      }
    ]
  },
  {
    "name": "Composer",
    "group": "Foundation",
    "classification": "",
    "summary": "Installs PHP packages and generates the autoloader.",
    "note": "",
    "sources": [
      {
        "label": "Lifecycle",
        "url": "https://laravel.com/php/docs/13.x/lifecycle"
      }
    ]
  },
  {
    "name": "laravel/framework / Illuminate",
    "group": "Foundation",
    "classification": "",
    "summary": "The framework dependency; Illuminate is the namespace used by its components.",
    "note": "",
    "sources": [
      {
        "label": "Facades",
        "url": "https://laravel.com/php/docs/13.x/facades"
      }
    ]
  },
  {
    "name": "laravel/laravel",
    "group": "Foundation",
    "classification": "",
    "summary": "The application skeleton you customize; distinct from framework source.",
    "note": "",
    "sources": [
      {
        "label": "Skeleton",
        "url": "https://github.com/laravel/laravel/blob/13.x/composer.json"
      }
    ]
  },
  {
    "name": "public/index.php",
    "group": "Foundation",
    "classification": "",
    "summary": "The web request's entry point; loads the application.",
    "note": "",
    "sources": [
      {
        "label": "Lifecycle",
        "url": "https://laravel.com/php/docs/13.x/lifecycle"
      }
    ]
  },
  {
    "name": "bootstrap/app.php",
    "group": "Foundation",
    "classification": "",
    "summary": "Creates/configures the application and its HTTP entry behavior.",
    "note": "",
    "sources": [
      {
        "label": "Lifecycle",
        "url": "https://laravel.com/php/docs/13.x/lifecycle"
      }
    ]
  },
  {
    "name": "HTTP / console kernel",
    "group": "Foundation",
    "classification": "",
    "summary": "Runs the framework's request or command pipeline.",
    "note": "",
    "sources": [
      {
        "label": "Lifecycle",
        "url": "https://laravel.com/php/docs/13.x/lifecycle"
      }
    ]
  },
  {
    "name": "Service",
    "group": "Foundation",
    "classification": "",
    "summary": "An object doing a job, such as sending mail; also a common name for your own application classes.",
    "note": "",
    "sources": [
      {
        "label": "Container",
        "url": "https://laravel.com/php/docs/13.x/container"
      }
    ]
  },
  {
    "name": "Dependency injection",
    "group": "Foundation",
    "classification": "",
    "summary": "A class receives the objects it needs instead of constructing every dependency itself.",
    "note": "",
    "sources": [
      {
        "label": "Container",
        "url": "https://laravel.com/php/docs/13.x/container"
      }
    ]
  },
  {
    "name": "Service container",
    "group": "Foundation",
    "classification": "",
    "summary": "Builds objects and resolves their dependencies. Concrete classes often need no manual binding.",
    "note": "",
    "sources": [
      {
        "label": "Container",
        "url": "https://laravel.com/php/docs/13.x/container"
      }
    ]
  },
  {
    "name": "Binding",
    "group": "Foundation",
    "classification": "",
    "summary": "Tells the container which implementation to supply, particularly for an interface.",
    "note": "",
    "sources": [
      {
        "label": "Container",
        "url": "https://laravel.com/php/docs/13.x/container#binding-interfaces-to-implementations"
      }
    ]
  },
  {
    "name": "Singleton / scoped binding",
    "group": "Foundation",
    "classification": "",
    "summary": "Controls how long a resolved instance is reused. Scoped instances reset between request/job lifecycles.",
    "note": "",
    "sources": [
      {
        "label": "Container",
        "url": "https://laravel.com/php/docs/13.x/container#binding-basics"
      }
    ]
  },
  {
    "name": "Service provider",
    "group": "Foundation",
    "classification": "",
    "summary": "Registers and boots services. Application providers are listed in bootstrap/providers.php.",
    "note": "",
    "sources": [
      {
        "label": "Providers",
        "url": "https://laravel.com/php/docs/13.x/providers"
      }
    ]
  },
  {
    "name": "register / boot",
    "group": "Foundation",
    "classification": "",
    "summary": "Register container bindings first; boot integrations after providers have registered.",
    "note": "",
    "sources": [
      {
        "label": "Providers",
        "url": "https://laravel.com/php/docs/13.x/providers"
      }
    ]
  },
  {
    "name": "Contract",
    "group": "Foundation",
    "classification": "",
    "summary": "A PHP interface specifying what a service must support.",
    "note": "",
    "sources": [
      {
        "label": "Contracts",
        "url": "https://laravel.com/php/docs/13.x/contracts"
      }
    ]
  },
  {
    "name": "Facade",
    "group": "Foundation",
    "classification": "",
    "summary": "A convenient static-looking proxy to an object in the container, such as Cache::get().",
    "note": "",
    "sources": [
      {
        "label": "Facades",
        "url": "https://laravel.com/php/docs/13.x/facades"
      }
    ]
  },
  {
    "name": "Driver",
    "group": "Foundation",
    "classification": "",
    "summary": "A selectable implementation behind a shared API, such as database versus Redis cache.",
    "note": "",
    "sources": [
      {
        "label": "Cache",
        "url": "https://laravel.com/php/docs/13.x/cache"
      }
    ]
  },
  {
    "name": "Adapter",
    "group": "Foundation",
    "classification": "",
    "summary": "Integration code translating an API to a particular system; storage uses Flysystem adapters. Not a mandatory application folder.",
    "note": "",
    "sources": [
      {
        "label": "Filesystem",
        "url": "https://laravel.com/php/docs/13.x/filesystem"
      }
    ]
  },
  {
    "name": "Package / package discovery",
    "group": "Foundation",
    "classification": "",
    "summary": "Reusable Composer code; discovery can automatically register a package's providers.",
    "note": "",
    "sources": [
      {
        "label": "Packages",
        "url": "https://laravel.com/php/docs/13.x/packages"
      }
    ]
  },
  {
    "name": "Configuration / .env",
    "group": "Foundation",
    "classification": "",
    "summary": "Configuration files describe settings; environment values vary by machine/deployment.",
    "note": "",
    "sources": [
      {
        "label": "Configuration",
        "url": "https://laravel.com/php/docs/13.x/configuration"
      }
    ]
  },
  {
    "name": "app/",
    "group": "Foundation",
    "classification": "",
    "summary": "Application classes, including models, HTTP classes, and providers.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "routes/",
    "group": "Foundation",
    "classification": "",
    "summary": "Web/console route definitions; additional route files depend on installed features.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "resources/",
    "group": "Foundation",
    "classification": "",
    "summary": "Editable templates, CSS, and JavaScript sources.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "database/",
    "group": "Foundation",
    "classification": "",
    "summary": "Migrations, factories, and seeders.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "public/",
    "group": "Foundation",
    "classification": "",
    "summary": "Public web entry and assets; the web server should serve this directory.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "storage/",
    "group": "Foundation",
    "classification": "",
    "summary": "Generated files, logs, caches, and application files.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "tests/",
    "group": "Foundation",
    "classification": "",
    "summary": "Application tests.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "vendor/",
    "group": "Foundation",
    "classification": "",
    "summary": "Composer-managed dependencies.",
    "note": "",
    "sources": [
      {
        "label": "Structure",
        "url": "https://laravel.com/php/docs/13.x/structure"
      }
    ]
  },
  {
    "name": "Route",
    "group": "Requests & data",
    "classification": "",
    "summary": "Maps an HTTP method and URL to a handler.",
    "note": "",
    "sources": [
      {
        "label": "Routing",
        "url": "https://laravel.com/php/docs/13.x/routing"
      }
    ]
  },
  {
    "name": "Named route / URL generation",
    "group": "Requests & data",
    "classification": "",
    "summary": "Gives a route a reusable name instead of scattering literal URLs.",
    "note": "",
    "sources": [
      {
        "label": "Routing",
        "url": "https://laravel.com/php/docs/13.x/routing#named-routes"
      }
    ]
  },
  {
    "name": "Route model binding",
    "group": "Requests & data",
    "classification": "",
    "summary": "Resolves a URL parameter into an Eloquent model.",
    "note": "",
    "sources": [
      {
        "label": "Routing",
        "url": "https://laravel.com/php/docs/13.x/routing#route-model-binding"
      }
    ]
  },
  {
    "name": "Middleware",
    "group": "Requests & data",
    "classification": "",
    "summary": "Checks or transforms requests/responses around the handler.",
    "note": "",
    "sources": [
      {
        "label": "Middleware",
        "url": "https://laravel.com/php/docs/13.x/middleware"
      }
    ]
  },
  {
    "name": "Controller",
    "group": "Requests & data",
    "classification": "",
    "summary": "Groups request handlers, such as showing or saving a sandwich.",
    "note": "",
    "sources": [
      {
        "label": "Controllers",
        "url": "https://laravel.com/php/docs/13.x/controllers"
      }
    ]
  },
  {
    "name": "Request",
    "group": "Requests & data",
    "classification": "",
    "summary": "Gives access to input, headers, cookies, and uploaded files.",
    "note": "",
    "sources": [
      {
        "label": "Requests",
        "url": "https://laravel.com/php/docs/13.x/requests"
      }
    ]
  },
  {
    "name": "Validation",
    "group": "Requests & data",
    "classification": "",
    "summary": "Checks whether submitted data meets application rules.",
    "note": "",
    "sources": [
      {
        "label": "Validation",
        "url": "https://laravel.com/php/docs/13.x/validation"
      }
    ]
  },
  {
    "name": "Form Request",
    "group": "Requests & data",
    "classification": "",
    "summary": "A dedicated request class for validation and request authorization.",
    "note": "",
    "sources": [
      {
        "label": "Validation",
        "url": "https://laravel.com/php/docs/13.x/validation#form-request-validation"
      }
    ]
  },
  {
    "name": "Response",
    "group": "Requests & data",
    "classification": "",
    "summary": "Sends HTML, JSON, a redirect, a file, or streamed content back.",
    "note": "",
    "sources": [
      {
        "label": "Responses",
        "url": "https://laravel.com/php/docs/13.x/responses"
      }
    ]
  },
  {
    "name": "View / Blade",
    "group": "Requests & data",
    "classification": "",
    "summary": "Server-rendered templates with components and directives. Blade is core; Livewire is an additional framework.",
    "note": "",
    "sources": [
      {
        "label": "Blade",
        "url": "https://laravel.com/php/docs/13.x/blade"
      }
    ]
  },
  {
    "name": "Blade component / layout",
    "group": "Requests & data",
    "classification": "",
    "summary": "Reusable markup and page structure.",
    "note": "",
    "sources": [
      {
        "label": "Blade",
        "url": "https://laravel.com/php/docs/13.x/blade#components"
      }
    ]
  },
  {
    "name": "Database connection",
    "group": "Requests & data",
    "classification": "",
    "summary": "Configuration linking Laravel to a database engine.",
    "note": "",
    "sources": [
      {
        "label": "Database",
        "url": "https://laravel.com/php/docs/13.x/database"
      }
    ]
  },
  {
    "name": "SQL / query builder",
    "group": "Requests & data",
    "classification": "",
    "summary": "Query the database directly or with Laravel's fluent query API.",
    "note": "",
    "sources": [
      {
        "label": "Queries",
        "url": "https://laravel.com/php/docs/13.x/queries"
      }
    ]
  },
  {
    "name": "Eloquent ORM / model",
    "group": "Requests & data",
    "classification": "",
    "summary": "Represents database records as PHP objects that can be queried and saved.",
    "note": "",
    "sources": [
      {
        "label": "Eloquent",
        "url": "https://laravel.com/php/docs/13.x/eloquent"
      }
    ]
  },
  {
    "name": "Migration / schema",
    "group": "Requests & data",
    "classification": "",
    "summary": "Versioned changes defining tables, columns, and indexes.",
    "note": "",
    "sources": [
      {
        "label": "Migrations",
        "url": "https://laravel.com/php/docs/13.x/migrations"
      }
    ]
  },
  {
    "name": "Seeder",
    "group": "Requests & data",
    "classification": "",
    "summary": "Inserts initial or demonstration database content.",
    "note": "",
    "sources": [
      {
        "label": "Seeding",
        "url": "https://laravel.com/php/docs/13.x/seeding"
      }
    ]
  },
  {
    "name": "Factory",
    "group": "Requests & data",
    "classification": "",
    "summary": "Produces repeatable example model data for tests and seeding.",
    "note": "",
    "sources": [
      {
        "label": "Factories",
        "url": "https://laravel.com/php/docs/13.x/eloquent-factories"
      }
    ]
  },
  {
    "name": "Eloquent relationship",
    "group": "Requests & data",
    "classification": "",
    "summary": "Expresses links between models: a user has orders, an order belongs to a user.",
    "note": "",
    "sources": [
      {
        "label": "Relationships",
        "url": "https://laravel.com/php/docs/13.x/eloquent-relationships"
      }
    ]
  },
  {
    "name": "Pivot table / many-to-many",
    "group": "Requests & data",
    "classification": "",
    "summary": "Connects many records on both sides, such as sandwiches and ingredients.",
    "note": "",
    "sources": [
      {
        "label": "Relationships",
        "url": "https://laravel.com/php/docs/13.x/eloquent-relationships#many-to-many"
      }
    ]
  },
  {
    "name": "Polymorphic relationship",
    "group": "Requests & data",
    "classification": "",
    "summary": "Lets one relation refer to several model types, such as comments on posts or videos.",
    "note": "",
    "sources": [
      {
        "label": "Relationships",
        "url": "https://laravel.com/php/docs/13.x/eloquent-relationships#polymorphic-relationships"
      }
    ]
  },
  {
    "name": "Eager loading",
    "group": "Requests & data",
    "classification": "",
    "summary": "Fetches related records together to reduce repeated queries.",
    "note": "",
    "sources": [
      {
        "label": "Relationships",
        "url": "https://laravel.com/php/docs/13.x/eloquent-relationships#eager-loading"
      }
    ]
  },
  {
    "name": "Scope / observer / soft delete",
    "group": "Requests & data",
    "classification": "",
    "summary": "Reusable queries, model lifecycle reactions, and recoverable deletion behavior.",
    "note": "",
    "sources": [
      {
        "label": "Eloquent",
        "url": "https://laravel.com/php/docs/13.x/eloquent"
      }
    ]
  },
  {
    "name": "Accessor / mutator / cast",
    "group": "Requests & data",
    "classification": "",
    "summary": "Converts attributes when reading or writing model values.",
    "note": "",
    "sources": [
      {
        "label": "Mutators",
        "url": "https://laravel.com/php/docs/13.x/eloquent-mutators"
      }
    ]
  },
  {
    "name": "API resource / serialization",
    "group": "Requests & data",
    "classification": "",
    "summary": "Shapes model data sent to API clients; current resources include JSON:API support.",
    "note": "",
    "sources": [
      {
        "label": "Resources",
        "url": "https://laravel.com/php/docs/13.x/eloquent-resources"
      }
    ]
  },
  {
    "name": "Transaction",
    "group": "Requests & data",
    "classification": "",
    "summary": "Groups database writes so they succeed or roll back together.",
    "note": "",
    "sources": [
      {
        "label": "Database",
        "url": "https://laravel.com/php/docs/13.x/database#database-transactions"
      }
    ]
  },
  {
    "name": "Authentication",
    "group": "Requests & data",
    "classification": "",
    "summary": "Identifies the current user.",
    "note": "",
    "sources": [
      {
        "label": "Authentication",
        "url": "https://laravel.com/php/docs/13.x/authentication"
      }
    ]
  },
  {
    "name": "Guard / user provider",
    "group": "Requests & data",
    "classification": "",
    "summary": "A guard decides how to authenticate; a user provider retrieves user records.",
    "note": "",
    "sources": [
      {
        "label": "Authentication",
        "url": "https://laravel.com/php/docs/13.x/authentication"
      }
    ]
  },
  {
    "name": "Authorization / gate / policy",
    "group": "Requests & data",
    "classification": "",
    "summary": "Decides what a user may do; policies organize checks around models.",
    "note": "",
    "sources": [
      {
        "label": "Authorization",
        "url": "https://laravel.com/php/docs/13.x/authorization"
      }
    ]
  },
  {
    "name": "Session / cookies",
    "group": "Requests & data",
    "classification": "",
    "summary": "Maintains state between requests; a session backend is configurable.",
    "note": "",
    "sources": [
      {
        "label": "Session",
        "url": "https://laravel.com/php/docs/13.x/session"
      }
    ]
  },
  {
    "name": "CSRF protection",
    "group": "Requests & data",
    "classification": "",
    "summary": "Protects browser-authenticated actions from cross-site forged requests.",
    "note": "",
    "sources": [
      {
        "label": "CSRF",
        "url": "https://laravel.com/php/docs/13.x/csrf"
      }
    ]
  },
  {
    "name": "Password hashing",
    "group": "Requests & data",
    "classification": "",
    "summary": "Stores a one-way password representation and verifies submitted passwords.",
    "note": "",
    "sources": [
      {
        "label": "Hashing",
        "url": "https://laravel.com/php/docs/13.x/hashing"
      }
    ]
  },
  {
    "name": "Encryption",
    "group": "Requests & data",
    "classification": "",
    "summary": "Protects data that the application must later decrypt using its key.",
    "note": "",
    "sources": [
      {
        "label": "Encryption",
        "url": "https://laravel.com/php/docs/13.x/encryption"
      }
    ]
  },
  {
    "name": "Job",
    "group": "Capabilities",
    "classification": "",
    "summary": "A unit of application work that can be dispatched.",
    "note": "",
    "sources": [
      {
        "label": "Queues",
        "url": "https://laravel.com/php/docs/13.x/queues"
      }
    ]
  },
  {
    "name": "Queue / connection / worker",
    "group": "Capabilities",
    "classification": "",
    "summary": "A queue holds work; a connection selects its backend; a worker processes it. Async queues need running workers.",
    "note": "",
    "sources": [
      {
        "label": "Queues",
        "url": "https://laravel.com/php/docs/13.x/queues"
      }
    ]
  },
  {
    "name": "Event / listener",
    "group": "Capabilities",
    "classification": "",
    "summary": "Announces something happened and lets separate handlers react. Listeners may be queued.",
    "note": "",
    "sources": [
      {
        "label": "Events",
        "url": "https://laravel.com/php/docs/13.x/events"
      }
    ]
  },
  {
    "name": "Scheduler",
    "group": "Capabilities",
    "classification": "",
    "summary": "Expresses when commands/jobs should run; deployment must invoke the scheduler.",
    "note": "",
    "sources": [
      {
        "label": "Scheduling",
        "url": "https://laravel.com/php/docs/13.x/scheduling"
      }
    ]
  },
  {
    "name": "Broadcasting",
    "group": "Capabilities",
    "classification": "",
    "summary": "Sends server events to connected clients through a configured broadcaster.",
    "note": "",
    "sources": [
      {
        "label": "Broadcasting",
        "url": "https://laravel.com/php/docs/13.x/broadcasting"
      }
    ]
  },
  {
    "name": "Cache",
    "group": "Capabilities",
    "classification": "",
    "summary": "Reuses computed/retrieved values through interchangeable storage backends.",
    "note": "",
    "sources": [
      {
        "label": "Cache",
        "url": "https://laravel.com/php/docs/13.x/cache"
      }
    ]
  },
  {
    "name": "Atomic lock",
    "group": "Capabilities",
    "classification": "",
    "summary": "Coordinates competing processes through a supported shared cache store.",
    "note": "",
    "sources": [
      {
        "label": "Cache",
        "url": "https://laravel.com/php/docs/13.x/cache#atomic-locks"
      }
    ]
  },
  {
    "name": "Rate limiter",
    "group": "Capabilities",
    "classification": "",
    "summary": "Limits how often an action happens using cache-backed counters.",
    "note": "",
    "sources": [
      {
        "label": "Rate limiting",
        "url": "https://laravel.com/php/docs/13.x/rate-limiting"
      }
    ]
  },
  {
    "name": "Storage / filesystem disk",
    "group": "Capabilities",
    "classification": "",
    "summary": "A named storage configuration, backed by local files or a remote filesystem.",
    "note": "",
    "sources": [
      {
        "label": "Filesystem",
        "url": "https://laravel.com/php/docs/13.x/filesystem"
      }
    ]
  },
  {
    "name": "Image API",
    "group": "Capabilities",
    "classification": "",
    "summary": "Resizes/crops/encodes images; requires Intervention Image 4 and GD or Imagick.",
    "note": "",
    "sources": [
      {
        "label": "Images",
        "url": "https://laravel.com/php/docs/13.x/images"
      }
    ]
  },
  {
    "name": "Search",
    "group": "Capabilities",
    "classification": "",
    "summary": "Core database full-text/vector APIs; this documentation topic is not a separate laravel/search package.",
    "note": "",
    "sources": [
      {
        "label": "Search",
        "url": "https://laravel.com/php/docs/13.x/search"
      }
    ]
  },
  {
    "name": "Vector search / embeddings",
    "group": "Capabilities",
    "classification": "",
    "summary": "Searches meaning using numeric representations; documented database requirements and AI SDK apply.",
    "note": "",
    "sources": [
      {
        "label": "Search",
        "url": "https://laravel.com/php/docs/13.x/search"
      }
    ]
  },
  {
    "name": "Mail / mailable / transport",
    "group": "Capabilities",
    "classification": "",
    "summary": "Builds email messages and passes them to SMTP or a configured delivery provider.",
    "note": "",
    "sources": [
      {
        "label": "Mail",
        "url": "https://laravel.com/php/docs/13.x/mail"
      }
    ]
  },
  {
    "name": "Notification / channel",
    "group": "Capabilities",
    "classification": "",
    "summary": "Sends one application notification through selected channels such as mail or database.",
    "note": "",
    "sources": [
      {
        "label": "Notifications",
        "url": "https://laravel.com/php/docs/13.x/notifications"
      }
    ]
  },
  {
    "name": "HTTP client",
    "group": "Capabilities",
    "classification": "",
    "summary": "Calls external APIs, with retries, timeouts, pooling, and testing fakes.",
    "note": "",
    "sources": [
      {
        "label": "HTTP client",
        "url": "https://laravel.com/php/docs/13.x/http-client"
      }
    ]
  },
  {
    "name": "Process API",
    "group": "Capabilities",
    "classification": "",
    "summary": "Runs and tests operating-system processes.",
    "note": "",
    "sources": [
      {
        "label": "Processes",
        "url": "https://laravel.com/php/docs/13.x/processes"
      }
    ]
  },
  {
    "name": "Concurrency",
    "group": "Capabilities",
    "classification": "",
    "summary": "Executes independent PHP closures concurrently.",
    "note": "",
    "sources": [
      {
        "label": "Concurrency",
        "url": "https://laravel.com/php/docs/13.x/concurrency"
      }
    ]
  },
  {
    "name": "Collections / lazy collections",
    "group": "Capabilities",
    "classification": "",
    "summary": "Transforms groups of values; lazy collections can process values incrementally.",
    "note": "",
    "sources": [
      {
        "label": "Collections",
        "url": "https://laravel.com/php/docs/13.x/collections"
      }
    ]
  },
  {
    "name": "Helpers / strings / dates",
    "group": "Capabilities",
    "classification": "",
    "summary": "Common utility operations available throughout the application.",
    "note": "",
    "sources": [
      {
        "label": "Helpers",
        "url": "https://laravel.com/php/docs/13.x/helpers"
      }
    ]
  },
  {
    "name": "Localization",
    "group": "Capabilities",
    "classification": "",
    "summary": "Selects translated strings and plural forms for the active locale.",
    "note": "",
    "sources": [
      {
        "label": "Localization",
        "url": "https://laravel.com/php/docs/13.x/localization"
      }
    ]
  },
  {
    "name": "Context",
    "group": "Capabilities",
    "classification": "",
    "summary": "Carries useful contextual data through request/job logging.",
    "note": "",
    "sources": [
      {
        "label": "Context",
        "url": "https://laravel.com/php/docs/13.x/context"
      }
    ]
  },
  {
    "name": "Logging / channels",
    "group": "Capabilities",
    "classification": "",
    "summary": "Sends diagnostic messages to configured destinations; Laravel integrates Monolog.",
    "note": "",
    "sources": [
      {
        "label": "Logging",
        "url": "https://laravel.com/php/docs/13.x/logging"
      }
    ]
  },
  {
    "name": "Exceptions / error reporting",
    "group": "Capabilities",
    "classification": "",
    "summary": "Reports failures and renders suitable HTTP error responses.",
    "note": "",
    "sources": [
      {
        "label": "Errors",
        "url": "https://laravel.com/php/docs/13.x/errors"
      }
    ]
  },
  {
    "name": "Artisan",
    "group": "Capabilities",
    "classification": "",
    "summary": "Runs application commands and generates common classes.",
    "note": "",
    "sources": [
      {
        "label": "Artisan",
        "url": "https://laravel.com/php/docs/13.x/artisan"
      }
    ]
  },
  {
    "name": "Tests / fakes / mocks",
    "group": "Capabilities",
    "classification": "",
    "summary": "Checks behavior while controlling databases, requests, and external interactions.",
    "note": "",
    "sources": [
      {
        "label": "Testing",
        "url": "https://laravel.com/php/docs/13.x/testing"
      }
    ]
  },
  {
    "name": "Cashier (Stripe)",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Subscription/billing integration with Stripe; Stripe remains the external payment service.",
    "note": "",
    "sources": [
      {
        "label": "Cashier Stripe",
        "url": "https://laravel.com/php/docs/billing"
      }
    ]
  },
  {
    "name": "Cashier (Paddle)",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Billing integration with Paddle; separate package from Stripe Cashier.",
    "note": "",
    "sources": [
      {
        "label": "Cashier Paddle",
        "url": "https://laravel.com/php/docs/13.x/cashier-paddle"
      }
    ]
  },
  {
    "name": "Dusk",
    "group": "Official packages",
    "classification": "Optional dev",
    "summary": "Browser automation/testing. Current docs recommend Pest browser testing for new projects.",
    "note": "",
    "sources": [
      {
        "label": "Dusk",
        "url": "https://laravel.com/php/docs/13.x/dusk"
      }
    ]
  },
  {
    "name": "Envoy",
    "group": "Official packages",
    "classification": "Optional dev",
    "summary": "Runs scripted remote-server tasks using Blade-like syntax. Distinct from hosted Envoyer.",
    "note": "",
    "sources": [
      {
        "label": "Envoy",
        "url": "https://laravel.com/php/docs/envoy"
      }
    ]
  },
  {
    "name": "Fortify",
    "group": "Official packages",
    "classification": "Optional; starter dependency",
    "summary": "Supplies authentication routes/actions without supplying a frontend.",
    "note": "",
    "sources": [
      {
        "label": "Fortify",
        "url": "https://laravel.com/php/docs/13.x/fortify"
      }
    ]
  },
  {
    "name": "Folio",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Creates page routes from Blade template files.",
    "note": "",
    "sources": [
      {
        "label": "Folio",
        "url": "https://laravel.com/php/docs/13.x/folio"
      }
    ]
  },
  {
    "name": "Head",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Manages titles, metadata, social cards, and structured data with Blade, Livewire, or Inertia.",
    "note": "",
    "sources": [
      {
        "label": "Head",
        "url": "https://laravel.com/php/docs/head"
      }
    ]
  },
  {
    "name": "Homestead",
    "group": "Official packages",
    "classification": "Legacy",
    "summary": "Vagrant development environment; explicitly no longer actively maintained.",
    "note": "",
    "sources": [
      {
        "label": "Homestead",
        "url": "https://laravel.com/php/docs/13.x/homestead"
      }
    ]
  },
  {
    "name": "Horizon",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Monitors and manages Redis queue workers. Requires Redis; not a generic dashboard for every queue backend.",
    "note": "",
    "sources": [
      {
        "label": "Horizon",
        "url": "https://laravel.com/php/docs/13.x/horizon"
      }
    ]
  },
  {
    "name": "Mix",
    "group": "Official packages",
    "classification": "Legacy",
    "summary": "Webpack build wrapper; explicitly no longer actively maintained. Vite replaced it in new apps.",
    "note": "",
    "sources": [
      {
        "label": "Mix",
        "url": "https://laravel.com/php/docs/mix"
      }
    ]
  },
  {
    "name": "Octane",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Keeps the application in memory under FrankenPHP, RoadRunner, or Swoole/Open Swoole. Watch long-lived state.",
    "note": "",
    "sources": [
      {
        "label": "Octane",
        "url": "https://laravel.com/php/docs/13.x/octane"
      }
    ]
  },
  {
    "name": "Passport",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Makes the application an OAuth2 authorization server. Choose only when OAuth2 is needed.",
    "note": "",
    "sources": [
      {
        "label": "Passport",
        "url": "https://laravel.com/php/docs/13.x/passport"
      }
    ]
  },
  {
    "name": "Pennant",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Feature flags for controlled rollout and experiments.",
    "note": "",
    "sources": [
      {
        "label": "Pennant",
        "url": "https://laravel.com/php/docs/13.x/pennant"
      }
    ]
  },
  {
    "name": "Pint",
    "group": "Official packages",
    "classification": "Included dev tooling",
    "summary": "Formats PHP code; built on PHP CS Fixer.",
    "note": "",
    "sources": [
      {
        "label": "Pint",
        "url": "https://laravel.com/php/docs/13.x/pint"
      }
    ]
  },
  {
    "name": "Precognition",
    "group": "Official packages",
    "classification": "Core support + client integration",
    "summary": "Runs validation before submitting the actual action; controller methods do not execute during precognition.",
    "note": "",
    "sources": [
      {
        "label": "Precognition",
        "url": "https://laravel.com/php/docs/13.x/precognition"
      }
    ]
  },
  {
    "name": "Prompts",
    "group": "Official packages",
    "classification": "Included package",
    "summary": "Builds interactive terminal forms for Artisan or other PHP commands.",
    "note": "",
    "sources": [
      {
        "label": "Prompts",
        "url": "https://laravel.com/php/docs/13.x/prompts"
      }
    ]
  },
  {
    "name": "Pulse",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Application performance/usage dashboard; its first-party storage needs MySQL, MariaDB, or PostgreSQL.",
    "note": "",
    "sources": [
      {
        "label": "Pulse",
        "url": "https://laravel.com/php/docs/13.x/pulse"
      }
    ]
  },
  {
    "name": "Reverb",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Laravel's WebSocket server; one choice of server for broadcasting, alongside external alternatives.",
    "note": "",
    "sources": [
      {
        "label": "Reverb",
        "url": "https://laravel.com/php/docs/13.x/reverb"
      }
    ]
  },
  {
    "name": "Sail",
    "group": "Official packages",
    "classification": "Optional dev",
    "summary": "CLI and Docker Compose development environment; Docker containers are different from the service container.",
    "note": "",
    "sources": [
      {
        "label": "Sail",
        "url": "https://laravel.com/php/docs/13.x/sail"
      }
    ]
  },
  {
    "name": "Sanctum",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Personal access tokens and first-party SPA cookie authentication; not an OAuth2 server.",
    "note": "",
    "sources": [
      {
        "label": "Sanctum",
        "url": "https://laravel.com/php/docs/13.x/sanctum"
      }
    ]
  },
  {
    "name": "Scout",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Model search/index synchronization; database/collection engines or Algolia, Meilisearch, Typesense, Turbopuffer drivers.",
    "note": "",
    "sources": [
      {
        "label": "Scout",
        "url": "https://laravel.com/php/docs/13.x/scout"
      }
    ]
  },
  {
    "name": "Socialite",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Signs users in through external OAuth providers, such as GitHub or Google.",
    "note": "",
    "sources": [
      {
        "label": "Socialite",
        "url": "https://laravel.com/php/docs/13.x/socialite"
      }
    ]
  },
  {
    "name": "Telescope",
    "group": "Official packages",
    "classification": "Optional",
    "summary": "Inspects individual requests, queries, exceptions, jobs, mail, and more; especially useful locally.",
    "note": "",
    "sources": [
      {
        "label": "Telescope",
        "url": "https://laravel.com/php/docs/13.x/telescope"
      }
    ]
  },
  {
    "name": "Valet",
    "group": "Official packages",
    "classification": "Optional local tool",
    "summary": "Lightweight macOS development web server with local .test domains.",
    "note": "",
    "sources": [
      {
        "label": "Valet",
        "url": "https://laravel.com/php/docs/13.x/valet"
      }
    ]
  },
  {
    "name": "Laravel AI SDK (laravel/ai)",
    "group": "Frontend & tools",
    "classification": "Optional",
    "summary": "Common API for model providers, agents, tools, structured output, images, audio, and embeddings.",
    "note": "",
    "sources": [
      {
        "label": "AI SDK",
        "url": "https://laravel.com/php/docs/13.x/ai-sdk"
      }
    ]
  },
  {
    "name": "Converse (laravel/converse)",
    "group": "Frontend & tools",
    "classification": "Optional",
    "summary": "Connects bots to Slack, Telegram, GitHub, Teams, or web chat; integrates with the AI SDK.",
    "note": "",
    "sources": [
      {
        "label": "Converse",
        "url": "https://laravel.com/php/docs/13.x/converse"
      }
    ]
  },
  {
    "name": "Laravel MCP",
    "group": "Frontend & tools",
    "classification": "Optional",
    "summary": "Exposes application tools/resources/prompts through MCP and supports calling other MCP servers.",
    "note": "",
    "sources": [
      {
        "label": "MCP",
        "url": "https://laravel.com/php/docs/13.x/mcp"
      }
    ]
  },
  {
    "name": "Boost",
    "group": "Frontend & tools",
    "classification": "Optional dev",
    "summary": "Gives coding agents Laravel documentation, tools, guidelines, and skills. It assists development.",
    "note": "",
    "sources": [
      {
        "label": "Boost",
        "url": "https://laravel.com/php/docs/13.x/boost"
      }
    ]
  },
  {
    "name": "Agent Kit",
    "group": "Frontend & tools",
    "classification": "Starter",
    "summary": "Combines AI SDK, Converse, and MCP for agent projects; no web frontend or user authentication.",
    "note": "",
    "sources": [
      {
        "label": "Agent Kit",
        "url": "https://laravel.com/php/docs/13.x/agent-kit"
      }
    ]
  },
  {
    "name": "Inertia",
    "group": "Frontend & tools",
    "classification": "Optional framework/adapters",
    "summary": "Connects server routes/controllers to React, Vue, or Svelte pages without requiring a separate API. Laravel presents it as one of its frameworks.",
    "note": "",
    "sources": [
      {
        "label": "Inertia",
        "url": "https://laravel.com/inertia"
      }
    ]
  },
  {
    "name": "Laravel Livewire",
    "group": "Frontend & tools",
    "classification": "Optional framework",
    "summary": "Builds reactive interfaces with PHP and Blade. Current docs/site call it Laravel Livewire.",
    "note": "",
    "sources": [
      {
        "label": "Livewire",
        "url": "https://livewire.laravel.com/"
      },
      {
        "label": "Frontend",
        "url": "https://laravel.com/php/docs/13.x/frontend"
      }
    ]
  },
  {
    "name": "Alpine.js",
    "group": "Frontend & tools",
    "classification": "Livewire ecosystem",
    "summary": "Lightweight browser interactivity; Livewire ships with it. Avoid adding a second copy blindly.",
    "note": "",
    "sources": [
      {
        "label": "Livewire",
        "url": "https://livewire.laravel.com/"
      }
    ]
  },
  {
    "name": "Flux UI",
    "group": "Frontend & tools",
    "classification": "Livewire ecosystem; free/paid components",
    "summary": "Component library from the Livewire/Alpine team; used by Laravel's Livewire starter. React beta also appears on its site.",
    "note": "",
    "sources": [
      {
        "label": "Flux",
        "url": "https://fluxui.dev/"
      }
    ]
  },
  {
    "name": "Volt",
    "group": "Frontend & tools",
    "classification": "Historical/add-on",
    "summary": "Single-file Livewire approach. Livewire 4 supports class-based single-file components directly and documents migration from Volt.",
    "note": "",
    "sources": [
      {
        "label": "Livewire upgrade",
        "url": "https://livewire.laravel.com/docs/4.x/upgrading#upgrading-volt"
      }
    ]
  },
  {
    "name": "Blaze",
    "group": "Frontend & tools",
    "classification": "Optional Livewire ecosystem",
    "summary": "Optimizes Blade component compilation/rendering; separate livewire/blaze package.",
    "note": "",
    "sources": [
      {
        "label": "Blaze",
        "url": "https://blazephp.dev/"
      }
    ]
  },
  {
    "name": "Echo",
    "group": "Frontend & tools",
    "classification": "Optional JS package",
    "summary": "Browser-side broadcasting subscriptions; pairs with Reverb or another broadcaster.",
    "note": "",
    "sources": [
      {
        "label": "Broadcasting",
        "url": "https://laravel.com/php/docs/13.x/broadcasting"
      }
    ]
  },
  {
    "name": "Echo React / Vue / Svelte helpers",
    "group": "Frontend & tools",
    "classification": "Optional JS integrations",
    "summary": "Framework-specific wrappers for Echo subscriptions.",
    "note": "",
    "sources": [
      {
        "label": "Broadcasting",
        "url": "https://laravel.com/php/docs/13.x/broadcasting"
      }
    ]
  },
  {
    "name": "Laravel Vite plugin",
    "group": "Frontend & tools",
    "classification": "Included build integration",
    "summary": "Connects external Vite asset tooling to Laravel development and Blade asset loading.",
    "note": "",
    "sources": [
      {
        "label": "Vite",
        "url": "https://laravel.com/php/docs/13.x/vite"
      }
    ]
  },
  {
    "name": "Wayfinder + Vite plugin",
    "group": "Frontend & tools",
    "classification": "Optional; beta",
    "summary": "Generates typed TypeScript functions for Laravel controllers/routes. README explicitly marks its API beta.",
    "note": "",
    "sources": [
      {
        "label": "Wayfinder",
        "url": "https://github.com/laravel/wayfinder"
      }
    ]
  },
  {
    "name": "Tinker",
    "group": "Frontend & tools",
    "classification": "Included package",
    "summary": "Interactive PHP shell with the application loaded.",
    "note": "",
    "sources": [
      {
        "label": "Artisan",
        "url": "https://laravel.com/php/docs/13.x/artisan#tinker"
      }
    ]
  },
  {
    "name": "Pail",
    "group": "Frontend & tools",
    "classification": "Included dev tooling",
    "summary": "Streams and filters application logs in the terminal.",
    "note": "",
    "sources": [
      {
        "label": "Pail",
        "url": "https://github.com/laravel/pail"
      }
    ]
  },
  {
    "name": "PAO",
    "group": "Frontend & tools",
    "classification": "Included dev tooling",
    "summary": "Condenses PHP tool output for AI agents, while preserving normal human terminal output.",
    "note": "",
    "sources": [
      {
        "label": "PAO",
        "url": "https://github.com/laravel/pao"
      }
    ]
  },
  {
    "name": "Multiplex",
    "group": "Frontend & tools",
    "classification": "Optional skeleton dependency",
    "summary": "Tabbed terminal interface for running several development commands.",
    "note": "",
    "sources": [
      {
        "label": "Multiplex",
        "url": "https://github.com/laravel/multiplex"
      }
    ]
  },
  {
    "name": "Roster",
    "group": "Frontend & tools",
    "classification": "Supporting library",
    "summary": "Detects packages and approaches used in a Laravel project.",
    "note": "",
    "sources": [
      {
        "label": "Roster",
        "url": "https://github.com/laravel/roster"
      }
    ]
  },
  {
    "name": "Serializable Closure",
    "group": "Frontend & tools",
    "classification": "Supporting library",
    "summary": "Serializes PHP closures for capabilities that need to transport/store them.",
    "note": "",
    "sources": [
      {
        "label": "Source",
        "url": "https://github.com/laravel/serializable-closure"
      }
    ]
  },
  {
    "name": "Laravel CLI / older Installer",
    "group": "Frontend & tools",
    "classification": "Local tool",
    "summary": "Creates projects; current CLI replaces the older Composer installer workflow and may conflict on PATH.",
    "note": "",
    "sources": [
      {
        "label": "Installation",
        "url": "https://laravel.com/php/docs/13.x#installing-php-and-the-laravel-cli"
      }
    ]
  },
  {
    "name": "React",
    "group": "Starter kits",
    "classification": "",
    "summary": "Laravel + Inertia + React + TypeScript + Tailwind + shadcn/ui.",
    "note": "",
    "sources": [
      {
        "label": "Starter kits",
        "url": "https://laravel.com/php/docs/13.x/starter-kits"
      }
    ]
  },
  {
    "name": "Vue",
    "group": "Starter kits",
    "classification": "",
    "summary": "Laravel + Inertia + Vue + TypeScript + Tailwind + shadcn-vue.",
    "note": "",
    "sources": [
      {
        "label": "Starter kits",
        "url": "https://laravel.com/php/docs/13.x/starter-kits"
      }
    ]
  },
  {
    "name": "Svelte",
    "group": "Starter kits",
    "classification": "",
    "summary": "Laravel + Inertia + Svelte + TypeScript + Tailwind + shadcn-svelte.",
    "note": "",
    "sources": [
      {
        "label": "Starter kits",
        "url": "https://laravel.com/php/docs/13.x/starter-kits"
      }
    ]
  },
  {
    "name": "Livewire",
    "group": "Starter kits",
    "classification": "",
    "summary": "Laravel + Livewire + Tailwind + Flux UI.",
    "note": "",
    "sources": [
      {
        "label": "Starter kits",
        "url": "https://laravel.com/php/docs/13.x/starter-kits"
      }
    ]
  },
  {
    "name": "WorkOS variants",
    "group": "Starter kits",
    "classification": "",
    "summary": "Starter authentication connected to an external identity service.",
    "note": "",
    "sources": [
      {
        "label": "Starter kits",
        "url": "https://laravel.com/php/docs/13.x/starter-kits#workos"
      }
    ]
  },
  {
    "name": "Agent Kit",
    "group": "Starter kits",
    "classification": "",
    "summary": "Bot/agent starting point, distinct from authenticated web UI starters.",
    "note": "",
    "sources": [
      {
        "label": "Agent Kit",
        "url": "https://laravel.com/php/docs/13.x/agent-kit"
      }
    ]
  },
  {
    "name": "Breeze",
    "group": "Starter kits",
    "classification": "",
    "summary": "Older minimal authentication scaffolding; README targets Laravel 11.x and prior.",
    "note": "",
    "sources": [
      {
        "label": "Breeze",
        "url": "https://github.com/laravel/breeze"
      }
    ]
  },
  {
    "name": "Jetstream",
    "group": "Starter kits",
    "classification": "",
    "summary": "Older application scaffolding; README directs new projects to current kits and targets 11.x/prior.",
    "note": "",
    "sources": [
      {
        "label": "Jetstream",
        "url": "https://github.com/laravel/jetstream"
      }
    ]
  },
  {
    "name": "Laravel UI",
    "group": "Starter kits",
    "classification": "",
    "summary": "Legacy Bootstrap authentication scaffolding. Its old recommendation of Breeze/Jetstream is superseded by current kit docs.",
    "note": "",
    "sources": [
      {
        "label": "UI",
        "url": "https://github.com/laravel/ui"
      }
    ]
  },
  {
    "name": "Cloud",
    "group": "Products",
    "classification": "",
    "summary": "Managed application deployment, compute, workers, storage, and databases.",
    "note": "Active; now supports multiple languages/frameworks, not only Laravel PHP.",
    "sources": [
      {
        "label": "Cloud",
        "url": "https://laravel.com/cloud"
      }
    ]
  },
  {
    "name": "Forge",
    "group": "Products",
    "classification": "",
    "summary": "Provisions/manages servers and deployments while retaining server control.",
    "note": "Active; current offering includes Laravel VPS and zero-downtime deployment.",
    "sources": [
      {
        "label": "Forge",
        "url": "https://laravel.com/forge"
      }
    ]
  },
  {
    "name": "Laravel VPS",
    "group": "Products",
    "classification": "",
    "summary": "Server offering available through Forge.",
    "note": "Infrastructure product; distinct from framework code and Cloud's managed app model.",
    "sources": [
      {
        "label": "Forge",
        "url": "https://laravel.com/forge"
      }
    ]
  },
  {
    "name": "Nightwatch",
    "group": "Products",
    "classification": "",
    "summary": "Hosted monitoring for Laravel requests, jobs, exceptions, and performance.",
    "note": "Active; works regardless of deployment platform.",
    "sources": [
      {
        "label": "Nightwatch",
        "url": "https://laravel.com/nightwatch"
      }
    ]
  },
  {
    "name": "Herd / Herd Pro",
    "group": "Products",
    "classification": "",
    "summary": "Native local development environment and optional paid capabilities.",
    "note": "Active on macOS/Windows; current site also supports Laravel Rust/Go. Not production hosting.",
    "sources": [
      {
        "label": "Herd",
        "url": "https://herd.laravel.com/"
      }
    ]
  },
  {
    "name": "Vapor",
    "group": "Products",
    "classification": "",
    "summary": "AWS-powered serverless Laravel deployment platform.",
    "note": "No new signups; landing page directs teams toward Cloud. No shutdown date verified.",
    "sources": [
      {
        "label": "Vapor",
        "url": "https://vapor.laravel.com/"
      }
    ]
  },
  {
    "name": "Envoyer",
    "group": "Products",
    "classification": "",
    "summary": "Hosted deployment orchestration for PHP servers.",
    "note": "Signup/pricing still present; do not confuse with Envoy or infer retirement from Forge feature overlap.",
    "sources": [
      {
        "label": "Envoyer",
        "url": "https://envoyer.io/"
      }
    ]
  },
  {
    "name": "Nova",
    "group": "Products",
    "classification": "",
    "summary": "Licensed administration panel integrated with Eloquent and policies.",
    "note": "Purchase/docs active. Distinct from open-source Filament.",
    "sources": [
      {
        "label": "Nova",
        "url": "https://nova.laravel.com/"
      }
    ]
  },
  {
    "name": "Spark",
    "group": "Products",
    "classification": "",
    "summary": "Licensed subscription billing portal for Laravel applications.",
    "note": "Purchase page active; supports Stripe/Paddle. Its page still names older kits, so current kit docs govern new scaffolding choices.",
    "sources": [
      {
        "label": "Spark",
        "url": "https://spark.laravel.com/"
      }
    ]
  },
  {
    "name": "Filament",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Open-source framework for admin panels and business software; built around Laravel/Livewire.",
    "note": "",
    "sources": [
      {
        "label": "Filament",
        "url": "https://filamentphp.com/"
      },
      {
        "label": "Livewire",
        "url": "https://livewire.laravel.com/"
      }
    ]
  },
  {
    "name": "Pest",
    "group": "Community & integrations",
    "classification": "",
    "summary": "PHP test framework with concise tests, browser tests, and AI evaluations; homepage currently advertises Pest 5.",
    "note": "",
    "sources": [
      {
        "label": "Pest",
        "url": "https://pestphp.com/"
      }
    ]
  },
  {
    "name": "PHPUnit / Mockery / Faker / Collision",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Testing runner, mocking, sample data, and terminal error tooling present in the inspected skeleton.",
    "note": "",
    "sources": [
      {
        "label": "Skeleton dependencies",
        "url": "https://github.com/laravel/laravel/blob/13.x/composer.json"
      }
    ]
  },
  {
    "name": "Larastan / PHPStan",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Laravel-aware static analysis: finds code/type issues without exercising every path.",
    "note": "",
    "sources": [
      {
        "label": "Larastan",
        "url": "https://github.com/larastan/larastan"
      }
    ]
  },
  {
    "name": "Debugbar",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Development toolbar integrating PHP Debug Bar. Current package is fruitcake/laravel-debugbar; old Barry vd. Heuvel URL redirects.",
    "note": "",
    "sources": [
      {
        "label": "Debugbar",
        "url": "https://github.com/fruitcake/laravel-debugbar"
      }
    ]
  },
  {
    "name": "Ziggy",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Tighten's JavaScript route helper using Laravel's named routes. An alternative/complement to typed route tooling depending on project.",
    "note": "",
    "sources": [
      {
        "label": "Ziggy",
        "url": "https://github.com/tighten/ziggy"
      }
    ]
  },
  {
    "name": "Laravel Excel",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Spreadsheet import/export ecosystem, maintained separately from Laravel.",
    "note": "",
    "sources": [
      {
        "label": "Laravel Excel",
        "url": "https://docs.laravel-excel.com/4.x/"
      }
    ]
  },
  {
    "name": "Statamic",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Laravel-based CMS for content-driven sites.",
    "note": "",
    "sources": [
      {
        "label": "Statamic",
        "url": "https://statamic.com/"
      }
    ]
  },
  {
    "name": "Sentry",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External error/performance monitoring with a Laravel integration.",
    "note": "",
    "sources": [
      {
        "label": "Sentry Laravel",
        "url": "https://docs.sentry.io/platforms/php/guides/laravel/"
      }
    ]
  },
  {
    "name": "Flare",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Spatie's hosted error/performance/log monitoring product.",
    "note": "",
    "sources": [
      {
        "label": "Flare",
        "url": "https://flareapp.io/"
      }
    ]
  },
  {
    "name": "Socialite Providers",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Community adapters adding authentication providers beyond Socialite's built-in list.",
    "note": "",
    "sources": [
      {
        "label": "Socialite",
        "url": "https://laravel.com/php/docs/13.x/socialite"
      }
    ]
  },
  {
    "name": "MongoDB Laravel integration",
    "group": "Community & integrations",
    "classification": "",
    "summary": "mongodb/laravel-mongodb, officially maintained by MongoDB; not built-in SQL Eloquent support.",
    "note": "",
    "sources": [
      {
        "label": "Database",
        "url": "https://laravel.com/php/docs/13.x/database"
      }
    ]
  },
  {
    "name": "Spatie Permission",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Adds stored roles and permissions that integrate with Laravel authorization.",
    "note": "",
    "sources": [
      {
        "label": "Permission",
        "url": "https://spatie.be/docs/laravel-permission/v8/introduction"
      }
    ]
  },
  {
    "name": "Spatie Media Library",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Associates files with Eloquent models and uses Laravel Storage disks; optional Pro adds upload-management UI.",
    "note": "",
    "sources": [
      {
        "label": "Media Library",
        "url": "https://spatie.be/docs/laravel-medialibrary/v11/introduction"
      }
    ]
  },
  {
    "name": "Spatie Activitylog",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Records application/user activity.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "Spatie Backup",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Creates application backups.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "Spatie Data",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Defines structured data objects.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "Spatie Query Builder",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Builds Eloquent queries from API request filters and sorts.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "Spatie Health",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Checks application/service health.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "Spatie Multitenancy",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Supports applications serving multiple tenants.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "Spatie Event Sourcing",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Models application state from recorded events.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "Spatie PDF / Response Cache",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Generates PDFs / caches full responses; separate optional packages.",
    "note": "",
    "sources": [
      {
        "label": "Spatie packages",
        "url": "https://spatie.be/docs"
      }
    ]
  },
  {
    "name": "React / Vue / Svelte",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External frontend technologies used through Inertia or a separate API.",
    "note": "",
    "sources": [
      {
        "label": "Inertia",
        "url": "https://laravel.com/inertia"
      }
    ]
  },
  {
    "name": "Tailwind / shadcn variants",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External styling/component tools selected by starters, not Laravel core.",
    "note": "",
    "sources": [
      {
        "label": "Starter kits",
        "url": "https://laravel.com/php/docs/13.x/starter-kits"
      }
    ]
  },
  {
    "name": "Vite / Node / npm / Bun",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Frontend build/runtime/package tools; Laravel provides integration.",
    "note": "",
    "sources": [
      {
        "label": "Vite",
        "url": "https://laravel.com/php/docs/13.x/vite"
      },
      {
        "label": "Installation",
        "url": "https://laravel.com/php/docs/13.x"
      }
    ]
  },
  {
    "name": "SQLite / PostgreSQL / MySQL / MariaDB / SQL Server",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External database engines with first-party Laravel SQL support.",
    "note": "",
    "sources": [
      {
        "label": "Database",
        "url": "https://laravel.com/php/docs/13.x/database"
      }
    ]
  },
  {
    "name": "Redis / Memcached",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External stores used through features such as cache; Redis can also back queues.",
    "note": "",
    "sources": [
      {
        "label": "Cache",
        "url": "https://laravel.com/php/docs/13.x/cache"
      },
      {
        "label": "Queues",
        "url": "https://laravel.com/php/docs/13.x/queues"
      }
    ]
  },
  {
    "name": "S3 / SFTP / local storage / Flysystem",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Storage destinations/protocols and the abstraction library underneath Laravel Storage.",
    "note": "",
    "sources": [
      {
        "label": "Filesystem",
        "url": "https://laravel.com/php/docs/13.x/filesystem"
      }
    ]
  },
  {
    "name": "Algolia / Meilisearch / Typesense / Turbopuffer",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External search services/engines connected through Scout drivers.",
    "note": "",
    "sources": [
      {
        "label": "Scout",
        "url": "https://laravel.com/php/docs/13.x/scout"
      }
    ]
  },
  {
    "name": "Stripe / Paddle",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Payment services wrapped by the corresponding Cashier integration.",
    "note": "",
    "sources": [
      {
        "label": "Stripe Cashier",
        "url": "https://laravel.com/php/docs/billing"
      },
      {
        "label": "Paddle Cashier",
        "url": "https://laravel.com/php/docs/13.x/cashier-paddle"
      }
    ]
  },
  {
    "name": "SMTP / Mailgun / Postmark / Resend / SES / Cloudflare",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External mail delivery transports/services supported by Laravel's mail integration.",
    "note": "",
    "sources": [
      {
        "label": "Mail",
        "url": "https://laravel.com/php/docs/13.x/mail"
      }
    ]
  },
  {
    "name": "Carbon",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Date/time library encountered through Laravel date helpers and model date values.",
    "note": "",
    "sources": [
      {
        "label": "Helpers",
        "url": "https://laravel.com/php/docs/13.x/helpers#dates-and-time"
      }
    ]
  },
  {
    "name": "Symfony Mailer / Monolog / Guzzle",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Libraries underneath Laravel mail/logging/HTTP capabilities.",
    "note": "",
    "sources": [
      {
        "label": "Mail",
        "url": "https://laravel.com/php/docs/13.x/mail"
      },
      {
        "label": "Logging",
        "url": "https://laravel.com/php/docs/13.x/logging"
      },
      {
        "label": "HTTP client",
        "url": "https://laravel.com/php/docs/13.x/http-client"
      }
    ]
  },
  {
    "name": "Intervention Image / GD / Imagick",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Image library and PHP image-processing extensions powering the image API.",
    "note": "",
    "sources": [
      {
        "label": "Images",
        "url": "https://laravel.com/php/docs/13.x/images"
      }
    ]
  },
  {
    "name": "Docker / Vagrant / Nginx",
    "group": "Community & integrations",
    "classification": "",
    "summary": "External container, VM, and web-server tooling used by local/deployment products.",
    "note": "",
    "sources": [
      {
        "label": "Sail",
        "url": "https://laravel.com/php/docs/13.x/sail"
      },
      {
        "label": "Homestead",
        "url": "https://laravel.com/php/docs/13.x/homestead"
      },
      {
        "label": "Valet",
        "url": "https://laravel.com/php/docs/13.x/valet"
      }
    ]
  },
  {
    "name": "FrankenPHP / RoadRunner / Swoole",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Application servers used by Octane; not replacements for Laravel's application code.",
    "note": "",
    "sources": [
      {
        "label": "Octane",
        "url": "https://laravel.com/php/docs/13.x/octane"
      }
    ]
  },
  {
    "name": "OpenAI / Anthropic / Gemini and other AI vendors",
    "group": "Community & integrations",
    "classification": "",
    "summary": "Model providers reached through AI SDK integrations; provider capability support varies.",
    "note": "",
    "sources": [
      {
        "label": "AI SDK",
        "url": "https://laravel.com/php/docs/13.x/ai-sdk"
      }
    ]
  }
];
