// Label anchors are separate from the destination doors. Both use campus tiles.
let mapCursor=null,planImage=null;
const mapLabels=sights.map(({tag,name,service,dest})=>[...tag,name,service||null,...dest]);
function openMap(){
  stop();mode='map';resize();menu='';toastT=0;mapCursor={x:P.x,y:P.y,show:false};cue('ok')
}
function mapKey(j){
  const x=clamp(mapCursor.x+dirs[j][0],-22,63),y=clamp(mapCursor.y+dirs[j][1],-58,12);
  const u=gx(x),v=gy(y);
  if(u>16&&u<mapWidth-16&&v>16&&v<mapHeight-16)mapCursor={x,y,show:true}
}
function mapSelect(x=mapCursor.x,y=mapCursor.y,label=null){
  closeMenu();
  const tgt=label?find(label[3]):entities.find(e=>alive(e)&&e.x===x&&e.y===y);
  if(tgt){go(tgt.x,tgt.y,tgt);return}
  if(label){go(label[4],label[5]);return}
  const hall=halls.find(h=>inside(x,y,h.outline));
  if(hall?.service){
    const e=find(hall.service);go(e.x,e.y,e);return
  }
  if(hall){go(...doorstep(hall));return}
  if(x!==P.x||y!==P.y)go(x,y)
}
function mapChest(x,y){
  cut(x-4,y-3,9,7,'#633733',1);box(x-3,y-2,7,5,'#e48630');box(x-3,y,7,1,'#4f382c');box(x-1,y-1,3,3,gold)
}
// Use the actual campus art so the outlines, paths and bridges agree with the world.
function atlasBase(w,h){
  const campus=paint(mapWidth,mapHeight,()=>{
    c.drawImage(fixed,0,0);
    for(const item of scenery)c.drawImage(item.p,item.x,item.y)
  });
  return paint(w,h,()=>{
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
    c.drawImage(campus,0,0,w,h);
    c.imageSmoothingEnabled=false;
    box(0,0,w,h,'#122e4011')
  })
}
function compass(x,y){
  oval(x,y,17,17,navy);oval(x,y,16,16,gold);oval(x,y,15,15,night);
  for(let j=0;j<4;j++){
    c.save();c.translate(x,y);c.rotate(j*PI/2);
    const len=j===0?14:j===2?12:10;
    area([[-3,0],[0,-len],[3,0]],j?'#aed3d7':'#f55d41');
    area([[-3,0],[0,-len],[0,0]],j?cream:'#ffac55');c.restore()
  }
  diamond(x,y,navy,4);diamond(x,y,gold,2);
  text('北',x,y-25,white,'center');text('南',x,y+26,white,'center')
}
function atlasLayout(){
  const k=min((U-30)/mapWidth,(V-73)/mapHeight,.40);
  let mw=round(mapWidth*k),mh=round(mapHeight*k),a=midX-floor(mw/2),b=midY-floor(mh/2);
  const X=x=>round(a+gx(x)*k);
  const Y=(_,y)=>round(b+gy(y)*k);
  return {a,b,k,mw,mh,X,Y}
}
function mapHUD(){
  const {a,b,k,mw,mh,X,Y}=atlasLayout(),r=a+mw;
  box(0,0,U,V,'#10162994');frame(a-9,b-33,mw+18,mh+65);
  ico('map',a+12,b-15);text('高桥中学 · 校园图',midX,b-15,gold,'center');ico('close',r-8,b-15);
  hit(r-24,b-32,31,31,closeMenu,'close');
  cut(a-2,b-2,mw+4,mh+4,'#a0ab8d',2);
  if(!planImage||planImage.width!==mw||planImage.height!==mh)planImage=atlasBase(mw,mh);
  c.drawImage(planImage,a,b);
  compass(X(55,-49),Y(55,-49));
  if(mw>=350){
    text('季景北路',X(22,14),Y(22,14),cream,'center');
    text('学后街',X(23,-60.9),Y(23,-60.9),cream,'center')
  }
  const labels=[];
  for(let label of mapLabels){
    const [x,y,t]=label,u=X(x,y),v=Y(x,y),w=tw(t)+5;
    if(mh<220&&['篮球场','行政楼','南大楼'].includes(t))continue;
    labels.push({u,v,w,label});
    const focus=t==='南门'||t==='操场';
    cut(u-floor(w/2)-1,v-8,w+2,16,navy,3);
    cut(u-floor(w/2),v-7,w,14,focus?'#85472f':'#254356',2);
    text(t,u,v,focus?'#ffe18b':white,'center')
  }
  const meals=[[6,-7,'moon'],[39.6,-10,'inn']];
  for(const [x,y] of meals){
    const u=X(x,y),v=Y(x,y);
    cut(u-6,v-5,13,11,navy,3);box(u-4,v-1,9,2,'#ffaf45');box(u-3,v+1,7,2,cream);
    for(let i of [-2,0,2])box(u+i,v-3,1,2,cream)
  }
  for(let e of entities)if(alive(e)){
    const x=X(e.x,e.y),y=Y(e.x,e.y);
    if(e.monster!==undefined){diamond(x,y,navy,5);diamond(x,y,'#ef5849',4);box(x-2,y-1,1,2,cream);box(x+1,y-1,1,2,cream)}
    if(e.chest&&!P.chests.includes(e.id))mapChest(x,y)
  }
  const next=find(goal()[2]);
  if(next){
    let u=X(next.x,next.y),v=Y(next.x,next.y)-8+round(sin(time*4));
    diamond(u,v,navy,6);diamond(u,v,gold,5);box(u-1,v-3,2,4,night);box(u-1,v+2,2,1,night)
  }
  let u=X(P.x,P.y),v=Y(P.x,P.y);
  oval(u,v,6,6,navy);oval(u,v,5,5,cream);oval(u,v,4,4,'#108dcb');box(u-1,v-2,3,3,'#a9faff');
  if(mapCursor.show){
    const x=X(mapCursor.x,mapCursor.y),y=Y(mapCursor.x,mapCursor.y);
    for(let i of [-1,1])for(let j of [-1,1]){
      box(x+i*7-2,y+j*7,5,2,navy);box(x+i*7,y+j*7-2,2,5,navy);
      box(x+i*7-2,y+j*7,5,1,white);box(x+i*7,y+j*7-2,1,5,white)
    }
  }
  let yy=b+mh+15;
  oval(a+9,yy,4,4,cream);oval(a+9,yy,3,3,'#219bdb');text('你',a+18,yy);
  diamond(a+44,yy,gold,4);text('委托',a+52,yy);
  diamond(a+91,yy,'#f46b51',4);text('魔物',a+99,yy);
  mapChest(a+138,yy);text('宝箱',a+146,yy);
  if(mw>230)text(mw<265?'点图前往':'点击地图前往',r-5,yy,gold,'right');
  hit(a,b,mw,mh,pt=>{
    if(next&&abs(X(next.x,next.y)-pt.x)<8&&abs(Y(next.x,next.y)-8-pt.y)<8){closeMenu();track();return}
    const marker=entities.find(e=>alive(e)&&(e.monster!==undefined||(e.chest&&!P.chests.includes(e.id)))&&abs(X(e.x,e.y)-pt.x)<=6&&abs(Y(e.x,e.y)-pt.y)<=6);
    if(marker){closeMenu();go(marker.x,marker.y,marker);return}
    const meal=meals.find(([x,y])=>abs(X(x,y)-pt.x)<=6&&abs(Y(x,y)-pt.y)<=6);
    if(meal){const e=find(meal[2]);closeMenu();go(e.x,e.y,e);return}
    const pick=labels.find(t=>abs(t.u-pt.x)<=t.w/2&&abs(t.v-pt.y)<=7);
    const tile=toTile((pt.x-a)/k-OX,(pt.y-b)/k-OY);
    mapSelect(tile.x,tile.y,pick?.label)
  },'atlas')
}
