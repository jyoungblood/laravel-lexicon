import records from './catalog.generated.js';

export const verifiedAt = '2026-12-07';
const docs = page => `https://laravel.com/php/docs/13.x/${page}`;
const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Short names and editorial context for the concepts featured on the map.
const editorial = {
  'Laravel PHP': { id: 'laravel', availability: 'Built in', kind: 'Framework' },
  'PHP': { id: 'php', availability: 'External', provider: 'PHP', kind: 'Runtime', use: 'Run the application on your computer or server.', necessity: 'Required for Laravel PHP.', related: [['laravel','Runs'],['composer','Works with']] },
  'Composer': { id: 'composer', availability: 'External', provider: 'Composer', kind: 'Tool', use: 'Install and update PHP dependencies.', necessity: 'Needed to manage PHP dependencies.' },
  'app/': { id: 'app-directory', availability: 'Your code', kind: 'Directory' },
  'routes/': { id: 'routes-directory', availability: 'Your code', kind: 'Directory' },
  'resources/': { id: 'resources-directory', availability: 'Your code', kind: 'Directory' },
  'database/': { id: 'database-directory', availability: 'Your code', kind: 'Directory' },
  'storage/': { id: 'storage-directory', availability: 'Built in', kind: 'Directory' },
  'Service': { id: 'services', name: 'Services', availability: 'Your code', kind: 'Application code', summary: 'Classes that organize a job your application needs to do.', use: 'Keep reusable business logic in one place.', necessity: 'Optional pattern. Laravel does not require a service layer.', example: '$checkout->placeOrder($cart);', related: [['controllers','Called by'],['container','Resolved by']] },
  'Service container': { id: 'container', name: 'Container', kind: 'Framework concept', summary: 'Creates objects and supplies the dependencies they need.', use: 'Ask for a service in a constructor or controller method.', necessity: 'Built into Laravel; usually works automatically.', aliases: 'service container dependency injection IoC resolve binding', example: 'public function __construct(Checkout $checkout)', related: [['providers','Configured by'],['services','Resolves'],['facades','Accessed through']] },
  'Service provider': { id: 'providers', name: 'Providers', summary: 'Register and initialize the services your application uses.', use: 'Tell Laravel how to build a service or boot an integration.', necessity: 'Laravel uses providers internally. Add your own when needed.', aliases: 'service provider register boot bootstrap', related: [['container','Configures'],['services','Registers']] },
  'Facade': { id: 'facades', name: 'Facades', summary: 'Static-looking shortcuts to services in the container.', use: 'Call a Laravel service with a short, expressive API.', example: "Storage::disk('s3')->put('hello.txt', 'Hi');", related: [['container','Resolves through'],['storage','Can access'],['cache','Can access']] },
  'Route': { id: 'routes', name: 'Routes', summary: 'Connect a URL and HTTP method to the code that handles it.', use: 'Decide what happens when someone visits a URL.', example: "Route::get('/posts', [PostController::class, 'index']);", related: [['middleware','Checked by'],['controllers','Dispatches to']] },
  'Middleware': { id: 'middleware', summary: 'Checks or changes requests and responses around your code.', use: 'Require login, apply rate limits, or add response headers.', related: [['routes','Wraps'],['authentication','Can check']] },
  'Controller': { id: 'controllers', name: 'Controllers', summary: 'Handle a request and return a response.', use: 'Coordinate the work needed to show or save something.', necessity: 'Optional: a route can use a closure instead.', example: "return view('posts.index', ['posts' => Post::all()]);", related: [['routes','Called by'],['eloquent','Can use'],['blade','Can render'],['services','Can call']] },
  'View / Blade': { id: 'blade', name: 'Blade', kind: 'Template engine', summary: 'Turns templates and application data into HTML.', use: 'Build pages, layouts, and reusable interface components.', aliases: 'view views template templates html frontend', example: '@foreach ($posts as $post)\n    <h2>{{ $post->title }}</h2>\n@endforeach', related: [['controllers','Rendered by'],['livewire','Works with']] },
  'Validation': { id: 'validation', summary: 'Checks that submitted data follows your rules.', use: 'Make sure an email is valid or a field is filled in.', example: "$request->validate(['email' => 'required|email']);", related: [['controllers','Used by'],['authorization','Different from']] },
  'Authorization / gate / policy': { id: 'authorization', name: 'Authorization', summary: 'Decides whether a user is allowed to perform an action.', aliases: 'policy policies gate gates permissions access', related: [['authentication','Uses identity from'],['validation','Different from']] },
  'Database connection': { id: 'database', name: 'Database', summary: 'Stores persistent data; Laravel connects to the database engine you choose.', availability: 'External', provider: 'Database vendor', kind: 'Infrastructure', use: 'Keep users, posts, orders, and other persistent records.', necessity: 'Needed for features that use database persistence.', related: [['eloquent','Accessed through'],['migrations','Structured by']] },
  'SQL / query builder': { id: 'query-builder', name: 'Query builder', aliases: 'sql queries DB fluent database' },
  'Eloquent ORM / model': { id: 'eloquent', name: 'Eloquent', kind: 'Database toolkit', summary: 'Work with database records as PHP objects.', use: 'Read, save, and connect records using models.', necessity: 'Included. You can also use the query builder or SQL directly.', aliases: 'orm object relational mapper models database records', example: "Post::where('published', true)->get();", related: [['models','Works with'],['database','Reads & writes'],['migrations','Works with'],['query-builder','Built on']] },
  'Migration / schema': { id: 'migrations', name: 'Migrations', summary: 'Version-controlled changes to your database structure.', aliases: 'schema tables columns indexes migration', related: [['database','Changes structure of'],['models','Different from']] },
  'Queue / connection / worker': { id: 'queues', name: 'Queues', summary: 'Hand work to a worker so the request can finish sooner.', aliases: 'queue workers background async jobs', use: 'Send email or generate a PDF in the background.', necessity: 'Optional. Background processing needs a configured backend and a running worker.', related: [['jobs','Processes'],['horizon','Managed by, with Redis'],['redis','Optional backend']] },
  'Job': { id: 'jobs', name: 'Jobs', related: [['queues','Can dispatch to']] },
  'Scheduler': { id: 'scheduler', aliases: 'cron schedule scheduled recurring tasks timer', related: [['jobs','Can dispatch'],['artisan','Can run']] },
  'Storage / filesystem disk': { id: 'storage', name: 'Storage', summary: 'Read and write files through one API, locally or in the cloud.', use: 'Upload photos, save documents, or download files.', aliases: 'filesystem disks upload photos files s3 adapter', necessity: 'Included API. Remote storage may need an adapter and credentials.', example: "Storage::disk('s3')->put('photo.jpg', $photo);", related: [['adapter','Connects through'],['disks','Configured as'],['media-library','Extended by']] },
  'Adapter': { id: 'adapter', name: 'Adapters', related: [['storage','Used by'],['driver','Related concept']] },
  'Driver': { id: 'driver', name: 'Drivers', related: [['storage','Used by'],['cache','Used by'],['queues','Used by']] },
  'Cache': { id: 'cache', related: [['redis','Optional backend'],['facades','Accessed through']] },
  'Authentication': { id: 'authentication', aliases: 'login sign in auth identity user', related: [['authorization','Different from'],['fortify','Extended by'],['sanctum','Extended by']] },
  'Laravel Livewire': { id: 'livewire', name: 'Livewire', provider: 'Laravel ecosystem', kind: 'Frontend framework', summary: 'Build interactive interfaces with PHP and Blade.', aliases: 'reactive components php frontend interactive', related: [['blade','Requires'],['alpine-js','Includes'],['flux-ui','Works with'],['inertia','Alternative frontend approach']] },
  'Alpine.js': { provider:'Alpine',kind:'Browser library',necessity:'Included with Livewire. Not required by Laravel itself.' },
  'Flux UI': { provider:'Livewire ecosystem',kind:'UI library' },
  'Volt': { provider:'Livewire ecosystem' },
  'Blaze': { provider:'Livewire ecosystem' },
  'Prompts': { availability:'Included dependency',kind:'Terminal UI library' },
  'Inertia': { id: 'inertia', kind: 'Frontend bridge', summary: 'Connect Laravel routes to React, Vue, or Svelte pages.', use: 'Build a JavaScript frontend without a separate API.', related: [['routes','Uses'],['livewire','Alternative frontend approach'],['react-vue-svelte','Choose one frontend']] },
  'Horizon': { id: 'horizon', summary: 'Monitor and manage jobs running through Redis queues.', use: 'See failed jobs, workload, and worker performance.', necessity: 'Optional. Requires Redis-backed Laravel queues.', related: [['queues','Requires'],['redis','Requires']] },
  'Reverb': { id: 'reverb', summary: 'A WebSocket server for live updates in your application.', use: 'Push chat messages or status changes to connected browsers.', related: [['broadcasting','Works with'],['echo','Browser client']] },
  'Echo': { id: 'echo', related: [['broadcasting','Subscribes to'],['reverb','Works with']] },
  'Sanctum': { id: 'sanctum', aliases: 'login authentication spa api token cookie', related: [['authentication','Extends'],['passport','Compare authentication needs']] },
  'Passport': { id: 'passport', related: [['authentication','Extends'],['sanctum','Simpler option without OAuth2']] },
  'Fortify': { id: 'fortify', aliases: 'login register authentication password reset', related: [['authentication','Extends'],['blade','Can supply UI with']] },
  'Socialite': { id: 'socialite', aliases: 'login google github social oauth sign in' },
  'Herd / Herd Pro': { id: 'herd', name: 'Herd', related: [['sail','Alternative local setup'],['valet','Alternative local setup']] },
  'Sail': { id: 'sail', aliases: 'docker compose local environment containers', related: [['herd','Alternative local setup'],['valet','Alternative local setup']] },
  'Valet': { id: 'valet', related: [['herd','Alternative local setup'],['sail','Alternative local setup']] },
  'Cloud': { id: 'cloud', related: [['forge','Alternative deployment model'],['nightwatch','Works with']] },
  'Forge': { id: 'forge', related: [['cloud','Alternative deployment model'],['envoyer','Related deployment tool']] },
  'Telescope': { id: 'telescope', related: [['pulse','Compare overview metrics'],['nightwatch','Compare hosted monitoring']] },
  'Pulse': { id: 'pulse', related: [['telescope','Compare detailed inspection'],['nightwatch','Compare hosted monitoring']] },
  'Vapor': { id: 'vapor', status: 'No new signups', related: [['cloud','Current deployment option']] },
  'Spatie Media Library': { id: 'media-library', name: 'Media Library', provider: 'Spatie', aliases: 'spatie medialibrary upload photos images files', related: [['models','Requires'],['storage','Uses']] },
  'Spatie Permission': { id: 'permission', provider: 'Spatie', related: [['authorization','Works with']] },
  'Redis / Memcached': { id: 'redis-stores', name: 'Redis / Memcached', availability: 'External' },
  'Image API': { id: 'images', availability: 'Add on', aliases: 'resize crop images photos intervention gd imagick' },
  'Carbon': { availability:'Included dependency',provider:'Carbon',kind:'Library' },
  'Symfony Mailer / Monolog / Guzzle': { availability:'Included dependency',provider:'Community',kind:'Libraries' },
  'PHPUnit / Mockery / Faker / Collision': { availability:'Included tool',provider:'Community',kind:'Development tools' },
};

