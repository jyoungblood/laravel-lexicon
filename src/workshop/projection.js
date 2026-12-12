import { Vector3 } from 'three';
import { convexHull } from './labels.js';

// Project a conservative silhouette of every machine and platform after camera changes.
export function illustrationFootprint(meshes,camera,width,height){
  camera.updateMatrixWorld();
  const points=[],point=new Vector3();
  for(const mesh of meshes){
    if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
    const {min,max}=mesh.geometry.boundingBox;
    for(const x of [min.x,max.x])for(const y of [min.y,max.y])for(const z of [min.z,max.z]){
      point.set(x,y,z).applyMatrix4(mesh.matrixWorld).project(camera);
      points.push({x:(point.x+1)*width/2,y:(1-point.y)*height/2});
    }
  }
  return convexHull(points);
}
