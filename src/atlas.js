// Schematic coordinates, independent of the size of the on-screen art.
let mapCursor=null;
const mapLabels=[
  [-8,-9,'实验楼'],[5,-10,'求是楼'],[18,-10,'综合楼'],[31,-7,'篮球场'],
  [-6,-2,'西校门'],[9,-2,'御碑亭','well'],[-8,5,'点心摊','moon'],[3,6,'岛亭','isle'],[9,6,'行政楼'],
  [-1,14,'南大楼'],[10,14,'教学楼'],[-1,24,'食堂','inn'],[10,24,'体育馆','shop'],[5,30,'宿舍区'],
  [29,9,'田径场']
];
function openMap(){
  stop();mode='map';menu='';toastT=0;mapCursor={x:P.x,y:P.y,show:false};cue('ok')
}
function mapKey(j){
  mapCursor.x=clamp(mapCursor.x+dirs[j][0],-13,40);
  mapCursor.y=clamp(mapCursor.y+dirs[j][1],-15,32);mapCursor.show=true
}
function mapSelect(x=mapCursor.x,y=mapCursor.y,landmark=false){
  closeMenu();
  const tgt=!landmark&&entities.find(e=>alive(e)&&e.x===x&&e.y===y);
  if(tgt){go(x,y,tgt);return}
  for(let [u,v,name,id] of mapLabels){
    if(u===x&&v===y){
      if(id)go(u,v,find(id));
      else if(name==='西校门')go(0,0);
      else if(name==='田径场')go(u,v+3);
      else go(u,v+1);
      return
    }
  }
  if(x===P.x&&y===P.y)return;
  go(x,y)
}
function mapChest(x,y){
  cut(x-4,y-3,9,7,'#633733',1);box(x-3,y-2,7,5,'#e48630');box(x-3,y,7,1,'#4f382c');box(x-1,y-1,3,3,gold)
}
function mapHUD(){
  const sx=min((U-38)/56,7.2),sy=min((V-78)/50,6.55),mw=round(56*sx),mh=round(50*sy);
  let a=midX-floor(mw/2),b=midY-floor(mh/2),r=a+mw;
  let X=x=>round(a+(x+15)*sx),Y=y=>round(b+(y+16.5)*sy);
  box(0,0,U,V,'#10162982');frame(a-9,b-35,mw+18,mh+69);
  ico('map',a+12,b-16);text('高桥中学 · 校园图',midX,b-16,gold,'center');ico('close',r-8,b-16);
  hit(r-24,b-34,31,31,closeMenu,'close');
  cut(a-2,b-2,mw+4,mh+4,'#a0ab8d',2);
  box(a,b,mw,mh,'#517e58');
  c.save();c.beginPath();c.rect(a,b,mw,mh);c.clip();
  function rect(x,y,w,h,ink){box(X(x),Y(y),X(x+w)-X(x),Y(y+h)-Y(y),ink)}
  for(let y=-17;y<=33;y++){
    const l=y<10?-13:-7,f=y<23?40:18;
    for(let x=l;x<=f;x++)if(bounds(x,y))rect(x-.5,y-.5,1,1,hash(x,y)<.7?'#accf70':'#a6c86b')
  }
  for(let i=0;i<1550;i++){
    let x=hash(i,71)*56-15,y=hash(i,72)*50-16.5;
    if(!bounds(x,y)||i%12===0){
      oval(X(x),Y(y),3,3,'#327058');oval(X(x),Y(y)-1,2,2,'#58974d');d(X(x),Y(y)-3,'#9dc958')
    }
  }
  for(let [x,y,u,v,d] of paths)rect(x-d/32,y-d/32,u-x+d/16,v-y+d/16,'#f4e5be');
  for(let [x,y,u,v] of waterways){
    rect(x-.6,y-.6,u-x+1.2,v-y+1.2,'#42727a');rect(x-.5,y-.5,u-x+1,v-y+1,'#45acc9')
  }
  for(let [x,y,t,vert] of bridges){
    let w=vert?1.7:4.2,h=vert?3.5:1.5;
    rect(x-w/2,y-h/2,w,h,'#a67344');rect(x-w/2+.2,y-h/2+.2,w-.4,h-.4,cream)
  }
  // A miniature track, pitches and building footprints.
  for(let i=0;i<4;i++){
    let u=24+i*4.5;
    rect(u-2,-11,4,8,'#d26347');rect(u-1.8,-10.6,3.6,7,'#398f77');box(X(u-1.8),Y(-7),round(3.6*sx),1,cream)
  }
  for(let [d,col] of [[0,'#975746'],[.25,'#e1714e'],[1.5,'#f9e6b9'],[1.7,'#559e59']]){
    for(let y of [4.5,13.5])oval(X(29),Y(y),(5.6-d)*sx,(5.6-d)*sy,col);
    rect(29-5.6+d,4.5,11.2-2*d,9,col)
  }
  for(let i of [-1,1]){
    box(X(29+3*i),Y(4),1,Y(14)-Y(4),cream);
    box(X(26),Y(9+i*5),X(32)-X(26),1,cream)
  }
  box(X(26),Y(9),X(32)-X(26),1,cream);
  for(let [x,y,w] of [...halls,[-6,-2,11],[9,-2,5],[3,6,4],[-8,5,4]]){
    let u=X(x-w/2),v=Y(y-2.7),width=round(w*sx);
    cut(u,v+2,width,round(3*sy),'#614c48',2);box(u+1,v+1,width-2,round(3*sy)-2,'#fcf2d8');
    cut(u-1,v,width+2,round(1.8*sy),x===-8&&y===5?'#cb6442':'#2c597a',2);box(u+2,v+2,width-4,2,'#6eabc4')
  }
  for(let [x,y] of [[3,-3],[-10,3],[20,10],[8,28],[35,-12]]){
    oval(X(x),Y(y),4,4,'#aa5370');oval(X(x),Y(y)-2,4,3,'#f38ba0');box(X(x)-2,Y(y)-4,4,1,'#ffd3be')
  }
  const labels=[];
  for(let [x,y,label] of mapLabels){
    if(sy<4.25&&['行政楼','岛亭','教学楼','篮球场'].includes(label))continue;
    let u=X(x),v=Y(y-1);
    if(label==='田径场')v=Y(12.6);
    if(label==='行政楼')u=X(10.7);
    if(label==='岛亭')u=X(2.2);
    if(label==='宿舍区')v=Y(30.4);
    if(label==='实验楼')v=Y(-10.5);
    const w=tw(label)+6;
    labels.push({x,y,u,v,w});
    cut(u-floor(w/2),v-7,w,14,'#1d3946e8',2);text(label,u,v,white,'center')
  }
  for(let e of entities)if(alive(e)){
    const x=X(e.x),y=Y(e.y);
    if(e.monster!==undefined){diamond(x,y,navy,5);diamond(x,y,'#ee5646',4);box(x-2,y-1,1,2,cream);box(x+1,y-1,1,2,cream)}
    if(e.chest&&!P.chests.includes(e.id))mapChest(x,y)
  }
  const next=find(goal()[2]);
  if(next){
    let u=X(next.x),v=Y(next.y)-8+round(sin(time*4));
    diamond(u,v,navy,6);diamond(u,v,gold,5);box(u-1,v-3,2,4,night);box(u-1,v+2,2,1,night)
  }
  let u=X(P.x),v=Y(P.y);
  oval(u,v,6,6,navy);oval(u,v,5,5,cream);oval(u,v,4,4,'#108dcb');box(u-1,v-2,3,3,'#a9faff');
  if(mapCursor.show){
    const x=X(mapCursor.x),y=Y(mapCursor.y);
    for(let i of [-1,1])for(let j of [-1,1]){
      box(x+i*7-2,y+j*7,5,2,navy);box(x+i*7,y+j*7-2,2,5,navy);
      box(x+i*7-2,y+j*7,5,1,white);box(x+i*7,y+j*7-2,1,5,white)
    }
  }
  c.restore();
  let yy=b+mh+15;
  oval(a+9,yy,4,4,cream);oval(a+9,yy,3,3,'#219bdb');text('你',a+18,yy);
  diamond(a+44,yy,gold,4);text('委托',a+52,yy);
  diamond(a+91,yy,'#f46b51',4);text('魔物',a+99,yy);
  mapChest(a+138,yy);text('宝箱',a+146,yy);
  text(mw<265?'点图前往':'点击地图前往',r-5,yy,gold,'right');
  hit(a,b,mw,mh,pt=>{
    // The yellow pin floats above the target. Its tip may be several tiles away on a phone.
    if(next&&abs(X(next.x)-pt.x)<8&&abs(Y(next.y)-8-pt.y)<8){closeMenu();track();return}
    const marker=entities.find(e=>alive(e)&&(e.monster!==undefined||(e.chest&&!P.chests.includes(e.id)))&&abs(X(e.x)-pt.x)<=6&&abs(Y(e.y)-pt.y)<=6);
    if(marker){closeMenu();go(marker.x,marker.y,marker);return}
    const label=labels.find(t=>abs(t.u-pt.x)<=t.w/2&&abs(t.v-pt.y)<=7);
    if(label)mapSelect(label.x,label.y,true);
    else mapSelect(round((pt.x-a)/sx-15),round((pt.y-b)/sy-16.5))
  },'atlas')
}
