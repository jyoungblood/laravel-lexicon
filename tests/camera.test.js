import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { parseHTML } from 'linkedom';
import { createMapCamera, createCameraController, fittedDistance, centerCamera, projectedBounds } from '../src/camera.js';
import { createWorkshop } from '../src/workshop/scene.js';
import { labelInsets } from '../src/workshop/labels.js';

const workshop=createWorkshop();
test.after(()=>workshop.dispose());

test('perspective camera fits the Workshop with space for labels on desktop and mobile',()=>{
  for(const [width,height] of [[900,650],[760,620],[350,480]]){
    const camera=createMapCamera();
    assert.equal(camera.isPerspectiveCamera,true);
    camera.aspect=width/height;
    const padding=labelInsets(width,height);
    camera.position.setLength(fittedDistance(camera,workshop.bounds,width,height,padding));
    camera.updateMatrixWorld();camera.updateProjectionMatrix();
    centerCamera(camera,workshop.bounds,width,height);
    let largestExtent=0;
    for(const x of [workshop.bounds.min.x,workshop.bounds.max.x])for(const y of [workshop.bounds.min.y,workshop.bounds.max.y])for(const z of [workshop.bounds.min.z,workshop.bounds.max.z]){
      const point=new Vector3(x,y,z).project(camera);
      assert.ok(Math.abs(point.x)<=1-padding.x*2/width+1e-6);assert.ok(Math.abs(point.y)<=1-padding.y*2/height+1e-6);
      largestExtent=Math.max(largestExtent,Math.abs(point.x)/(1-padding.x*2/width),Math.abs(point.y)/(1-padding.y*2/height));
    }
    assert.ok(largestExtent>.99,'The drawing should fill the space inside the label margins');
    const view=projectedBounds(camera,workshop.bounds);
    assert.ok(Math.abs(view.minX+view.maxX)<1e-8&&Math.abs(view.minY+view.maxY)<1e-8);
  }
});
test('rotation and modifier zoom keep the Workshop centered across input methods',()=>{
  const {window,document}=parseHTML('<div id="viewport" tabindex="0"><canvas></canvas><button data-camera="out"></button><button data-camera="in"></button></div>');
  const viewport=document.querySelector('div'),canvas=document.querySelector('canvas');
  canvas.setPointerCapture=()=>{};canvas.releasePointerCapture=()=>{};
  Object.defineProperties(canvas,{clientWidth:{value:800},clientHeight:{value:600}});
  canvas.getBoundingClientRect=()=>({left:0,top:0,width:800,height:600});
  const camera=createMapCamera();let renders=0;
  const navigation=createCameraController({camera,canvas,viewport,bounds:workshop.bounds,fitPadding:labelInsets,onChange:()=>renders++});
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
  const fixedGeometry=workshop.machines.map(({group})=>group.matrixWorld.toArray());
  assert.ok(navigation.controls.target.length()<1e-8);
  for(let i=0;i<12;i++){
    navigation.controls.rotateLeft(Math.PI/6);
    navigation.controls.rotateUp((i%2?1:-1)*Math.PI/12);
    assert.deepEqual(workshop.machines.map(({group})=>group.matrixWorld.toArray()),fixedGeometry,'Orbiting must never move the machines');
    assert.ok(Math.abs(camera.position.length()-initial.length())<1e-8);
  }
  assert.ok(camera.position.toArray().every(Number.isFinite));
  navigation.reset();
  pointer('pointerdown',3,300,200,false,'touch');pointer('pointerdown',4,400,200,false,'touch');
  pointer('pointermove',4,500,200,false,'touch');
  assert.ok(navigation.controls.getDistance()<initialDistance);
  assert.ok(navigation.controls.target.length()<1e-8,'Pinching must not pan the Workshop');
  pointer('pointerup',3,300,200,false,'touch');pointer('pointerup',4,500,200,false,'touch');
  navigation.reset();navigation.zoom(1.2);assert.ok(Math.abs(initialDistance/navigation.controls.getDistance()-1.2)<1e-8);
  navigation.reset();
  assert.ok(camera.position.distanceTo(initial)<1e-8);assert.ok(Math.abs(navigation.controls.getDistance()-initialDistance)<1e-8);
  const centered=()=>{
    const view=projectedBounds(camera,workshop.bounds);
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
