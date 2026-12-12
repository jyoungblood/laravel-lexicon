import { NoToneMapping, Raycaster, Scene, SRGBColorSpace, Vector2, Vector3, WebGLRenderer } from 'three';
import { createCameraController, createMapCamera } from '../camera.js';
import { createWorkshop } from './scene.js';
import { relatedNodes } from './layout.js';
import { placeLabels, labelInsets } from './labels.js';
import { illustrationFootprint } from './projection.js';

export function createMap({viewport,host,byId,onSelect,onUnavailable}){
  if(typeof globalThis.WebGL2RenderingContext==='undefined')return null;
  let renderer;
  try{renderer=new WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}
  catch(error){console.warn('Workshop renderer unavailable:',error);return null;}
  renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=NoToneMapping;
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2));renderer.setClearColor('#ffffff');
  const canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');host.append(canvas);
  const scene=new Scene(),workshop=createWorkshop();scene.add(workshop.root);
  const camera=createMapCamera();
  const overlay=document.createElement('div');overlay.className='workshop-callouts';host.append(overlay);
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
  svg.classList.add('workshop-leaders');svg.setAttribute('aria-hidden','true');overlay.append(svg);
  const labelElements=new Map();
  for(const machine of workshop.machines){
    const button=document.createElement('button');button.type='button';button.dataset.select=machine.id;
    button.className='workshop-label';button.id=`map-label-${machine.id}`;
    button.textContent=machine.label||byId.get(machine.id).name;
    button.setAttribute('aria-label',`${byId.get(machine.id).name}: show details`);
    const line=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');
    dot.setAttribute('r','2');svg.append(line,dot);overlay.append(button);
    labelElements.set(machine.id,{button,line,dot,width:0});
  }
  let frame=0,disposed=false,visible=false,width=0,height=0,hovered=null,focused=null;
  let selection={term:'',related:new Set(),active:null},labelsVisible=true;
  let activeRoute=[];
  const projected=new Vector3();
  function layoutLabels(){
    const items=[];
    workshop.root.updateMatrixWorld(true);camera.updateMatrixWorld();
    for(const machine of workshop.machines){
      const label=labelElements.get(machine.id);
      const emphasized=machine.id===selection.term||machine.id===selection.active||machine.id===focused||machine.id===hovered;
      if(!labelsVisible&&!emphasized){label.button.hidden=true;label.line.style.display='none';label.dot.style.display='none';continue;}
      projected.copy(workshop.anchor(machine));
      if(machine.shape==='base'){projected.x=machine.id==='php'?10:-9;projected.z=machine.d/2-workshop.center.z;}
      projected.project(camera);
      if(projected.z>1||projected.z< -1){label.button.hidden=true;continue;}
      label.button.hidden=false;
      if(!label.width)label.width=(label.button.offsetWidth||Math.max(40,label.button.textContent.length*6.8+12))+6;
      items.push({id:machine.id,x:(projected.x+1)*width/2,y:(1-projected.y)*height/2,w:label.width,h:24,priority:machine.id===selection.term||machine.id===selection.active?-2:machine.priority});
    }
    const hull=illustrationFootprint(workshop.hitTargets,camera,width,height);
    const placed=placeLabels(items,width,height,hull),visibleIds=new Set(placed.map(item=>item.id));
    for(const [id,label] of labelElements){
      label.button.hidden=!visibleIds.has(id);label.line.style.display=visibleIds.has(id)?'':'none';label.dot.style.display=visibleIds.has(id)?'':'none';
    }
    for(const item of placed){
      const {button,line,dot}=labelElements.get(item.id),machine=workshop.machineById.get(item.id);
      button.style.transform=`translate(${Math.round(item.x)}px,${Math.round(item.y)}px)`;
      button.dataset.state=machine.state;button.setAttribute('aria-pressed',selection.term===item.id);
      button.style.setProperty('--machine-color',machine.color);
      const side=item.anchorX<item.x?'left':item.anchorX>item.x+item.w?'right':null;
      const endX=side==='left'?item.x:side==='right'?item.x+item.w:item.x+item.w/2;
      const endY=side?item.y+item.h/2:item.y+(item.anchorY>item.y+item.h/2?item.h:0);
      const elbowX=side?endX+(side==='left'?-10:10):endX;
      const elbowY=side?endY:endY+(item.anchorY>endY?10:-10);
      line.setAttribute('d',`M${item.anchorX},${item.anchorY}L${elbowX},${elbowY}L${endX},${endY}`);
      const color=machine.state==='normal'?'#8e959e':machine.state==='selected'?'#323b43':machine.color;
      line.style.stroke=color;dot.style.fill=color;dot.setAttribute('cx',item.anchorX);dot.setAttribute('cy',item.anchorY);
    }
  }
  function requestRender(){
    if(disposed||!visible||frame)return;
    frame=requestAnimationFrame(()=>{frame=0;if(disposed||!visible)return;renderer.render(scene,camera);layoutLabels();});
  }
  const navigation=createCameraController({camera,canvas,viewport,bounds:workshop.bounds,onChange:requestRender,fitPadding:labelInsets});
  function resize(){
    const rect=viewport.getBoundingClientRect();visible=rect.width>0&&rect.height>0;
    if(!visible)return;
    if(width!==rect.width||height!==rect.height){width=rect.width;height=rect.height;renderer.setSize(width,height);navigation.refresh(width,height);}
    requestRender();
  }
  function applySelection(){
    const related=relatedNodes(selection.term,selection.related);
    for(const machine of workshop.machines){
      const state=machine.id===selection.term||machine.id===selection.active?'selected':machine.id===hovered||machine.id===focused?'hover':related.has(machine.id)?'related':'normal';
      workshop.setState(machine,state);
    }
    requestRender();
  }
  const raycaster=new Raycaster(),pointer=new Vector2();
  function pick(event){
    const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return null;
    pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);
    camera.updateMatrixWorld();workshop.root.updateMatrixWorld(true);raycaster.setFromCamera(pointer,camera);
    return raycaster.intersectObjects(workshop.hitTargets,false)[0]?.object.userData.id||null;
  }
  const pointers=new Map();let moved=false,cancelled=false;
  function down(event){
    if(event.button>0)return;viewport.focus({preventScroll:true});
    if(!pointers.size){moved=false;cancelled=false;}pointers.set(event.pointerId,[event.clientX,event.clientY]);
    if(pointers.size>1)moved=true;
  }
  function move(event){
    const start=pointers.get(event.pointerId);
    if(start){if(Math.hypot(event.clientX-start[0],event.clientY-start[1])>5)moved=true;if(moved){viewport.classList.add('is-dragging');hovered=null;applySelection();}}
    else if(!pointers.size){const id=pick(event);if(id!==hovered){hovered=id;applySelection();}}
  }
  function up(event){pointers.delete(event.pointerId);if(!pointers.size)viewport.classList.remove('is-dragging');}
  function cancel(event){cancelled=true;up(event);}
  function select(event){if(!moved&&!cancelled){const id=pick(event);if(id)onSelect(id);}}
  function leave(){hovered=null;applySelection();}
  function contextLost(event){event.preventDefault();onUnavailable();}
  const canvasEvents=[['pointerdown',down,true],['pointermove',move],['pointerup',up],['lostpointercapture',up],['pointercancel',cancel],['pointerleave',leave],['click',select],['webglcontextlost',contextLost]];
  for(const [name,fn,capture=false] of canvasEvents)canvas.addEventListener(name,fn,capture);
  function over(event){hovered=event.target.closest('[data-select]')?.dataset.select||null;applySelection();}
  function out(event){if(!overlay.contains(event.relatedTarget)){hovered=null;applySelection();}}
  function focus(event){focused=event.target.closest('[data-select]')?.dataset.select||null;applySelection();}
  function blur(event){focused=event.relatedTarget?.closest?.('[data-select]')?.dataset.select||null;applySelection();}
  const overlayEvents=[['pointerover',over],['pointerout',out],['focusin',focus],['focusout',blur]];
  for(const [name,fn] of overlayEvents)overlay.addEventListener(name,fn);
  const observer=new ResizeObserver(resize);observer.observe(viewport);
  document.fonts?.ready.then(()=>{if(disposed)return;for(const label of labelElements.values())label.width=0;requestRender();});
  resize();
  return {
    update(next){selection=next;activeRoute=next.route||[];workshop.setConnections(next.term,activeRoute);applySelection();resize();},
    setExploded(value){workshop.setExploded(value);requestRender();},
    setLabels(value){labelsVisible=value;requestRender();},
    dispose(){disposed=true;cancelAnimationFrame(frame);observer.disconnect();navigation.dispose();workshop.dispose();renderer.dispose();canvas.remove();overlay.remove();
      for(const [name,fn,capture=false] of canvasEvents)canvas.removeEventListener(name,fn,capture);
      for(const [name,fn] of overlayEvents)overlay.removeEventListener(name,fn);
    },
  };
}
