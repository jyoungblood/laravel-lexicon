import test from 'node:test';
import assert from 'node:assert/strict';
import { MathUtils, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { byId } from '../src/catalog.js';
import { nodes, nodeById, connections, relatedNodes } from '../src/workshop/layout.js';
import { createWorkshop } from '../src/workshop/scene.js';
import { placeLabels, labelInsets, clearsIllustration, convexHull } from '../src/workshop/labels.js';
import { illustrationFootprint } from '../src/workshop/projection.js';
import { fittedDistance, centerCamera } from '../src/camera.js';

test('workshop concepts resolve to sourced glossary entries and valid connections',()=>{
  assert.equal(nodeById.size,nodes.length);
  assert.ok(nodes.length>=60);
  for(const node of nodes){
    assert.ok(byId.has(node.id),node.id);
    if(node.support)assert.ok(nodeById.has(node.support),node.support);
    assert.ok([node.w,node.d,node.h].every(value=>value>0));
  }
  for(const pair of connections)for(const id of pair)assert.ok(nodeById.has(id),id);
  assert.ok(relatedNodes('database').has('eloquent'));
  assert.ok(relatedNodes('horizon').has('redis'));
  assert.ok(!relatedNodes('inertia').has('livewire'),'Alternative frontends are not implied dependencies');
});

test('exploding reveals stack relationships without deforming geometry or intersecting supports',()=>{
  const workshop=createWorkshop();
  const vertices=workshop.pickables.map(mesh=>Array.from(mesh.geometry.attributes.position.array));
  const initial=workshop.machines.map(machine=>machine.group.position.clone());
  for(const machine of workshop.machines.filter(m=>m.support)){
    const support=workshop.machineById.get(machine.support);
    if(machine.x===support.x&&machine.z===support.z){
      assert.ok(machine.group.position.y+machine.localBounds.min.y>support.group.position.y+support.localBounds.max.y,`${machine.id} must be above ${support.id}`);
    }
  }
  workshop.setExploded(false);
  assert.ok(workshop.machines.some((machine,i)=>machine.group.position.y<initial[i].y));
  workshop.setExploded(true);
  workshop.machines.forEach((machine,i)=>assert.deepEqual(machine.group.position,initial[i]));
  assert.deepEqual(workshop.pickables.map(mesh=>Array.from(mesh.geometry.attributes.position.array)),vertices);
  workshop.dispose();
});

test('machine raycasting respects depth and highlight states restore the grey material',()=>{
  const workshop=createWorkshop();workshop.root.updateMatrixWorld(true);
  const models=workshop.machineById.get('models');
  const origin=workshop.anchor(models);origin.y+=10;
  const ray=new Raycaster(origin,new Vector3(0,-1,0));
  assert.equal(ray.intersectObjects(workshop.hitTargets,false)[0].object.userData.id,'models');
  for(const machine of workshop.machines){
    const normal=machine.material.color.clone();
    workshop.setState(machine,'related');const related=machine.material.color.clone();
    workshop.setState(machine,'selected');const selected=machine.material.color.clone();
    assert.notDeepEqual(normal,related);assert.notDeepEqual(related,selected);
    workshop.setState(machine,'normal');assert.deepEqual(machine.material.color,normal);
  }
  workshop.setConnections('eloquent');workshop.setConnections('storage');workshop.setConnections('', ['routes','middleware','controllers']);
  workshop.setExploded(false);workshop.setConnections('');workshop.dispose();
});

test('callouts stay outside the illustration across screen sizes and rotations',()=>{
  const workshop=createWorkshop();
  workshop.root.updateMatrixWorld(true);
  for(const [width,height] of [[1000,760],[840,760],[600,640],[360,560]])for(const yaw of [-25,35,125]){
    const camera=new PerspectiveCamera(34,width/height,.1,300);
    const a=MathUtils.degToRad(yaw),p=MathUtils.degToRad(37);
    camera.position.set(Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)).multiplyScalar(50);
    camera.lookAt(0,0,0);camera.updateMatrixWorld();
    camera.position.setLength(fittedDistance(camera,workshop.bounds,width,height,labelInsets(width,height)));camera.updateMatrixWorld();centerCamera(camera,workshop.bounds,width,height);
    const items=workshop.machines.map(machine=>{
      const point=workshop.anchor(machine).project(camera);
      return {id:machine.id,x:(point.x+1)*width/2,y:(1-point.y)*height/2,w:(machine.label||byId.get(machine.id).name).length*6.8+12,h:24,priority:machine.priority};
    });
    const hull=illustrationFootprint(workshop.hitTargets,camera,width,height);
    const labels=placeLabels(items,width,height,hull);
    assert.ok(labels.length>=25);
    for(const a of labels){
      assert.ok(a.x>=0&&a.y>=0&&a.x+a.w<=width&&a.y+a.h<=height);
      assert.ok(clearsIllustration(a,hull),`${a.id} must clear the entire illustration`);
      for(const b of labels.filter(b=>b.id!==a.id))assert.ok(a.x>=b.x+b.w||a.x+a.w<=b.x||a.y>=b.y+b.h||a.y+a.h<=b.y,`${a.id}/${b.id} overlap`);
    }
    if(width>=840)for(const item of items.filter(item=>item.priority===0))assert.ok(labels.some(label=>label.id===item.id),item.id);
  }
  workshop.dispose();
});

test('callouts never fall back onto the illustration when zoom leaves no exterior room',()=>{
  const hull=convexHull([{x:-100,y:-100},{x:900,y:-100},{x:900,y:900},{x:-100,y:900}]);
  const items=[{id:'eloquent',x:400,y:400,w:90,h:24,priority:-2}];
  assert.deepEqual(placeLabels(items,800,800,hull),[]);
  assert.equal(clearsIllustration({x:0,y:0,w:90,h:24},hull),false);
});