function classify(row) {
  const { group, classification: c } = row;
  if (c.startsWith('Included')) return 'Included tool';
  if (c.startsWith('Core support')) return 'Built in';
  if (group === 'Products') return 'External';
  if (['Official packages', 'Frontend & tools', 'Starter kits', 'Community & integrations'].includes(group)) return 'Add on';
  return 'Built in';
}

export const catalog = records.map(row => {
  const override = editorial[row.name] || {};
  const isCore = ['Foundation', 'Requests & data', 'Capabilities'].includes(row.group);
  const provider = row.group === 'Community & integrations' ? 'Community' : 'Laravel';
  const item = {
    ...row, id: slug(row.name), aliases: row.name, availability: classify(row), provider,
    kind: isCore ? 'Framework concept' : row.group === 'Products' ? 'Product' : row.group === 'Starter kits' ? 'Starter kit' : 'Package / tool',
    necessity: isCore ? 'Available in Laravel. Use it when your application needs it.' : 'Optional. Add it when you need this capability.',
    status: /legacy|historical/i.test(row.classification) || ['Breeze','Jetstream','Laravel UI'].includes(row.name) ? 'Older approach' : 'Current',
    related: [], ...override, verifiedAt,
  };
  if (['Homestead','Mix'].includes(row.name)) item.status = 'Unmaintained';
  if (row.name.startsWith('Spatie ')) item.provider = 'Spatie';
  if(item.availability==='Included dependency') item.necessity='Installed as a dependency; normally managed for you.';
  if(item.availability==='Included tool') item.necessity='Included in the inspected application skeleton; separate from framework code.';
  if (row.group === 'Starter kits') item.name = `${row.name} starter`;
  if (row.group === 'Starter kits') item.id = `${slug(row.name)}-starter`;
  if (row.name === 'Agent Kit' && row.group === 'Starter kits') item.id = 'agent-kit-starter';
  item.related = item.related.map(([id, label]) => ({ id, label, source: item.sources[0].url }));
  if (row.group === 'Community & integrations' && /^(React \/|Tailwind \/|Vite \/|SQLite \/|Redis \/|S3 \/|Algolia \/|Stripe \/|SMTP \/|Docker \/|FrankenPHP \/|OpenAI \/|Intervention Image)/.test(row.name)) {
    item.availability='External';
    item.kind='Library / infrastructure';
  }
  return item;
});

