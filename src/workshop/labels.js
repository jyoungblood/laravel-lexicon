export const LABEL_CLEARANCE=20;
export const labelInsets=(width,height)=>({x:Math.min(180,width*.2),y:Math.min(125,height*.18)});

export function convexHull(points){
  const sorted=[...points].sort((a,b)=>a.x-b.x||a.y-b.y);
  const cross=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
  const half=list=>{const result=[];for(const point of list){while(result.length>1&&cross(result.at(-2),result.at(-1),point)<=0)result.pop();result.push(point);}return result;};
  if(sorted.length<3)return sorted;
  return [...half(sorted).slice(0,-1),...half(sorted.reverse()).slice(0,-1)];
}

// Horizontal extent of the illustration within a label's padded vertical strip.
export function silhouetteSpan(hull,top,bottom){
  const xs=[];
  for(let i=0;i<hull.length;i++){
    const a=hull[i],b=hull[(i+1)%hull.length];
    if(a.y>=top&&a.y<=bottom)xs.push(a.x);
    for(const y of [top,bottom])if(a.y!==b.y&&y>=Math.min(a.y,b.y)&&y<=Math.max(a.y,b.y))xs.push(a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y));
  }
  return xs.length?{left:Math.min(...xs),right:Math.max(...xs)}:null;
}

export function clearsIllustration(label,hull,gap=LABEL_CLEARANCE){
  const span=silhouetteSpan(hull,label.y-gap,label.y+label.h+gap);
  return !span||label.x+label.w<=span.left-gap||label.x>=span.right+gap;
}

// Only exterior whitespace is available, never gaps between individual machines.
export function placeLabels(items,width,height,hull){
  if(!hull?.length)return [];
  const placed=[];
  const ordered=[...items].sort((a,b)=>a.priority-b.priority||a.y-b.y||a.id.localeCompare(b.id));
  const overlap=(a,b)=>a.x<b.x+b.w+7&&a.x+a.w+7>b.x&&a.y<b.y+b.h+5&&a.y+a.h+5>b.y;
  const rows=[];
  for(let y=14;y+24<=height-14;y+=30)rows.push({y,span:silhouetteSpan(hull,y-LABEL_CLEARANCE,y+24+LABEL_CLEARANCE)});
  for(const item of ordered){
    if(item.x<0||item.x>width||item.y<0||item.y>height)continue;
    let best=null,bestScore=Infinity;
    for(const {y,span} of rows){
      // One extra pixel covers subpixel rounding when positioned in the DOM.
      const intervals=span?[[12,span.left-LABEL_CLEARANCE-1],[span.right+LABEL_CLEARANCE+1,width-12]]:[[12,width-12]];
      for(const [left,right] of intervals){
        const minX=Math.max(12,left),maxX=Math.min(width-12,right)-item.w;
        if(maxX<minX)continue;
        const idealX=Math.max(minX,Math.min(maxX,item.x-item.w/2));
        const candidates=[idealX,minX,maxX];
        for(const other of placed)if(Math.abs(other.y-y)<item.h+5)candidates.push(other.x-item.w-8,other.x+other.w+8);
        for(const x of candidates){
          if(x<minX||x>maxX)continue;
          const candidate={...item,x,y,anchorX:item.x,anchorY:item.y};
          if(x+item.w>width-75&&y<125)continue;
          if(placed.some(other=>overlap(candidate,other)))continue;
          const score=Math.hypot(x+item.w/2-item.x,y+item.h/2-item.y);
          if(score<bestScore){best=candidate;bestScore=score;}
        }
      }
    }
    if(best)placed.push(best);
  }
  return placed;
}
