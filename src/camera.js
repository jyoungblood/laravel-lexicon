import { MathUtils, MOUSE, PerspectiveCamera, TOUCH, Vector3 } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createMapCamera(){
  const camera=new PerspectiveCamera(34,1,.1,300);
  const yaw=MathUtils.degToRad(-42.5),pitch=MathUtils.degToRad(30);
  camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(50);
  camera.lookAt(0,0,0);camera.updateMatrixWorld();
  return camera;
}
function boxCorners(bounds){
  const corners=[];
  for(const x of [bounds.min.x,bounds.max.x])for(const y of [bounds.min.y,bounds.max.y])for(const z of [bounds.min.z,bounds.max.z])corners.push(new Vector3(x,y,z));
  return corners;
}
export function projectedBounds(camera,bounds){
  camera.updateMatrixWorld();
  const points=boxCorners(bounds).map(point=>point.project(camera));
  return {minX:Math.min(...points.map(p=>p.x)),maxX:Math.max(...points.map(p=>p.x)),minY:Math.min(...points.map(p=>p.y)),maxY:Math.max(...points.map(p=>p.y))};
}
export function centerCamera(camera,bounds,width,height){
  camera.clearViewOffset();
  const projected=projectedBounds(camera,bounds);
  // Center the visible silhouette, not the 3D origin (perspective makes those differ).
  camera.setViewOffset(width,height,(projected.minX+projected.maxX)*width/4,-(projected.minY+projected.maxY)*height/4,width,height);
}
export function fittedDistance(camera,bounds,width,height,padding=Math.min(width,height)*.084){
  const inverseRotation=camera.quaternion.clone().invert();
  const points=boxCorners(bounds).map(point=>point.applyQuaternion(inverseRotation));
  const verticalSlope=Math.tan(MathUtils.degToRad(camera.fov/2));
  const horizontalSlope=verticalSlope*width/height;
  const inset=typeof padding==='number'?{x:padding,y:padding}:padding;
  const usableX=Math.max(.1,1-inset.x*2/width),usableY=Math.max(.1,1-inset.y*2/height);
  function fits(distance){
    const x=points.map(p=>p.x/((distance-p.z)*horizontalSlope));
    const y=points.map(p=>p.y/((distance-p.z)*verticalSlope));
    return Math.max(...x)-Math.min(...x)<=2*usableX&&Math.max(...y)-Math.min(...y)<=2*usableY;
  }
  let near=Math.max(...points.map(p=>p.z))+camera.near+.1,far=near*2;
  while(!fits(far))far*=2;
  for(let i=0;i<40;i++){const middle=(near+far)/2;if(fits(middle))far=middle;else near=middle;}
  return far;
}
export function createCameraController({camera,canvas,viewport,bounds,onChange,fitPadding=()=>undefined}){
  const startingPosition=camera.position.clone();
  // Let ordinary scrolling reach the page. OrbitControls handles modified wheel input.
  function wheel(event){if(!event.metaKey&&!event.shiftKey)event.stopImmediatePropagation();}
  canvas.addEventListener('wheel',wheel,{capture:true,passive:true});
  const controls=new OrbitControls(camera,canvas);
  controls.mouseButtons={LEFT:MOUSE.ROTATE,MIDDLE:MOUSE.DOLLY,RIGHT:MOUSE.ROTATE};
  controls.touches={ONE:TOUCH.ROTATE,TWO:TOUCH.DOLLY_ROTATE};
  controls.minPolarAngle=MathUtils.degToRad(10);
  controls.maxPolarAngle=MathUtils.degToRad(170);
  controls.rotateSpeed=.6;
  controls.enableDamping=false;
  controls.enablePan=false;
  controls.zoomToCursor=false;
  let width=0,height=0,fitDistance=1;
  function changed(){
    if(width&&height)centerCamera(camera,bounds,width,height);
    viewport.querySelector('[data-camera="out"]').disabled=controls.getDistance()>=controls.maxDistance-.0001;
    viewport.querySelector('[data-camera="in"]').disabled=controls.getDistance()<=controls.minDistance+.0001;
    onChange();
  }
  controls.addEventListener('change',changed);
  const safeDistance=bounds.getSize(new Vector3()).length()/2+camera.near+.5;
  function limits(){controls.minDistance=Math.max(safeDistance,fitDistance/3);controls.maxDistance=fitDistance/.45;}
  function moveToDistance(distance){
    const offset=camera.position.clone().sub(controls.target).setLength(MathUtils.clamp(distance,controls.minDistance,controls.maxDistance));
    camera.position.copy(controls.target).add(offset);controls.update();changed();
  }
  function reset(){
    controls.target.set(0,0,0);camera.position.copy(startingPosition);camera.lookAt(controls.target);
    camera.updateMatrixWorld();
    fitDistance=fittedDistance(camera,bounds,width,height,fitPadding(width,height));
    limits();moveToDistance(fitDistance);
  }
  function refresh(nextWidth,nextHeight){
    if(!nextWidth||!nextHeight)return;
    const first=!width,ratio=controls.getDistance()/fitDistance;
    width=nextWidth;height=nextHeight;
    camera.aspect=width/height;camera.updateProjectionMatrix();
    if(first)reset();
    else {fitDistance=fittedDistance(camera,bounds,width,height,fitPadding(width,height));limits();moveToDistance(fitDistance*ratio);}
  }
  function zoom(factor){moveToDistance(controls.getDistance()/factor);}
  function click(event){const action=event.target.closest('[data-camera]')?.dataset.camera;if(action)zoom(action==='in'?1.2:1/1.2);}
  function keydown(event){
    if(event.target!==viewport)return;
    const turns={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]};
    if(turns[event.key]){
      event.preventDefault();
      const [horizontal,vertical]=turns[event.key],step=MathUtils.degToRad(5);
      if(horizontal)controls.rotateLeft(horizontal*step);
      if(vertical)controls.rotateUp(vertical*step);
    }else if(['+','=','-','Home','0'].includes(event.key)){
      event.preventDefault();if(event.key==='Home'||event.key==='0')reset();else zoom(event.key==='-'?1/1.2:1.2);
    }
  }
  viewport.addEventListener('click',click);viewport.addEventListener('keydown',keydown);
  return {controls,refresh,reset,zoom,dispose(){controls.dispose();canvas.removeEventListener('wheel',wheel,true);viewport.removeEventListener('click',click);viewport.removeEventListener('keydown',keydown);}};
}
