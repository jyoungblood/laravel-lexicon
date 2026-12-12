// This exploration owns its layout and relationships. The frozen Cube does not import it.
export const zones = [
  { id:'requests', name:'Requests', color:'#2c87d8', x:-8, z:4, w:7, d:6 },
  { id:'logic', name:'Application code', color:'#f53003', x:0, z:4, w:7, d:6 },
  { id:'data', name:'Data', color:'#00aa70', x:8, z:4, w:7, d:6 },
  { id:'interface', name:'Views & responses', color:'#f0acb9', x:-8, z:-3.7, w:7, d:6.6 },
  { id:'background', name:'Background work', color:'#f59201', x:0, z:-3.7, w:7, d:6.6 },
  { id:'storage', name:'Files & integrations', color:'#00abc6', x:8, z:-3.7, w:7, d:6.6 },
  { id:'foundation', name:'Foundation', color:'#5677e5' },
  { id:'tools', name:'Tools', color:'#ff6877' },
];

// y is the bottom of a machine. Lift separates a dependent piece from its support.
const node=(id,zone,shape,x,z,w,d,h,extra={})=>({id,zone,shape,x,z,w,d,h,y:.65,lift:0,priority:2,...extra});
export const nodes = [
  node('php','foundation','base',0,0,26,19,.24,{y:-1.35,priority:0,label:'PHP'}),
  node('container','foundation','base',0,0,24.8,17.8,.26,{y:-.65,lift:.45,priority:0,label:'Service container'}),
  node('providers','foundation','rack',-8,8,3.7,1,.65,{y:-.22,priority:1}),
  node('dependency-injection','foundation','plug',-8,8,1.7,.8,.3,{y:.6,lift:.5,support:'providers',label:'Dependency injection',priority:3}),
  node('facades','foundation','rack',-2.5,8,3.4,1,.55,{y:-.22,priority:1}),
  node('configuration-env','foundation','rack',3,8,3.2,1,.55,{y:-.22,label:'Config / .env'}),
  node('composer','foundation','rack',8.4,8,3.2,1,.55,{y:-.22}),

  node('public-index-php','requests','card',-10,5.6,1.9,1.5,.55,{label:'index.php',priority:0}),
  node('bootstrap-app-php','requests','card',-10,2.8,1.9,1.5,.55,{label:'bootstrap/app.php',priority:3}),
  node('routes','requests','switch',-7.4,5,2.2,1.8,.9,{priority:0}),
  node('route-model-binding','requests','card',-7.4,5,1.6,1.2,.2,{y:1.8,lift:.65,support:'routes',label:'Model binding',priority:3}),
  node('middleware','requests','gate',-5.5,3.5,1.7,1.6,1.6,{priority:0}),
  node('csrf-protection','requests','plate',-5.5,3.5,1.4,1.2,.15,{y:2.55,lift:.5,support:'middleware',label:'CSRF',priority:3}),
  node('authentication','requests','shield',-8.6,1.5,1.7,1.2,.55,{label:'Auth',priority:1}),
  node('sanctum','requests','card',-6.2,1.5,1.5,1.1,.5,{y:1.55,lift:.5,support:'authentication'}),

  node('controllers','logic','machine',-1.3,5,2.5,2.2,1.4,{priority:0}),
  node('services','logic','machine',-1.3,2.2,2.5,1.8,1.1,{priority:0}),
  node('validation','logic','press',1.8,5.5,1.7,1.5,.7,{priority:1}),
  node('form-request','logic','card',1.8,5.5,1.5,1.2,.2,{y:1.65,lift:.75,support:'validation',label:'Form requests',priority:3}),
  node('authorization','logic','shield',1.8,2.5,1.7,1.5,.7,{priority:1}),
  node('app-directory','logic','folder',-1.3,5,2.1,1.6,.15,{y:2.35,lift:.8,support:'controllers',label:'app/',priority:3}),

  node('database','data','database',6.9,4.6,2.4,2.4,1.3,{priority:0}),
  node('eloquent','data','plate',6.9,4.6,2.8,2.8,.28,{y:2.15,lift:.7,support:'database',priority:0}),
  node('models','data','books',6.9,4.6,2,1.7,.65,{y:2.7,lift:1.3,support:'eloquent',priority:0}),
  node('migrations','data','plates',10,5.5,1.7,1.7,.65,{priority:1}),
  node('query-builder','data','switch',10,2.9,1.8,1.5,.6,{priority:3}),
  node('redis','data','database',5.7,1.4,1.6,1.6,.8,{priority:1}),
  node('cache','data','plate',5.7,1.4,1.8,1.8,.25,{y:1.7,lift:.5,support:'redis',priority:1}),
  node('seeder','data','card',8.4,1.3,1.5,1.2,.4,{label:'Seeders',priority:3}),

  node('blade','interface','screen',-9.5,-3.6,2.3,1.9,1.45,{priority:0}),
  node('blade-component-layout','interface','card',-10,-6,1.8,1.2,.4,{label:'Components',priority:3}),
  node('livewire','interface','screen',-6,-3.6,2,1.7,1.15,{priority:1}),
  node('inertia','interface','screen',-6,-6,2,1.6,.95,{priority:1}),
  node('resources-directory','interface','folder',-10,-.9,2.1,1.3,.3,{label:'resources/',priority:3}),
  node('response','interface','tray',-6,-.9,1.8,1.3,.4,{label:'Response',priority:0}),
  node('api-resource-serialization','interface','card',-8.4,-.9,1.3,1.2,.35,{label:'API resources',priority:3}),

  node('queues','background','conveyor',-.3,-3.3,5.1,1.7,.45,{priority:0}),
  node('jobs','background','parcels',-.3,-3.3,3.8,1.1,.65,{y:1.35,lift:.65,support:'queues',priority:0}),
  node('horizon','background','screen',-.3,-3.3,2,1.3,.8,{y:2.6,lift:1.2,support:'jobs',priority:1}),
  node('scheduler','background','clock',-2,-.9,1.5,1.5,.45,{priority:0}),
  node('event-listener','background','switch',1.3,-.9,2.1,1.3,.55,{label:'Events / listeners',priority:1}),
  node('reverb','background','antenna',1.6,-6,1.5,1.5,2,{priority:1}),
  node('broadcasting','background','plate',-1.7,-6,1.8,1.4,.3,{priority:3}),

  node('storage','storage','cabinet',6.4,-3.5,2.5,2.3,1.6,{priority:0}),
  node('disks','storage','plate',6.4,-3.5,2.2,2,.22,{y:2.5,lift:.65,support:'storage',priority:1}),
  node('adapter','storage','plug',6.4,-3.5,1.2,1.1,.45,{y:3,lift:1.25,support:'disks',label:'Adapters',priority:2}),
  node('media-library','storage','books',10,-5.8,1.9,1.4,.7,{priority:2}),
  node('mail-mailable-transport','storage','mail',10,-3.4,1.8,1.4,.75,{label:'Mail',priority:1}),
  node('notification-channel','storage','bell',10,-.9,1.5,1.5,.9,{label:'Notifications',priority:2}),
  node('http-client','storage','plug',6.1,-.9,1.9,1.2,.6,{priority:2}),
  node('scout','storage','lens',6.1,-6,1.6,1.6,.6,{priority:2}),

  ...['artisan','herd','sail','pest','pint','telescope','pulse','nightwatch','forge','cloud'].map((id,i)=>
    node(id,'tools',i===0?'screen':'rack',-11.1+i*2.46,-8,1.8,1,.65,{y:.55,priority:3})),
];

