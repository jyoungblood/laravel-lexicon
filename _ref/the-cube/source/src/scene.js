import { Box3, BoxGeometry, Color, EdgesGeometry, Group, LineBasicMaterial, LineSegments, Mesh, MeshLambertMaterial } from 'three';

export const SIDE=7;
const thicknesses=[.72,.76,.80,.88,.96,.96];
const weights=[[3,1.5,1.3],[2,1.7,2.2],[2.6,1.9,2.4],[3.2,2,1.5],[3.4,2.2,1.4],[3,2.4,1.3]];
export const paletteNames=['interface','requests','logic','capabilities','foundation','infrastructure'];
export const palettes={
  interface:{roof:'#e3dff0',front:'#c8c1dd',side:'#b3a9ce',edge:'#9a8eb7',ink:'#46345c',group:'#6b5d82'},
  requests:{roof:'#dce7ed',front:'#bbceda',side:'#a6becd',edge:'#849fae',ink:'#2e4858',group:'#536c7b'},
  logic:{roof:'#dde6e8',front:'#bfced1',side:'#a7bdc1',edge:'#88a2a7',ink:'#304a4e',group:'#546e72'},
  capabilities:{roof:'#e1e8cf',front:'#c6d2ad',side:'#b2c193',edge:'#8d9f71',ink:'#3d4b28',group:'#607045'},
  foundation:{roof:'#d7e3dc',front:'#adc4b7',side:'#91af9d',edge:'#6f9380',ink:'#203c2f',group:'#496858'},
  infrastructure:{roof:'#e6e3d9',front:'#ccc7b8',side:'#b7b09f',edge:'#9c9480',ink:'#403a2d',group:'#686151'},
};
// Mix in sRGB, matching the existing CSS shades; Three.js stores material colors in linear space.
const mix=(a,b,t)=>new Color(a).convertLinearToSRGB().lerp(new Color(b).convertLinearToSRGB(),t).convertSRGBToLinear();
export function blockColors(tone,state='normal') {
  const p=palettes[tone],strong=state==='selected';
  if(strong||state==='related')return {
    roof:mix(p.roof,p.ink,strong?.65:.40),front:mix(p.front,p.ink,strong?.82:.65),
    side:mix(p.side,p.ink,strong?.90:.73),edge:mix(p.edge,p.ink,.60),ink:'#ffffff',
  };
  if(state==='hover')return {roof:mix(p.roof,'#ffffff',.35),front:new Color(p.roof),side:new Color(p.front),edge:new Color(p.edge),ink:p.ink};
  return {roof:new Color(p.roof),front:new Color(p.front),side:new Color(p.side),edge:new Color(p.edge),ink:p.ink};
}
export function createStack(layers) {
  const group=new Group(),blocks=[],tiers=[];
  // The complete stack is a cube; retain the relative tier weights and small gaps.
  const height=SIDE;
  const heightScale=(height-.12*(layers.length-1))/thicknesses.reduce((a,b)=>a+b,0);
  let elevation=-height/2;
  for(let index=layers.length-1;index>=0;index--){
    const layer=layers[index],thickness=thicknesses[index]*heightScale,tone=paletteNames[index];
    const total=weights[index].reduce((a,b)=>a+b,0);
    const tier={...layer,tone,thickness,y:elevation+thickness/2,blocks:[]};
    let x=-SIDE/2;
    layer.ids.forEach((id,column)=>{
      const width=(SIDE-.12)*weights[index][column]/total;
      const geometry=new BoxGeometry(width,thickness,SIDE);
      const materials=Array.from({length:6},()=>new MeshLambertMaterial({toneMapped:false}));
      const mesh=new Mesh(geometry,materials);
      mesh.position.set(x+width/2,tier.y,0);
      mesh.userData.id=id;
      mesh.castShadow=true;mesh.receiveShadow=true;
      const edges=new LineSegments(new EdgesGeometry(geometry),new LineBasicMaterial({toneMapped:false}));
      mesh.add(edges);
      const block={id,tone,width,thickness,mesh,edges,labels:[],state:null};
      group.add(mesh);blocks.push(block);tier.blocks.push(block);
      setBlockState(block,'normal');
      x+=width+.06;
    });
    tiers.push(tier);elevation+=thickness+.12;
  }
  group.updateMatrixWorld(true);
  const bounds=new Box3().setFromObject(group);
  return {group,blocks,tiers,bounds};
}
export function setBlockState(block,state){
  if(block.state===state)return;
  const colors=blockColors(block.tone,state);
  // BoxGeometry material order: +X, -X, +Y, -Y, +Z, -Z.
  const faces=[colors.side,colors.side,colors.roof,colors.side,colors.front,colors.front];
  block.mesh.material.forEach((material,i)=>material.color.copy(faces[i]));
  block.edges.material.color.copy(colors.edge);
  block.labels.forEach(label=>{
    const groupLabel=label.role==='group';
    const highlighted=state==='selected'||state==='related';
    const ink=groupLabel?(highlighted?'#e3e7df':palettes[block.tone].group):colors.ink;
    label.redraw(ink,groupLabel?400:state==='selected'?600:500);
  });
  block.state=state;
}
export function disposeStack(stack){
  stack.group.traverse(object=>{
    object.geometry?.dispose();
    const materials=object.material?(Array.isArray(object.material)?object.material:[object.material]):[];
    for(const material of materials){material.map?.dispose();material.dispose();}
  });
}
