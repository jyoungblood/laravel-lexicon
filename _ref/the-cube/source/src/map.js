import { CanvasTexture, Mesh, MeshBasicMaterial, NoToneMapping, PCFShadowMap, PlaneGeometry, Raycaster, Scene, SRGBColorSpace, Vector2, WebGLRenderer } from 'three';
import { blockColors, createStack, disposeStack, palettes, setBlockState, SIDE } from './scene.js';
import { addLighting } from './lighting.js';
import { createCameraController, createMapCamera } from './camera.js';

// Text is a texture on a real plane: the camera projects it and the depth buffer occludes it.
function createFaceLabel(text,width,height,fontSize,ink,weight,anisotropy){
  const canvas=document.createElement('canvas'),density=180;
  canvas.width=Math.ceil(width*density);canvas.height=Math.ceil(height*density);
  const context=canvas.getContext('2d');
  const texture=new CanvasTexture(canvas);texture.colorSpace=SRGBColorSpace;texture.anisotropy=anisotropy;
  const material=new MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,toneMapped:false});
  const mesh=new Mesh(new PlaneGeometry(width,height),material);
  let currentInk=ink,currentWeight=weight;
  function redraw(color=currentInk,fontWeight=currentWeight){
    currentInk=color;currentWeight=fontWeight;
    context.clearRect(0,0,canvas.width,canvas.height);
    let size=fontSize*density;
    context.font=`${fontWeight} ${size}px "Instrument Sans", sans-serif`;
    size*=Math.min(1,(canvas.width-8)/Math.max(1,context.measureText(text).width));
    context.font=`${fontWeight} ${size}px "Instrument Sans", sans-serif`;
    context.fillStyle=color;context.textAlign='center';context.textBaseline='middle';
    context.fillText(text,canvas.width/2,canvas.height/2);
    texture.needsUpdate=true;
  }
  redraw();return {mesh,redraw};
}

export function createMap({viewport,host,layers,byId,onSelect,onUnavailable}){
  // Keep the semantic list available on devices without WebGL2.
  if(typeof globalThis.WebGL2RenderingContext==='undefined')return null;
  let renderer;
  try{renderer=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});}
  catch(error){console.warn('3D map unavailable:',error);return null;}
  renderer.outputColorSpace=SRGBColorSpace;renderer.toneMapping=NoToneMapping;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=PCFShadowMap;
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,2));
  renderer.setClearColor(0x000000,0);
  const canvas=renderer.domElement;canvas.setAttribute('aria-hidden','true');host.append(canvas);
  const scene=new Scene(),stack=createStack(layers),camera=createMapCamera();scene.add(stack.group);
  const lighting=addLighting(scene);
  const labels=[],anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
  for(const block of stack.blocks){
    const colors=blockColors(block.tone);
    for(const sign of [1,-1]){
      const label=createFaceLabel(byId.get(block.id).name,block.width-.28,block.thickness*.72,.20,colors.ink,500,anisotropy);
      label.mesh.position.z=sign*(SIDE/2+.006);label.mesh.rotation.y=sign===1?0:Math.PI;
      block.mesh.add(label.mesh);block.labels.push(label);labels.push(label);
    }
  }
  for(const tier of stack.tiers){
    for(const sign of [1,-1]){
      const label=createFaceLabel(tier.name,SIDE-.5,tier.thickness*.72,.22,palettes[tier.tone].group,400,anisotropy);
      label.mesh.position.set(sign*(SIDE/2+.008),tier.y,0);label.mesh.rotation.y=sign*Math.PI/2;
      label.role='group';
      (sign===1?tier.blocks.at(-1):tier.blocks[0]).labels.push(label);
      stack.group.add(label.mesh);labels.push(label);
    }
  }
  let frame=0,disposed=false,visible=false,size={width:0,height:0},selection={term:'',related:new Set(),active:null},hovered=null;
  function requestRender(){
    if(disposed||!visible||frame)return;
    frame=requestAnimationFrame(()=>{frame=0;if(!disposed&&visible)renderer.render(scene,camera);});
  }
  const navigation=createCameraController({camera,canvas,viewport,bounds:stack.bounds,onChange:requestRender});
  function resize(){
    const rect=viewport.getBoundingClientRect();visible=rect.width>0&&rect.height>0;
    if(!visible)return;
    if(rect.width!==size.width||rect.height!==size.height){
      size={width:rect.width,height:rect.height};renderer.setSize(rect.width,rect.height);
      navigation.refresh(rect.width,rect.height);
    }
    requestRender();
  }
  function applySelection(){
    for(const block of stack.blocks){
      const state=block.id===selection.term||block.id===selection.active?'selected':selection.related.has(block.id)?'related':block.id===hovered?'hover':'normal';
      setBlockState(block,state);
    }
    requestRender();
  }
  const raycaster=new Raycaster(),pointer=new Vector2(),meshes=stack.blocks.map(b=>b.mesh);
  function pick(event){
    const rect=canvas.getBoundingClientRect();
    if(!rect.width||!rect.height)return null;
    pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);
    camera.updateMatrixWorld();scene.updateMatrixWorld(true);raycaster.setFromCamera(pointer,camera);
    return raycaster.intersectObjects(meshes,false)[0]?.object.userData.id||null;
  }
  const pointers=new Map();let moved=false,cancelled=false;
  function down(event){
    if(event.button>0)return;
    viewport.focus({preventScroll:true});
    if(!pointers.size){moved=false;cancelled=false;}
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size>1)moved=true;
  }
  function move(event){
    const start=pointers.get(event.pointerId);
    if(start){
      if(Math.hypot(event.clientX-start.x,event.clientY-start.y)>5)moved=true;
      if(moved)viewport.classList.add('is-dragging');
    }else if(!pointers.size){const id=pick(event);if(id!==hovered){hovered=id;applySelection();}}
  }
  function up(event){pointers.delete(event.pointerId);if(!pointers.size)viewport.classList.remove('is-dragging');}
  function cancel(event){cancelled=true;up(event);}
  function select(event){if(moved||cancelled)return;const id=pick(event);if(id)onSelect(id);}
  function leave(){if(hovered){hovered=null;applySelection();}}
  function contextLost(event){event.preventDefault();onUnavailable();}
  const listeners=[['pointerdown',down,true],['pointermove',move,false],['pointerup',up,false],['pointercancel',cancel,false],['lostpointercapture',up,false],['click',select,false],['pointerleave',leave,false],['webglcontextlost',contextLost,false]];
  for(const [name,handler,capture] of listeners)canvas.addEventListener(name,handler,capture);
  const observer=globalThis.ResizeObserver?new ResizeObserver(resize):null;observer?.observe(viewport);
  document.fonts?.ready.then(()=>{if(!disposed){labels.forEach(label=>label.redraw());requestRender();}});
  resize();
  return {
    update(next){selection=next;applySelection();resize();},
    dispose(){
      disposed=true;cancelAnimationFrame(frame);observer?.disconnect();navigation.dispose();
      for(const [name,handler,capture] of listeners)canvas.removeEventListener(name,handler,capture);
      lighting.dispose();disposeStack(stack);renderer.dispose();canvas.remove();
    },
  };
}
