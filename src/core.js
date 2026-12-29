// Art and game coordinates use separate integer pixel grids.
const screen=document.getElementById('game'),out=screen.getContext('2d',{alpha:false});
function layer(w,h){const l=document.createElement('canvas');l.width=w;l.height=h;return l}
const world=layer(480,270), overlay=layer(640,360);
let c, W,H,U,V,compact,scale,midX,midY;
function on(l){c=l.getContext('2d');c.imageSmoothingEnabled=false;return c}
function resize(){
  const w=innerWidth||1280,h=innerHeight||720,p=Math.min(devicePixelRatio||1,2);
  screen.width=Math.round(w*p);screen.height=Math.round(h*p);
  out.imageSmoothingEnabled=false;
  compact=w<680||h<445;
  let z=Math.max(w/554,h/368,Math.min(w/474,h/275));
  if(w/h<1.15)z=Math.min(w/255,h/320);
  z=Math.max(w/720,h/550,Math.min(z,w/240,h/213));
  W=world.width=Math.round(w/z);H=world.height=Math.round(h/z);
  scale=compact? Math.max(.85,Math.min(w/285,h/232)):Math.max(1.5,Math.min(w/655,h/370));
  if(!compact&&Math.abs(Math.round(scale)-scale)<.19)scale=Math.round(scale);
  if(mode==='map')scale=max(1,min(w/355,h/465));
  U=overlay.width=Math.round(w/scale);V=overlay.height=Math.round(h/scale);
  midX=U>>1;midY=V>>1;
}
const {sin,cos,round,floor,abs,max,min,sign,sqrt,PI}=Math;
function clamp(a,b,d){return max(b,min(d,a))}
let seed=8299;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function n(a,b){return a+floor(rand()*(b-a+1))}
function pick(a){return a[floor(rand()*a.length)]}
function hash(x,y,s=7){let k=Math.imul(x,1274126177)^Math.imul(y,89587183)^Math.imul(s,277803737);k=Math.imul(k^k>>>15,2246822507);return ((k^k>>>13)>>>0)/4294967296}
function box(x,y,w,h,f){if(w<=0||h<=0)return;c.fillStyle=f;c.fillRect(round(x),round(y),round(w),round(h))}
function d(x,y,f){box(x,y,1,1,f)}
function line(x,y,u,v,f,k=1){
  const t=max(1,abs(round(u)-round(x)),abs(round(v)-round(y)));
  for(let j=0;j<=t;j++)box(x+(u-x)*j/t,y+(v-y)*j/t,k,k,f)
}
function oval(x,y,rx,ry,f){
  for(let i=-floor(ry);i<=ry;i++){
    let r=floor(rx*sqrt(1-(i/(ry+.38))**2)+.4);
    box(x-r,y+i,r*2+1,1,f)
  }
}
function cut(x,y,w,h,f,b=2){
  box(x,y+b,w,h-b*2,f);
  for(let i=0;i<b;i++){box(x+b-i,y+i,w-(b-i)*2,1,f);box(x+b-i,y+h-i-1,w-(b-i)*2,1,f)}
}
function sprite(rows,colors,x,y,flip=false,z=1){
  for(let i=0;i<rows.length;i++)for(let j=0;j<rows[i].length;j++){
    const ink=colors[rows[i][j]];if(ink)box(x+(flip?rows[i].length-1-j:j)*z,y+i*z,z,z,ink)
  }
}
function paint(w,h,fn){const old=c,l=layer(w,h);on(l);fn();c=old;return l}
function shadow(x,y,r,h=4){oval(x,y,r,h,'#16473649');oval(x,y-1,round(r*.7),max(1,h-2),'#193f374c')}
function spark(x,y,size=2,ink='#fffee4'){box(x,y-size,1,size*2+1,ink);box(x-size+1,y,size*2-1,1,ink)}
let time=0,camX=0,camY=0;
// A campus step is 16 pixels along the main axis plus a 5-pixel rise.
// The field, atlas, cursor, collisions and routes use the same lattice.
const TILE=16, OX=582, OY=720, mapWidth=2192,mapHeight=2128;
const gx=x=>OX+16*x, gy=y=>OY+16*y;
const mx=(x,y)=>gx(x)+5*y, my=(x,y)=>gy(y)-5*x;
function toTile(dx,dy){
  return {x:round((16*dx-5*dy)/281),y:round((5*dx+16*dy)/281)}
}
const fixed=layer(mapWidth,mapHeight), scenery=[],blocked=new Set(),ripples=[],smoke=[],flutters=[],torches=[];
const grid=(x,y)=>(y+64)*192+x+64;
const dirs=[[0,1],[-1,0],[1,0],[0,-1]];
function block(x,y,w=1,h=1){for(let j=0;j<h;j++)for(let i=0;i<w;i++)blocked.add(grid(x+i,y+j))}
function prop(x,y,p,z=y){scenery.push({x:round(x-p.width/2),y:round(y-p.height),p,z})}
