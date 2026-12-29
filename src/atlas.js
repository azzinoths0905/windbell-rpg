// Label anchors are separate from the destination doors. Both use campus tiles.
let mapCursor=null,planImage=null;
const mapLabels=[
  [-1,-16.1,'实验楼',null,-1,-13],[15,-18,'求是楼',null,16,-13],[38,-9,'综合楼',null,38,-5],
  [45,.4,'篮球场',null,46,2],[22,-6.2,'御碑亭','well'],[-8,-3.2,'西校门',null,-6,0],
  [10,10.7,'岛亭','isle'],[21.8,8.8,'行政楼',null,16,8],[4.6,22.5,'南大楼',null,8,24],
  [45.2,29,'田径场',null,45,28],[22.5,39.5,'体育馆','shop'],
  [11,56.7,'宿舍',null,11,59],[23.1,56.2,'宿舍',null,23,59]
];
function openMap(){
  stop();mode='map';resize();menu='';toastT=0;mapCursor={x:P.x,y:P.y,show:false};cue('ok')
}
function mapKey(j){
  const x=clamp(mapCursor.x+dirs[j][0],-12,58),y=clamp(mapCursor.y+dirs[j][1],-21,63);
  const u=mx(x,y)-OX+atlasBox.left,v=my(x,y)-OY+atlasBox.top;
  if(u>16&&u<atlasBox.w-16&&v>16&&v<atlasBox.h-16)mapCursor={x,y,show:true}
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
  if(hall){go(round(hall.front[0]),ceil(hall.front[1]+.5));return}
  if(x!==P.x||y!==P.y)go(x,y)
}
function mapChest(x,y){
  cut(x-4,y-3,9,7,'#633733',1);box(x-3,y-2,7,5,'#e48630');box(x-3,y,7,1,'#4f382c');box(x-1,y-1,3,3,gold)
}
const atlasBox={w:1512,h:1548,left:286,top:532};
function atlasBase(w,h,k){
  return paint(w,h,()=>{
    box(0,0,w,h,'#457957');
    for(let i=0;i<w*h/50;i++){
      let x=hash(i,71)*w,y=hash(i,72)*h;
      oval(x,y,4,4,'#326b51');oval(x,y-1,3,3,i%3?'#58974d':'#4a8d59');d(x-1,y-3,'#96bf61')
    }
    c.save();c.translate(k*atlasBox.left,k*atlasBox.top);c.transform(16*k,-5*k,5*k,16*k,0,0);
    ribbons(streets,'#cfcbab',1.5);ribbons(streets,'#8c989e');
    c.setLineDash([1.2,1.2]);ribbons(streets.map(([,pts])=>[.19,pts]),'#eee5c4');c.setLineDash([]);
    area(site,'#bbd779','#275e4b',.93);area(site,null,'#eedb89',.42);
    area(garden,'#64ac6c');
    ribbons(roads,'#a99d78',.5);ribbons(roads,'#fff2cf');
    ribbons(streams,'#418693',.6);area(pond,'#45b6d3','#418693',.7);
    ribbons(streams,'#45b6d3');
    athletics(true);
    for(let hall of halls){
      const roof=hall.outline,edge=hall.service==='shop'?'#39877f':'#36628a';
      area(roof.map(([x,y])=>[x,y+.7]),'#fff2cb','#775947',.38);
      area(roof,edge,'#1a435f',.23);
      c.save();c.clip(trace(roof,true));
      for(let i=-24;i<=61;i++){
        c.fillStyle='rgba(178,226,240,.28)';c.fillRect(-9,i,72,.24)
      }
      c.restore()
    }
    for(let [x,y,,alongY] of bridges){
      c.save();c.translate(x,y);if(alongY)c.rotate(PI/2);
      area(rectPts(-1.8,-.98,1.8,.98),'#fff5da','#694a37',.48);
      ribbons([[.19,[[-1.85,-.65],[1.85,-.65]]],[.19,[[-1.85,.65],[1.85,.65]]]],'#c59058');
      c.restore()
    }
    for(let [x,y] of [[22,-5],[11,10]]){
      area([[x-2,y-1],[x,y-2],[x+2,y-1],[x+2,y+1],[x,y+2],[x-2,y+1]],'#33618a','#fbebbc',.48)
    }
    area(rectPts(-9,-3.7,-4,-1.9),'#37587b','#faf3dc',.48);
    for(let [x,y] of blooms){
      c.fillStyle='#bb6177';c.beginPath();c.arc(x,y,.94,0,PI*2);c.fill();
      c.fillStyle='#ffb4bd';c.beginPath();c.arc(x,y-.3,.81,0,PI*2);c.fill()
    }
    c.restore()
  })
}
function atlasLayout(){
  const k=min((U-30)/atlasBox.w,(V-73)/atlasBox.h,.32);
  let mw=round(atlasBox.w*k),mh=round(atlasBox.h*k),a=midX-floor(mw/2),b=midY-floor(mh/2);
  const X=(x,y)=>round(a+(mx(x,y)-OX+atlasBox.left)*k);
  const Y=(x,y)=>round(b+(my(x,y)-OY+atlasBox.top)*k);
  return {a,b,k,mw,mh,X,Y}
}
function mapHUD(){
  const {a,b,k,mw,mh,X,Y}=atlasLayout(),r=a+mw;
  box(0,0,U,V,'#10162994');frame(a-9,b-33,mw+18,mh+65);
  ico('map',a+12,b-15);text('高桥中学 · 校园图',midX,b-15,gold,'center');ico('close',r-8,b-15);
  hit(r-24,b-32,31,31,closeMenu,'close');
  cut(a-2,b-2,mw+4,mh+4,'#a0ab8d',2);
  if(!planImage||planImage.width!==mw||planImage.height!==mh)planImage=atlasBase(mw,mh,k);
  c.drawImage(planImage,a,b);
  // Outside streets give the map its bearings.
  function streetName(name,x,y,angle){
    c.save();c.translate(X(x,y),Y(x,y));c.rotate(angle);
    text(name,0,0,'#ffefc5','center');c.restore()
  }
  streetName('季景北路',-8,34,1.065);
  streetName('学后街',60,10,1.267);
  for(const [x,y] of busStops){
    let u=X(x,y),v=Y(x,y);
    cut(u-5,v-6,10,12,'#f6ffdb',2);cut(u-4,v-5,8,10,'#267eae',1);
    box(u-3,v-3,6,3,white);box(u-3,v+1,2,1,cream);box(u+1,v+1,2,1,cream)
  }
  const labels=[];
  for(let label of mapLabels){
    const [x,y,t]=label,u=X(x,y),v=Y(x,y),w=tw(t)+5;
    if(mh<260&&['篮球场','西校门','行政楼'].includes(t))continue;
    labels.push({u,v,w,label});
    cut(u-floor(w/2),v-7,w,14,'#173548e5',2);text(t,u,v,white,'center')
  }
  const meals=[[6,5,'moon'],[10,40,'inn']];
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
    const tile=toTile((pt.x-a)/k-atlasBox.left,(pt.y-b)/k-atlasBox.top);
    mapSelect(tile.x,tile.y,pick?.label)
  },'atlas')
}
