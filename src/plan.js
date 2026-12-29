// Site plan in campus tiles. North is up on screen. The school road runs E 17° N.
// One outline for each building, including the two parts of the south block.
const site=[
 [-8.6,-8.8],[-6.6,-18.8],[4.2,-21.4],[16,-21.4],[26.5,-19.7],[36,-15.7],
 [47.3,-4.9],[58.8,-4.9],[57.9,47.8],[54.9,47.9],[54.2,43.5],[46.2,44.2],
 [29.3,41.8],[28.8,61.8],[5.2,61.3],[1.6,2.7],[-8.6,3.3]
];
const rectPts=(x,y,u,v)=>[[x,y],[u,y],[u,v],[x,v]];
const halls=[
 {name:'实验楼',outline:rectPts(-6.3,-18.2,4.3,-14),back:[2,20],front:[-1,-14],floors:2},
 {name:'求是楼',outline:[[4.7,-21],[10.5,-21],[10.5,-19.9],[21.7,-19.9],[21.7,-18.2],[26.3,-18.2],[26.3,-14.7],[19.7,-14.7],[19.7,-16.3],[12,-16.3],[12,-14.9],[4.7,-14.9]],back:[6,22],front:[15.7,-16.3],floors:3,clock:true},
 {name:'综合楼',outline:[[32.1,-15.2],[36,-15.2],[37.6,-13.8],[37.6,-10.1],[42.7,-10.1],[43.8,-5.4],[32.5,-5.4]],back:[5,22],front:[38,-5.4],floors:2},
 {name:'行政楼',outline:rectPts(17.55,3.9,25.4,12.25),front:[21.5,12.25],floors:2},
 {name:'南大楼',outline:[[2.8,15.5],[6.4,15.5],[6.4,16.9],[14.7,16.9],[14.7,19.9],[7,19.9],[7,26.4],[3.1,26.4]],back:[4,28],front:[5,26.4],floors:2},
 {name:'',outline:[[17.4,17.2],[26.4,17.2],[26.4,23.7],[21.3,23.7],[21.3,19.6],[17.4,19.6]],back:[2,22],front:[23.85,23.7],floors:2},
 {name:'',outline:[[5.5,32.2],[13.4,32.2],[14,47.4],[5.9,47.4]],front:[10,47.4],floors:2,service:'inn'},
 {name:'体育馆',outline:rectPts(17.7,31.1,27.6,47.5),front:[23,47.5],floors:2,service:'shop'},
 {name:'宿舍',outline:rectPts(6.5,53.6,16,58.6),front:[11,58.6],floors:2},
 {name:'宿舍',outline:[[18.4,53.7],[27.6,53.7],[27.6,58.4],[19,58.4]],front:[23,58.4],floors:2}
];
// Centerlines. Short jogs south of the island pavilion and above the gym are intentional.
const roads=[
 [2.4,[[-14,0],[31,0]]],
 [1.85,[[-7.3,0],[-6.4,-12.2],[30.5,-12.4],[31,0],[30,29],[30,39.4]]],
 [1.75,[[5.45,-12.3],[6.2,0]]],[1.65,[[13,-12.3],[14.2,0]]],
 [1.7,[[3,0],[3.65,14.2],[6.1,14.2],[7,15.5],[16,15.5],[30.4,16]]],
 [1.6,[[11.2,0],[11.5,8.7]]],[1.5,[[21.7,0],[21.7,2.6]]],
 [1.9,[[16,0],[16,28],[16.8,48.8],[17.3,64.3]]],
 [1.9,[[4.3,29.2],[10,29.2],[12.5,30],[16,30],[30,29.2]]],
 [1.8,[[4.3,29.2],[4.6,48.7],[5.6,52.3],[27.6,52.3],[27.6,49.1],[4.9,49.1]]]
];
const streets=[
 [3.3,[[-36,0],[-8,0]]],
 [3.7,[[-17,-42],[-15,0],[-2,64.5],[-1,87]]],
 [3.6,[[60,-30],[60,7],[59,65],[58,91]]],
 [3.5,[[-2,64.5],[60,64.5],[88,66]]]
];
const streams=[
 [1.38,[[28.45,-10.65],[28.5,3],[28,14],[27.7,16.4],[27.8,25.7],[26.4,27],[11,27.8]]],
 [1.22,[[22.1,2.8],[28.5,2.8]]],[1.22,[[12,12.45],[17,13.6],[28,14]]]
];
const pond=[[8.35,9.5],[12.6,9.5],[13,7.1],[15.6,7.1],[15.7,13.9],[8.35,13.3]];
const bridges=[[28.5,0,'清溪桥',false],[28,16,'越秀桥',false],[16,13.5,'存心桥',true],[16,27.5,'宝界桥',true]];
const courts=Array.from({length:4},(_,i)=>[33.35+5.94*i,-4.05,5.25,9.05]);
const stadium={x:45.25,y:23.55,r:10.05,straight:9.35};
const garden=rectPts(18.4,-11.2,26.05,-1.4);
const busStops=[[-8.5,18.2],[-12.1,31.4]];
const blooms=[[3,-4],[-2,-8],[19,-7],[41,-12],[5,11],[11,23],[32,24],[28,50],[7,60],[56,40],[32,5],[-6,3]];
function inside(x,y,points){
  let result=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[u,v]=points[j];
    if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)result=!result
  }
  return result
}
function nearLine(x,y,paths,margin=0){
  for(const [w,pts] of paths){
    for(let i=1;i<pts.length;i++){
      const [u,v]=pts[i-1],dx=pts[i][0]-u,dy=pts[i][1]-v;
      const t=clamp(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy),0,1);
      if((x-u-t*dx)**2+(y-v-t*dy)**2<=(w/2+margin)**2)return true
    }
  }
  return false
}
function bridgeAt(x,y){
  return bridges.find(([u,v,,alongY])=>abs(x-u)<(alongY?1.15:1.95)&&abs(y-v)<(alongY?1.7:1.04))
}
function bounds(x,y){
  return inside(x,y,site)||(abs(y)<=1&&x>=-12&&x<=-7)||(y>=61&&y<=63&&x>=16&&x<=18)
}
function terrainBlocks(x,y){
  if(halls.some(h=>inside(x,y,h.outline)))return true;
  if(bridgeAt(x,y))return false;
  return inside(x,y,pond)||nearLine(x,y,streams,.26)
}
// All vector paths are defined in campus space and projected by the calling renderer.
function trace(points,closed=false){
  const path=new Path2D();
  for(const [x,y] of points)path.lineTo(x,y);
  if(closed)path.closePath();
  return path
}
function area(points,fill,edge,width=.1){
  const p=trace(points,true);
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(p)}
  if(fill){c.fillStyle=fill;c.fill(p)}
}
function ribbons(paths,ink,extra=0){
  c.lineJoin='round';c.lineCap='round';c.strokeStyle=ink;
  for(const [w,pts] of paths){c.lineWidth=w+extra;c.stroke(trace(pts))}
}
