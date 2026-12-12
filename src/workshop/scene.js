import { Box3, BoxGeometry, BufferGeometry, Color, ConeGeometry, CylinderGeometry, EdgesGeometry, Group, Line, LineBasicMaterial, LineDashedMaterial, LineSegments, Mesh, MeshBasicMaterial, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { nodes, zones, connections } from './layout.js';

const INK='#353b43';
const accents=new Map(zones.map(zone=>[zone.id,zone.color]));

// Object-space stippling stays attached to each face as the camera rotates.
function paperMaterial(){
  const material=new MeshBasicMaterial({color:'#f7f8f9'});
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 paperPosition; varying vec3 paperNormal;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npaperPosition = position; paperNormal = normal;');
    shader.fragmentShader='varying vec3 paperPosition; varying vec3 paperNormal;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec3 n = normalize(paperNormal);
      float side = 1.0 - smoothstep(0.25, 0.7, n.y);
      vec2 uv = abs(n.x) > abs(n.z) ? paperPosition.zy : paperPosition.xy;
      vec2 dotCell = fract(uv * 5.0) - 0.5;
      float radius = length(dotCell);
      float dotInk = 1.0 - smoothstep(0.065, 0.115 + fwidth(radius), radius);
      diffuseColor.rgb *= 1.0 - side * (0.11 + 0.045 * abs(n.x) + dotInk * 0.23);
    `);
  };
  material.customProgramCacheKey=()=> 'workshop-paper-v1';
  return material;
}

export function createWorkshop(){
  const root=new Group(),machines=[],pickables=[],hitTargets=[],guides=new Group(),links=new Group();
  const resources={geometries:new Set(),materials:new Set()};
  root.add(guides,links);
  function ownGeometry(g){resources.geometries.add(g);return g;}
  function ownMaterial(m){resources.materials.add(m);return m;}
  const ink=ownMaterial(new LineBasicMaterial({color:INK}));
  const detailInk=ownMaterial(new LineBasicMaterial({color:'#707883'}));
  const guideInk=ownMaterial(new LineDashedMaterial({color:'#939ba5',dashSize:.13,gapSize:.12}));
  const neutral=ownMaterial(paperMaterial());
  function solid(group,geometry,position,material=neutral,id){
    const mesh=new Mesh(ownGeometry(geometry),material);mesh.position.set(...position);group.add(mesh);
    hitTargets.push(mesh);
    const outline=new LineSegments(ownGeometry(new EdgesGeometry(geometry,24)),ink);mesh.add(outline);
    if(id){mesh.userData.id=id;pickables.push(mesh);}
    return mesh;
  }
  const box=(group,w,h,d,x=0,y=0,z=0,mat,id)=>solid(group,new BoxGeometry(w,h,d),[x,y,z],mat,id);
  const cylinder=(group,r,h,x=0,y=0,z=0,mat,id,top=r)=>solid(group,new CylinderGeometry(top,r,h,40),[x,y,z],mat,id);
  function line(group,points,material=detailInk){
    const mesh=new Line(ownGeometry(new BufferGeometry().setFromPoints(points.map(p=>new Vector3(...p)))),material);
    mesh.computeLineDistances();group.add(mesh);return mesh;
  }
  function ring(group,r,x,y,z,material=ink){
    const points=Array.from({length:49},(_,i)=>[x+Math.cos(i/48*Math.PI*2)*r,y,z+Math.sin(i/48*Math.PI*2)*r]);
    return line(group,points,material);
  }
  function bolts(group,w,d,y){for(const x of [-w/2+.2,w/2-.2])for(const z of [-d/2+.2,d/2-.2])ring(group,.065,x,y,z);}

  for(const zone of zones.filter(zone=>zone.w)){
    const platform=new Group();platform.position.set(zone.x,.24,zone.z);root.add(platform);
    box(platform,zone.w,.22,zone.d,0,0,0);bolts(platform,zone.w,zone.d,.115);
  }
  for(const node of nodes){
    const group=new Group(),material=ownMaterial(paperMaterial());root.add(group);
    const {w,d,h,shape,id}=node;
    const b=(ww,hh,dd,x=0,y=hh/2,z=0)=>box(group,ww,hh,dd,x,y,z,material,id);
    const c=(r,hh,x=0,y=hh/2,z=0,top=r)=>cylinder(group,r,hh,x,y,z,material,id,top);
    const l=points=>line(group,points);
    switch(shape){
      case 'base': case 'plate':
        b(w,h,d);bolts(group,w,d,h+.008);break;
      case 'card':
        b(w,h,d);for(let i=0;i<3;i++)l([[-w*.32,h+.008,-d*.25+i*d*.23],[w*(i===2?.08:.32),h+.008,-d*.25+i*d*.23]]);break;
      case 'folder':
        b(w,h,d);b(w*.4,.12,d*.2,-w*.24,h+.06,-d*.45);break;
      case 'plates':
        for(let i=0;i<3;i++){b(w,h/5,d,0,i*h/2+h/10,0);bolts(group,w,d,i*h/2+h/5+.005);}break;
      case 'books':
        for(let i=0;i<3;i++){b(w*.28,h*(.8+i*.1),d,-w*.33+i*w*.33);l([[-w*.45+i*w*.33,.17,d/2+.008],[-w*.22+i*w*.33,.17,d/2+.008]]);}break;
      case 'rack':
        b(w,h,d);for(let i=0;i<3;i++)l([[-w*.32,h*.28+i*h*.2,d/2+.008],[w*.32,h*.28+i*h*.2,d/2+.008]]);break;
      case 'machine':
        b(w,h*.75,d);b(w*.8,h*.25,d*.8,0,h*.875,0);
        b(w*.56,h*.3,.045,-w*.1,h*.42,d/2+.03);
        for(let i=0;i<3;i++)l([[w*.24,h*.25+i*.12,d/2+.01],[w*.4,h*.25+i*.12,d/2+.01]]);
        bolts(group,w*.8,d*.8,h+.005);break;
      case 'switch':
        b(w,h,d);for(let i=0;i<3;i++)b(w*.17,.12,d*.6,-w*.28+i*w*.28,h+.06);
        for(let i=0;i<3;i++)l([[-w*.3+i*w*.3,h*.3,d/2+.01],[-w*.3+i*w*.3,h*.65,d/2+.01]]);break;
      case 'gate':
        b(w,.18,d);b(.23,h,.3,-w/2+.12,h/2);b(.23,h,.3,w/2-.12,h/2);b(w,.22,.4,0,h);
        for(let i=0;i<4;i++)l([[-w*.3+i*w*.2,.25,0],[-w*.3+i*w*.2,h-.1,0]]);break;
      case 'shield':
        c(w*.5,h,0,h/2,0,w*.34);
        l([[-.25,h+.01,0],[-.06,h+.01,.2],[.33,h+.01,-.25]]);break;
      case 'press':
        b(w,h*.25,d);for(const x of [-w*.38,w*.38])c(.06,h,x,h*.6,0);
        b(w*.85,h*.25,d*.85,0,h);break;
      case 'database':
        c(w*.5,h);for(const yy of [h*.25,h*.5,h*.75])ring(group,w*.502,0,yy,0);break;
      case 'screen':
        b(w,.14,d);b(.18,h*.5,.18,0,h*.3,-d*.2);
        b(w,h*.7,.18,0,h*.7,-d*.25);
        b(w*.84,h*.5,.025,0,h*.7,-d*.25+.105);
        for(let i=0;i<3;i++)l([[-w*.3,h*.57+i*h*.12,-d*.25+.125],[w*(i===2?.05:.3),h*.57+i*h*.12,-d*.25+.125]]);break;
      case 'tray':
        b(w,.15,d);b(w,.24,.1,0,.2,-d/2);for(const x of [-w/2,w/2])b(.1,.24,d,x,.2);
        b(w*.7,.06,d*.7,0,.21);break;
      case 'conveyor':{
        b(w,h*.55,d);for(let x=-w/2+.15;x<w/2;x+=.32){const roller=c(.095,d*.82,x,h*.8);roller.rotation.x=Math.PI/2;}
        for(const z of [-d/2,d/2])b(w,.1,.08,0,h,z);break;
      }
      case 'parcels':
        for(let i=0;i<3;i++){const x=-w*.34+i*w*.34;b(w*.25,h,d,x);l([[x,h+.01,-d/2],[x,h+.01,d/2],[x,.1,d/2+.01]]);}break;
      case 'clock':
        c(w/2,h);ring(group,w*.44,0,h+.01,0);
        for(let i=0;i<12;i++){const a=i*Math.PI/6;l([[Math.cos(a)*w*.36,h+.02,Math.sin(a)*w*.36],[Math.cos(a)*w*.42,h+.02,Math.sin(a)*w*.42]]);}
        l([[-w*.21,h+.025,-w*.19],[0,h+.025,0],[w*.25,h+.025,-w*.1]]);break;
      case 'antenna':{
        b(w,.25,d);c(.07,h,0,h/2);
        const antenna=solid(group,new SphereGeometry(.12,12,8),[0,h,0],material,id);
        for(const radius of [.35,.65]){const arc=solid(group,new TorusGeometry(radius,.025,6,40,Math.PI*1.45),[0,h-.1,0],material,id);arc.rotation.z=-Math.PI*.22;}
        antenna.userData.id=id;break;
      }
      case 'cabinet':
        b(w,h,d);for(let i=0;i<3;i++){b(w*.84,h*.23,.04,0,h*(.19+i*.29),d/2+.03);b(w*.2,.045,.06,0,h*(.19+i*.29),d/2+.07);}break;
      case 'plug':
        b(w*.7,h,d);for(const x of [-w*.17,w*.17])b(.12,h*.3,d*.35,x,h*.35,-d*.65);break;
      case 'mail':
        b(w,h,d);l([[-w/2,h,d/2+.01],[0,h*.45,d/2+.01],[w/2,h,d/2+.01]]);break;
      case 'bell':
        c(w*.42,h*.7,0,h*.35,0,w*.14);c(w*.48,.12,0,.06);c(.1,.14,0,h*.77);break;
      case 'lens':{
        c(w*.4,h);ring(group,w*.3,0,h+.01,0);const handle=b(w*.45,.14,.17,w*.39,h*.8,w*.36);handle.rotation.y=-Math.PI/4;break;
      }
      default: b(w,h,d);
    }
    const localBounds=new Box3().setFromObject(group);
    const machine={...node,group,material,localBounds,state:'normal',anchor:new Vector3(),color:accents.get(node.zone)};
    machines.push(machine);
  }
  const machineById=new Map(machines.map(m=>[m.id,m]));
  let exploded=true;
  function clearLines(group){for(const child of [...group.children]){group.remove(child);resources.geometries.delete(child.geometry);child.geometry.dispose();}}
  function positionMachines(){
    for(const machine of machines){
      machine.group.position.set(machine.x,machine.y+(exploded?machine.lift:0),machine.z);
      machine.anchor.set(machine.x,machine.group.position.y+machine.localBounds.max.y+.12,machine.z);
    }
    root.updateMatrixWorld(true);
    clearLines(guides);
    if(exploded)for(const machine of machines.filter(m=>m.support||m.id==='container')){
      const support=machineById.get(machine.support||'php');
      // Only vertical guides imply a stack; off-axis dependencies use selection links.
      if(machine.x!==support.x||machine.z!==support.z)continue;
      const from=support.group.position.y+support.localBounds.max.y;
      const to=machine.group.position.y+machine.localBounds.min.y;
      if(to<=from+.03)continue;
      for(const dx of [-machine.w*.44,machine.w*.44])for(const dz of [-machine.d*.44,machine.d*.44])
        line(guides,[[machine.x+dx,from,machine.z+dz],[machine.x+dx,to,machine.z+dz]],guideInk);
    }
  }
  positionMachines();
  // An etched, uncolored route along the front links intake to the application workbench.
  const track=new Group();root.add(track);
  for(const z of [6.65,7.05])line(track,[[-11,.375,z],[3.2,.375,z]],detailInk);
  for(let x=-11;x<3.2;x+=.35)line(track,[[x,.375,6.65],[x,.375,7.05]],detailInk);
  for(const x of [-12.65,12.65])for(const z of [-9.1,9.1])ring(root,.08,x,-1.1,z);
  for(let x=-12.2;x<12.3;x+=.4)line(root,[[x,-1.1,9.1],[x,-1.1,x%2<.3?8.75:8.9]],detailInk);

  const bounds=new Box3().setFromObject(root),center=bounds.getCenter(new Vector3());
  root.position.sub(center);bounds.translate(center.clone().negate());
  const connectionInk=ownMaterial(new LineDashedMaterial({color:'#738d64',dashSize:.18,gapSize:.12,depthTest:false,transparent:true,opacity:.9}));
  const requestInk=ownMaterial(new LineBasicMaterial({color:'#c5533b',depthTest:false}));
  const arrowInk=ownMaterial(new MeshBasicMaterial({color:'#c5533b',depthTest:false}));
  let connectionTerm='',routeIds=[];
  function drawConnections(){
    clearLines(links);
    function connect(a,b,mat){
      const from=machineById.get(a)?.anchor,to=machineById.get(b)?.anchor;if(!from||!to)return;
      const y=Math.max(from.y,to.y)+.22;
      const l=line(links,[from.toArray(),[from.x,y,from.z],[to.x,y,to.z],to.toArray()],mat);l.renderOrder=4;
      if(mat===requestInk){
        const direction=new Vector3(to.x-from.x,0,to.z-from.z);
        if(direction.length()>.25){
          const arrow=new Mesh(ownGeometry(new ConeGeometry(.11,.32,8)),arrowInk);
          arrow.position.copy(from).lerp(to,.65);arrow.position.y=y;
          arrow.quaternion.setFromUnitVectors(new Vector3(0,1,0),direction.normalize());arrow.renderOrder=5;links.add(arrow);
        }
      }
    }
    if(routeIds.length>1){for(let i=1;i<routeIds.length;i++)connect(routeIds[i-1],routeIds[i],requestInk);}
    else for(const [a,b] of connections)if(a===connectionTerm||b===connectionTerm)connect(a,b,connectionInk);
  }
  function setState(machine,state){
    if(machine.state===state)return;machine.state=state;
    const accent=new Color(machine.color);
    const color=state==='selected'?accent:state==='related'?new Color('#ffffff').lerp(accent,.48):state==='hover'?new Color('#ffffff').lerp(accent,.68):new Color('#f7f8f9');
    machine.material.color.copy(color);
  }
  return {
    root,machines,machineById,pickables,hitTargets,bounds,center,
    setState,
    setExploded(value){exploded=value;positionMachines();drawConnections();},
    setConnections(term,ids=[]){connectionTerm=term;routeIds=ids;connectionInk.color.set(machineById.get(term)?.color||'#738d64');drawConnections();},
    anchor(machine){return machine.anchor.clone().sub(center);},
    dispose(){for(const geometry of resources.geometries)geometry.dispose();for(const material of resources.materials)material.dispose();},
  };
}
