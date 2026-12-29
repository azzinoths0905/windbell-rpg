// Campus coordinates. The south entry is at (0,9), and negative y points up.
const rectPts=(x,y,u,v)=>[[x,y],[u,y],[u,v],[x,v]];
const site=[[-8.5,8.8],[-18.8,7.5],[-21.8,-4],[-21.8,-16],[-20,-27],[-16,-37],[-6,-47],[-6,-58],[47.8,-58],[47.8,-55],[44,-55],[44,-46],[42,-29],[62,-29],[62,-4.5],[34,-3.4],[29,-1.6],[14,-1.5],[7.5,-1.5],[7.5,9.5],[-7,9.5]];
const halls=[
 {name:'实验楼',outline:rectPts(-18.9,-2.54,-14,6.4),front:[-16.5,6.4],floors:2,tag:[-16.45,0]},
 {name:'求是楼',outline:[[-18.5,-26.4],[-14.75,-26.4],[-14.75,-19.7],[-16,-19.7],[-16,-12],[-14.7,-12],[-14.7,-5.16],[-21,-5.16],[-21,-10.5],[-20,-10.5],[-20,-21.65],[-18.5,-21.65]],front:[-17.8,-5.16],floors:3,clock:true,tag:[-17.85,-15.5]},
 {name:'综合楼',outline:[[-10.2,-43.5],[-5.6,-43.5],[-5.6,-32.7],[-15.25,-32.7],[-15.25,-36.5],[-13.8,-37.7],[-10.2,-37.7]],front:[-10.6,-32.7],floors:2,tag:[-8.3,-39.5]},
 {name:'行政楼',outline:rectPts(4,-25.65,12,-17.8),front:[8,-17.8],floors:2,tag:[8,-22.9]},
 {name:'南大楼',outline:[[17.5,-14.7],[20.6,-14.7],[20.6,-7],[26.5,-7],[26.5,-3.3],[15.6,-3.3],[15.6,-6.4],[17.5,-6.4]],front:[21,-3.3],floors:2,tag:[19.4,-6.2]},
 {name:'',outline:[[17.6,-26.2],[23.95,-26.2],[23.95,-21.05],[20,-21.05],[20,-17.65],[17.6,-17.65]],front:[21.4,-21.05],floors:2},
 {name:'',outline:rectPts(32,-13.9,47.35,-5.75),front:[39.65,-5.75],floors:2,service:'inn'},
 {name:'体育馆',outline:rectPts(31.55,-27.4,47.55,-17.7),front:[39.6,-17.7],floors:2,service:'shop',tag:[39.6,-23.25]},
 {name:'宿舍',outline:rectPts(53.8,-15.3,59,-6.5),front:[56.4,-6.5],floors:2,tag:[56.4,-12]},
 {name:'宿舍',outline:rectPts(53.8,-27.65,59,-18.35),front:[56.4,-18.35],floors:2,tag:[56.4,-24.1]}
];
const roads=[
 [2.75,[[0,12.5],[0,-31]]],
 [1.9,[[0,7.75],[-12,7.75],[-12,-31],[39.5,-31]]],
 [1.44,[[-19.1,-3.88],[-12,-3.88]]],
 [1.8,[[-12,-5.8],[0,-5.8]]],[1.7,[[-12,-13],[0,-13]]],
 [1.74,[[0,-3.1],[14,-3.1],[14,-5.6],[16,-7],[16,-31]]],
 [1.62,[[0,-11.1],[8,-11.1]]],[1.43,[[0,-21.7],[2.7,-21.7]]],
 [1.9,[[0,-16],[29.4,-16],[31.2,-16.45],[48,-16.45],[49.2,-16.8],[64.5,-16.8]]],
 [1.75,[[29.55,-31],[29.55,-4.1],[49.2,-4.1],[52.2,-5.1],[52.2,-27.45],[49.2,-27.45],[49.2,-4.1]]]
];
const streets=[[3.7,[[-35,14],[80,14]]],[3.65,[[-42,-60.9],[80,-60.9]]],[3.7,[[65,-80],[65,26]]],[3.3,[[0,14],[0,27]]]];
const streams=[
 [1.64,[[-10.6,-28.5],[25.95,-28.5],[27.7,-26.8],[27.7,-11.2]]],
 [1.35,[[2.65,-22],[2.65,-28.5]]],[1.31,[[12.75,-11.6],[13.85,-17.15],[13.85,-28.5]]]
];
const pond=[[8.2,-15.4],[14.15,-15.4],[13.55,-8.6],[9.5,-8.6],[9.5,-12.7],[8.2,-12.7]];
const bridges=[[0,-28.5,'清溪桥',true],[16,-28.5,'越秀桥',true],[13.8,-16,'存心桥',false],[27.7,-16,'宝界桥',false]];
const courts=Array.from({length:4},(_,i)=>[-5,-38.75-5.94*i,8.35,5.25]);
const stadium={x:23.75,y:-45.25,r:10.05,straight:9.35};
const garden=rectPts(-11,-26.35,-1.8,-18.3);
const busStops=[[19,11.3],[31,16.6]];
const blooms=[[-8,2],[-4,2],[-4,-8],[4,-9],[-7,-16],[3,-18],[-9,-23],[-12,-40],[6,-33],[43,-34],[31,-33],[41,-56],[60,-22],[47,-2],[15,-22],[23,-12],[-8,10],[8,10]];
const doorstep=h=>[round(h.front[0]),ceil(h.front[1]+.6)];
const sights=[
 {name:'操场',tag:[23.75,-52.3],dest:[23,-42]},
 {name:'篮球场',tag:[-1,-45.22],dest:[-1,-42]},
 {name:'御碑亭',service:'well',tag:[-5.48,-24.3],dest:[-5,-20]},
 {name:'岛亭',service:'isle',tag:[10.35,-11.8],dest:[7,-11]},
 {name:'南门',tag:[0,11.15],dest:[0,2]},
 ...halls.filter(h=>h.name).map(h=>({...h,dest:doorstep(h)}))
];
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
  return inside(x,y,site)||(abs(x)<=1&&y>=9&&y<=12)||(x>61&&x<64&&y===-17)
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