export const nodeById=new Map(nodes.map(n=>[n.id,n]));
export const layers=zones.map(zone=>({name:zone.name,ids:nodes.filter(n=>n.zone===zone.id).map(n=>n.id)}));
// These are conceptual connections, not a claim that every feature runs for every request.
export const connections=[
  ['public-index-php','bootstrap-app-php'],['bootstrap-app-php','container'],['container','providers'],
  ['providers','services'],['facades','container'],['composer','providers'],
  ['public-index-php','routes'],['routes','middleware'],['middleware','controllers'],
  ['routes','route-model-binding'],['middleware','csrf-protection'],['container','dependency-injection'],
  ['authentication','sanctum'],['controllers','services'],['controllers','validation'],
  ['controllers','authorization'],['controllers','eloquent'],['eloquent','models'],['eloquent','database'],
  ['migrations','database'],['query-builder','database'],['seeder','database'],['redis','cache'],
  ['controllers','blade'],['blade','response'],['blade','blade-component-layout'],['livewire','blade'],
  ['inertia','response'],['resources-directory','blade'],['api-resource-serialization','response'],
  ['services','queues'],['queues','jobs'],['horizon','queues'],['horizon','redis'],['scheduler','jobs'],
  ['event-listener','jobs'],['broadcasting','reverb'],['event-listener','broadcasting'],
  ['storage','disks'],['disks','adapter'],['media-library','storage'],['services','storage'],
  ['jobs','mail-mailable-transport'],['notification-channel','mail-mailable-transport'],
  ['scout','models'],['telescope','controllers'],['pulse','queues'],['pest','controllers'],
  ['artisan','migrations'],['artisan','scheduler'],['herd','php'],['sail','php'],
  ['forge','php'],['cloud','php'],['nightwatch','controllers'],['configuration-env','disks'],
];