// Keep these distinct: the original research groups them for compact reading.
catalog.push(
  { id: 'models', name: 'Models', group: 'Requests & data', kind: 'Application code', provider: 'Laravel', availability: 'Your code', status: 'Current', summary: 'Classes representing the records your application works with.', use: 'Define how a Post or User behaves and relates to other records.', necessity: 'Write models when using Eloquent.', aliases: 'model eloquent orm entity record', example: 'class Post extends Model { }', sources: [{ label: 'Eloquent models', url: docs('eloquent') }], related: [{ id:'eloquent',label:'Uses',source:docs('eloquent') },{ id:'migrations',label:'Different from',source:docs('migrations') }], verifiedAt },
  { id: 'redis', name: 'Redis', group: 'Community & integrations', kind: 'Infrastructure', provider: 'Redis', availability: 'External', status: 'Current', summary: 'An external data store that can power Laravel queues and cache.', necessity: 'Optional for Laravel. Required when using Horizon.', aliases: 'queue backend cache key value store', sources: [{ label:'Redis',url:docs('redis') }], related:[{ id:'horizon',label:'Required by',source:docs('horizon') },{ id:'queues',label:'Can back',source:docs('queues') }], verifiedAt },
  { id: 'disks', name: 'Disks', group: 'Capabilities', kind: 'Configuration', provider: 'Laravel', availability: 'Built in', status: 'Current', summary: 'Named storage configurations, each with a driver and a location.', necessity: 'Configure a disk for each storage destination you need.', aliases:'filesystem storage local s3 bucket', sources:[{label:'Filesystem disks',url:docs('filesystem')}], related:[{id:'storage',label:'Configures',source:docs('filesystem')},{id:'driver',label:'Selects',source:docs('filesystem')}], verifiedAt },
  { id:'laravel-rust',name:'Laravel Rust',group:'Other languages',kind:'Framework',provider:'Laravel',availability:'External',status:'Current',summary:'A separate Laravel framework implemented in Rust.',necessity:'An alternative language framework; PHP packages are not interchangeable.',aliases:'rust framework',sources:[{label:'Laravel Rust',url:'https://laravel.com/rust'}],related:[],verifiedAt },
  { id:'laravel-go',name:'Laravel Go',group:'Other languages',kind:'Framework',provider:'Laravel',availability:'External',status:'Current',summary:'A separate Laravel framework implemented in Go.',necessity:'An alternative language framework; PHP packages are not interchangeable.',aliases:'golang framework',sources:[{label:'Laravel Go',url:'https://laravel.com/go'}],related:[],verifiedAt },
);
export const byId = new Map(catalog.map(item => [item.id, item]));
export const groups = [...new Set(catalog.map(item => item.group))];
export const layers = [
  { name:'Interface', hint:'What people see', ids:['blade','livewire','inertia'], basic:['blade'] },
  { name:'Requests', hint:'How traffic gets in', ids:['routes','middleware','controllers'], basic:['routes','middleware','controllers'] },
  { name:'Your logic', hint:'What your app does', ids:['services','validation','authorization'], basic:['services','validation'] },
  { name:'Capabilities', hint:'What Laravel supplies', ids:['eloquent','storage','queues'], basic:['eloquent','storage'] },
  { name:'Foundation', hint:'How it connects', ids:['container','providers','facades'], basic:['container','providers'] },
  { name:'Infrastructure', hint:'Where it runs', ids:['php','database','redis'], basic:['php','database'] },
];
export const toolGroups = [
  { name:'Develop', ids:['artisan','herd','sail','pint'] },
  { name:'Observe', ids:['telescope','horizon','pulse'] },
  { name:'Deploy', ids:['cloud','forge','nightwatch'] },
];
export const requestSteps = [
  { id:'middleware',title:'A request comes in',text:'Someone opens /posts. Global middleware checks the incoming request.' },
  { id:'routes',title:'Find the matching route',text:'The router matches GET /posts to the application’s handler.' },
  { id:'middleware',title:'Check route middleware',text:'Route-specific middleware can check access before the handler runs.' },
  { id:'controllers',title:'Handle the request',text:'The controller coordinates the work needed to show the posts.' },
  { id:'eloquent',title:'Ask for the records',text:'The controller uses an Eloquent model to query the posts.' },
  { id:'database',title:'Read the database',text:'The database returns the matching records to the application.' },
  { id:'blade',title:'Build the page',text:'The controller passes those records to Blade to render HTML.' },
  { id:'middleware',title:'Send the response',text:'The response passes back through middleware and goes to the browser.' },
];
