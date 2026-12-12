import { AmbientLight, DirectionalLight } from 'three';

export function addLighting(scene){
  // Neutral, mostly ambient light preserves the zone hues and matte illustration style.
  // Lambert diffuse divides irradiance by PI, so a total near PI retains the base colors.
  const ambient=new AmbientLight(0xffffff,Math.PI*.78);
  const key=new DirectionalLight(0xffffff,Math.PI*.30);
  key.position.set(-8,12,8);key.castShadow=true;
  key.shadow.mapSize.set(2048,2048);
  Object.assign(key.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.bias=-.0001;key.shadow.normalBias=.018;
  key.shadow.radius=3;key.shadow.intensity=.8;
  // Geometry and lights are static; orbiting does not require a new shadow map.
  key.shadow.autoUpdate=false;key.shadow.needsUpdate=true;
  const fill=new DirectionalLight(0xffffff,Math.PI*.06);fill.position.set(8,4,-6);
  scene.add(ambient,key,key.target,fill);
  return {ambient,key,fill,dispose(){
    key.shadow.dispose();
    scene.remove(ambient,key,key.target,fill);
  }};
}
