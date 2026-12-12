import test from 'node:test';
import assert from 'node:assert/strict';
import { Raycaster, Vector3 } from 'three';
import { parseHTML } from 'linkedom';
import { createMapCamera, createCameraController, fittedDistance, centerCamera, projectedBounds } from '../src/camera.js';
import { createStack, setBlockState, blockColors, disposeStack, SIDE } from '../src/scene.js';
import { layers } from '../src/catalog.js';

const stack=createStack(layers);
test('real box meshes retain six square tiers, varied widths, and gaps',()=>{
  assert.equal(stack.tiers.length,6);assert.equal(stack.blocks.length,18);
  const size=stack.bounds.getSize(new Vector3());
  assert.ok(size.toArray().every(length=>Math.abs(length-SIDE)<1e-6),'The outer dimensions must form a cube');
  for(const tier of stack.tiers){
    assert.ok(Math.abs(tier.blocks.reduce((sum,b)=>sum+b.width,0)+.12-SIDE)<1e-8);
    assert.ok(tier.blocks.every(b=>b.mesh.geometry.type==='BoxGeometry'&&b.mesh.geometry.parameters.depth===SIDE));
  }
  assert.ok(stack.blocks.find(b=>b.id==='container').width>stack.blocks.find(b=>b.id==='facades').width*2);
  for(let i=1;i<stack.tiers.length;i++){
    const a=stack.tiers[i-1],b=stack.tiers[i];
    assert.ok(Math.abs((b.y-b.thickness/2)-(a.y+a.thickness/2)-.12)<1e-8);
  }
});
test('perspective camera fits the cube closely on desktop and mobile',()=>{
  for(const [width,height] of [[900,650],[760,620],[350,480]]){
    const camera=createMapCamera();
    assert.equal(camera.isPerspectiveCamera,true);
    camera.aspect=width/height;
    camera.position.setLength(fittedDistance(camera,stack.bounds,width,height));
    camera.updateMatrixWorld();camera.updateProjectionMatrix();
    centerCamera(camera,stack.bounds,width,height);
    const padding=Math.min(width,height)*.084;
    let largestExtent=0;
    for(const x of [stack.bounds.min.x,stack.bounds.max.x])for(const y of [stack.bounds.min.y,stack.bounds.max.y])for(const z of [stack.bounds.min.z,stack.bounds.max.z]){
      const point=new Vector3(x,y,z).project(camera);
      assert.ok(Math.abs(point.x)<=1-padding*2/width+1e-6);assert.ok(Math.abs(point.y)<=1-padding*2/height+1e-6);
      largestExtent=Math.max(largestExtent,Math.abs(point.x),Math.abs(point.y));
    }
    assert.ok(largestExtent>.82,'Default framing should fill the viewport');
    const view=projectedBounds(camera,stack.bounds);
    assert.ok(Math.abs(view.minX+view.maxX)<1e-8&&Math.abs(view.minY+view.maxY)<1e-8);
  }
});
test('raycasting selects visible geometry from front, rear, and above',()=>{
  const meshes=stack.blocks.map(b=>b.mesh);
  for(const block of stack.blocks){
    for(const sign of [-1,1]){
      const ray=new Raycaster(new Vector3(block.mesh.position.x,block.mesh.position.y,sign*20),new Vector3(0,0,-sign));
      assert.equal(ray.intersectObjects(meshes,false)[0].object.userData.id,block.id);
    }
  }
  const ray=new Raycaster(new Vector3(0,20,0),new Vector3(0,-1,0));
  const top=ray.intersectObjects(meshes,false)[0].object.userData.id;
  assert.ok(layers[0].ids.includes(top),'Top tier occludes the layers underneath');
});
test('zone highlights affect every box face and restore without replacing geometry',()=>{
  for(const block of stack.blocks){
    const geometry=block.mesh.geometry;
    const base=block.mesh.material.map(m=>m.color.clone());
    setBlockState(block,'related');const related=block.mesh.material.map(m=>m.color.clone());
    setBlockState(block,'selected');
    for(let i=0;i<6;i++){
      assert.notDeepEqual(base[i],related[i]);assert.notDeepEqual(related[i],block.mesh.material[i].color);
    }
    const colors=blockColors(block.tone,'related');
    const linear=colors.front;
    const luminance=linear.r*.2126+linear.g*.7152+linear.b*.0722;
    assert.ok(1.05/(luminance+.05)>=4.5);
    setBlockState(block,'normal');assert.equal(block.mesh.geometry,geometry);
    block.mesh.material.forEach((m,i)=>assert.deepEqual(m.color,base[i]));
  }
});
test('rotation and modifier zoom keep the stack centered across input methods',()=>{
  const {window,document}=parseHTML('<div id="viewport" tabindex="0"><canvas></canvas><button data-camera="out"></button><button data-camera="in"></button></div>');
  const viewport=document.querySelector('div'),canvas=document.querySelector('canvas');
  canvas.setPointerCapture=()=>{};canvas.releasePointerCapture=()=>{};
  Object.defineProperties(canvas,{clientWidth:{value:800},clientHeight:{value:600}});
  canvas.getBoundingClientRect=()=>({left:0,top:0,width:800,height:600});
  const camera=createMapCamera();let renders=0;
  const navigation=createCameraController({camera,canvas,viewport,bounds:stack.bounds,onChange:()=>renders++});
  navigation.refresh(800,600);
  const initial=camera.position.clone(),initialDistance=navigation.controls.getDistance();
  const pointer=(type,id,x,y,shiftKey=false,pointerType='mouse')=>{
    const event=new window.Event(type,{bubbles:true,cancelable:true});
    Object.assign(event,{pointerId:id,clientX:x,clientY:y,pageX:x,pageY:y,button:0,shiftKey,pointerType});canvas.dispatchEvent(event);
  };
  pointer('pointerdown',1,300,200);pointer('pointermove',1,340,230);pointer('pointerup',1,340,230);
  assert.ok(navigation.controls.target.length()<1e-8);assert.notDeepEqual(camera.position,initial);
  navigation.reset();
  const angle=navigation.controls.getAzimuthalAngle();
  pointer('pointerdown',2,300,200);pointer('pointermove',2,500,300);pointer('pointerup',2,500,300);
  assert.ok(navigation.controls.getAzimuthalAngle()<angle,'Rightward drag retains the corrected direction');
  assert.notEqual(camera.position.y,initial.y,'Vertical dragging changes the camera elevation');
  const beforeVertical=camera.position.clone();
  pointer('pointerdown',5,300,200);pointer('pointermove',5,300,150);pointer('pointerup',5,300,150);
  assert.ok(camera.position.distanceTo(beforeVertical)>.01,'Vertical-only dragging remains available');
  const fixedGeometry=stack.blocks.map(block=>({position:block.mesh.position.toArray(),scale:block.mesh.scale.toArray(),vertices:Array.from(block.mesh.geometry.attributes.position.array)}));
  assert.ok(navigation.controls.target.length()<1e-8);
  for(let i=0;i<12;i++){
    navigation.controls.rotateLeft(Math.PI/6);
    navigation.controls.rotateUp((i%2?1:-1)*Math.PI/12);
    assert.deepEqual(stack.blocks.map(block=>({position:block.mesh.position.toArray(),scale:block.mesh.scale.toArray(),vertices:Array.from(block.mesh.geometry.attributes.position.array)})),fixedGeometry,'Orbiting must never deform the cube');
    assert.ok(Math.abs(camera.position.length()-initial.length())<1e-8);
  }
  assert.ok(camera.position.toArray().every(Number.isFinite));
  navigation.reset();
  pointer('pointerdown',3,300,200,false,'touch');pointer('pointerdown',4,400,200,false,'touch');
  pointer('pointermove',4,500,200,false,'touch');
  assert.ok(navigation.controls.getDistance()<initialDistance);
  assert.ok(navigation.controls.target.length()<1e-8,'Pinching must not pan the stack');
  pointer('pointerup',3,300,200,false,'touch');pointer('pointerup',4,500,200,false,'touch');
  navigation.reset();navigation.zoom(1.2);assert.ok(Math.abs(initialDistance/navigation.controls.getDistance()-1.2)<1e-8);
  navigation.reset();
  assert.ok(camera.position.distanceTo(initial)<1e-8);assert.ok(Math.abs(navigation.controls.getDistance()-initialDistance)<1e-8);
  const centered=()=>{
    const view=projectedBounds(camera,stack.bounds);
    assert.ok(Math.abs(view.minX+view.maxX)<1e-8&&Math.abs(view.minY+view.maxY)<1e-8);
    assert.ok(navigation.controls.target.length()<1e-8);
  };
  const wheel=(modifiers={})=>{
    const event=new window.Event('wheel',{bubbles:true,cancelable:true});
    Object.assign(event,{deltaY:-80,deltaMode:0,clientX:50,clientY:80,...modifiers});canvas.dispatchEvent(event);return event;
  };
  const beforeWheel=navigation.controls.getDistance();
  assert.equal(wheel().defaultPrevented,false,'Ordinary wheel input remains page scrolling');
  assert.equal(navigation.controls.getDistance(),beforeWheel);
  wheel({metaKey:true});assert.ok(navigation.controls.getDistance()<beforeWheel);centered();
  const beforeShift=navigation.controls.getDistance();wheel({shiftKey:true});assert.ok(navigation.controls.getDistance()<beforeShift);centered();
  navigation.refresh(350,480);centered();
  for(const key of ['ArrowLeft','ArrowUp','ArrowRight','ArrowDown']){
    const event=new window.Event('keydown',{bubbles:true,cancelable:true});Object.assign(event,{key});viewport.dispatchEvent(event);centered();
  }
  assert.ok(renders>0);navigation.dispose();
});
test.after(()=>disposeStack(stack));

test('reference starting view has the requested left-forward angle, size, and centered framing',()=>{
  const camera=createMapCamera();camera.aspect=888/650;
  const direction=camera.position.clone().normalize();
  assert.ok(Math.abs(Math.asin(direction.y)*180/Math.PI-15.5)<.01);
  assert.ok(Math.abs(Math.atan2(direction.x,direction.z)*180/Math.PI+24.5)<.01);
  camera.position.setLength(fittedDistance(camera,stack.bounds,888,650));
  camera.updateProjectionMatrix();centerCamera(camera,stack.bounds,888,650);
  const view=projectedBounds(camera,stack.bounds);
  assert.ok(Math.abs((view.maxX-view.minX)*444-556)<5);
  assert.ok(Math.abs((view.maxY-view.minY)*325-541)<5);
  assert.ok(Math.abs(view.minX+view.maxX)<1e-8&&Math.abs(view.minY+view.maxY)<1e-8,'The visible silhouette remains centered');
});