export function relatedNodes(id,editorial=new Set()){
  const related=new Set(editorial);
  for(const [from,to] of connections){if(from===id)related.add(to);if(to===id)related.add(from);}
  related.delete(id);return related;
}

export const placementNotes={
  php:'The base is the PHP runtime. Tools around the back support development and deployment; they are optional.',
  container:'The shared foundation supplies dependencies to the application. The platforms above group responsibilities, not execution order.',
  models:'Model classes use Eloquent, which talks to a database. The separated pieces show that relationship.',
  eloquent:'Models → Eloquent → database. This is one common data path, not a requirement for every Laravel request.',
  migrations:'Migrations change database structure. They run during development or deployment, not on each web request.',
  horizon:'An optional monitor and worker manager for Redis-backed queues. It does not sit in the web request path.',
  jobs:'Queued jobs run separately from web requests. Jobs can also run synchronously.',
  livewire:'An optional approach to interactive interfaces built with PHP and Blade. Inertia is a different approach.',
  inertia:'An alternative frontend approach using React, Vue, or Svelte. You do not need Livewire as well.',
  storage:'Storage uses named disks and adapters to reach local files or external storage. The stack shows configuration and access, not execution order.',
  adapter:'Adapters connect an API to an implementation. Here, they illustrate the filesystem adapters used by storage disks.',
  cache:'Redis is one possible cache backend. Laravel supports others, including database and file stores.',
  sanctum:'Optional authentication for SPAs and API tokens. Laravel’s session authentication works without it.',
};

export const codeLocations={
  'public-index-php':'public/index.php', 'bootstrap-app-php':'bootstrap/app.php',
  routes:'routes/web.php · routes/api.php', middleware:'app/Http/Middleware',
  controllers:'app/Http/Controllers', 'form-request':'app/Http/Requests',
  services:'app/Services (a convention)', authorization:'app/Policies',
  models:'app/Models', migrations:'database/migrations', seeder:'database/seeders',
  blade:'resources/views', 'blade-component-layout':'resources/views/components',
  jobs:'app/Jobs', 'event-listener':'app/Events · app/Listeners',
  'mail-mailable-transport':'app/Mail', 'notification-channel':'app/Notifications',
  'api-resource-serialization':'app/Http/Resources', providers:'app/Providers · bootstrap/providers.php',
  'configuration-env':'config/ · .env', disks:'config/filesystems.php', queues:'config/queue.php',
  composer:'composer.json · vendor/', pest:'tests/',
};
