function turf(){
  // Fine grass variation is baked once, so the same tiles don't shimmer as the camera pans.
  box(0,0,mapWidth,mapHeight,'#79ce58');
  for(let i=0;i<8400;i++){
    let x=n(0,mapWidth),y=n(0,mapHeight);
    oval(x,y,n(3,17),n(1,6),pick(['#72c957','#85d55a','#7cd25a','#8bd85b','#6ec459']))
  }
  for(let i=0;i<28400;i++){
    let x=n(0,mapWidth),y=n(0,mapHeight);
    if(i%5===0)tuft(x,y,herbColors,n(1,3));
    else {box(x,y,n(1,4),1,pick(['#a2e769','#9add5f','#67bd55','#60b74f']));d(x+2,y-1,'#a3e967')}
    if(i%53===0)flower(x,y,pick([2,1,2]),true)
  }
}
function texture(w,h,fn){
  const tile=paint(w,h,fn),p=c.createPattern(tile,'repeat');
  p.setTransform(new DOMMatrix().scale(1/16));return p
}
function walks(){
  const paver=texture(84,56,()=>{
    box(0,0,84,56,'#d1b98f');
    for(let y=0;y<56;y+=7)for(let x=(y%2)*7-14;x<84;x+=14){
      box(x,y,13,6,pick(['#ebe1be','#e5dab8','#eadfbb','#f3e7c2','#e5d7ae']));
      box(x,y,13,1,'#f9eccd');box(x+1,y+5,11,1,'#e1d3ac');
      if(rand()<.3)box(x+n(1,8),y+n(2,4),n(1,3),1,'#d7c49f')
    }
  });
  c.save();c.setTransform(16,0,0,16,OX,OY);
  ribbons(streets,'#43585c',2.3);ribbons(streets,'#d1c9b5',1.95);ribbons(streets,'#797e87');
  c.setLineDash([1.4,1.9]);ribbons(streets.map(([,ps])=>[.09,ps]),'#fff0ba');c.setLineDash([]);
  area(site,null,'#59884b',.7);area(site,null,'#ccc092',.36);
  area(garden,'#61bc5b','#5c9650',.27);
  const edging=[[.66,'#61994e'],[.48,'#819780'],[.32,'#eae4c6'],[.15,'#b6ac93'],[0,paver]];
  for(let [t,ink] of edging)ribbons(roads,ink,t);
  area(rectPts(-5.8,5,5.8,10.1),paver);
  area(rectPts(-2,8,2,12.5),paver);
  area(rectPts(-7.4,-22,-3.65,-18.5),paver);
  for(let j of [-1,1])for(let i=0;i<6;i++)area(rectPts(j*(2.9+i*.49),12.45,j*(3.16+i*.49),15.64),'#f5efcc');
    for(let h of halls)area(h.outline,'#6f985a','#afbb8c',.55);
  c.restore()
}
function canal(){
  const water=texture(128,128,()=>{
    box(0,0,128,128,'#359ccd');
    for(let j=0;j<475;j++){
      box(n(0,126),n(0,126),n(2,15),n(1,4),pick(['#348eca','#30a0c7','#46b6d5','#41a6cd','#48b4d5']))
    }
    for(let j=0;j<140;j++)box(n(0,127),n(0,127),n(2,7),1,pick(['#b5f7e7','#77deeb','#6bd1ed']))
  });
  c.save();c.setTransform(16,0,0,16,OX,OY);
  for(const [t,col] of [[.68,'#476358'],[.54,'#f8edc5'],[.4,'#d8d1aa'],[.27,'#686d6a'],[.16,'#24727f'],[0,'#89e3dd'],[-.18,'#55cbcf'],[-.42,water]]){
    ribbons(streams,col,t);
    const p=pond.map(([x,y])=>[x+(x<11?-1:1)*t/2,y+(y< -12?-1:1)*t/2]);
    area(p,col)
  }
  c.restore();
  for(let i=0;i<145;i++){
    const [w,pts]=pick(streams),j=n(1,pts.length-1),r=rand();
    const x=pts[j-1][0]*r+pts[j][0]*(1-r)+(rand()-.5)*w*.46;
    const y=pts[j-1][1]*r+pts[j][1]*(1-r)+(rand()-.5)*w*.46;
    if(bridgeAt(x,y))continue;
    if(i%2===0)ripples.push([mx(x,y),my(x,y),rand()*4]);
    if(i%6===0){
      let u=gx(x),v=gy(y);
      oval(u,v,5,3,'#257771');oval(u,v-1,5,2,'#74bc4b');box(u-3,v-3,6,1,'#ceef6f');box(u+1,v-1,5,1,'#3ba8b6');
      if(i%4===0)flower(u,v-4,3)
    }
  }
}
function stoneBridge(x,y,name,vertical){
  const u=gx(x),v=gy(y);
  const p=['#30404a','#526069','#86969b','#a9b7b8','#cad1c8','#edeedb','#fff9de'];
  if(!vertical){
    for(let i=-36;i<=36;i++){
      const k=round(6*(1-(i/36)**2));
      box(u+i,v-17-k,1,45,p[1]);box(u+i,v-16-k,1,42,p[2]);
      if(abs(i)<22)box(u+i,v+29-round(11*sqrt(1-i*i/484)),1,round(11*sqrt(1-i*i/484)),'#215068');
      box(u+i,v-14-k,1,32,p[3]);
      box(u+i,v-14-k,1,30,(i+36)%6===0?p[3]:p[5]);box(u+i,v-9-k,1,3,p[4]);
      for(let b of [-11,-2,8])d(u+i,v+b-k,p[4]);
      for(let j of [-15,19]){
        box(u+i,v+j-k,1,5,p[0]);box(u+i,v+j-k,1,3,p[3]);d(u+i,v+j-k,p[6]);
        box(u+i,v+j-6-k,1,3,p[1]);box(u+i,v+j-6-k,1,2,p[4]);d(u+i,v+j-6-k,p[6])
      }
    }
    for(let i=-36;i<=36;i+=12){
      const k=round(6*(1-(i/36)**2));
      for(let j of [-15,19]){
        slab(u+i-2,v+j-10-k,5,14,p);slab(u+i-3,v+j-11-k,7,5,p);oval(u+i,v+j-12-k,2,2,p[5])
      }
    }
  }else{
    slab(u-21,v-24,42,48,p);
    for(let i=-23;i<=22;i+=5){box(u-15,v+i,31,4,p[5]);box(u-15,v+i,31,1,p[6])}
    for(let j of [-19,17]){
      slab(u+j,v-27,4,48,p);
      for(let i=-25;i<=23;i+=12){slab(u+j-1,v+i-8,6,11,p);slab(u+j-2,v+i-10,8,5,p)}
    }
  }
}
function capsule(x,y,r,h){
  const p=new Path2D();
  p.arc(x,y-h,r,PI,2*PI);
  p.arc(x,y+h,r,0,PI);p.closePath();return p
}
// Draw the same four courts and oval on the field and in the travel atlas.
function athletics(small=false){
  c.save();
  // Draw the lines in the long-axis coordinate system of the field.
  c.rotate(-PI/2);
  for(const [left,top,width,height] of courts){
    const x=-top-height,y=left,w=height,h=width;
    c.fillStyle='#966451';c.fillRect(x,y,w,h);
    c.fillStyle='#df7954';c.fillRect(x+.08,y+.08,w-.16,h-.16);
    c.fillStyle='#25987d';c.fillRect(x+.26,y+.42,w-.52,h-.84);
    c.lineWidth=small?.15:.09;c.strokeStyle='#fff4c5';c.strokeRect(x+.26,y+.42,w-.52,h-.84);
    const u=x+w/2,v=y+h/2;
    c.beginPath();c.arc(u,v,.76,0,2*PI);c.stroke();
    c.beginPath();c.moveTo(x+.26,v);c.lineTo(x+w-.26,v);c.stroke();
    if(!small)for(let k of [-1,1]){
      const b=v+k*(h/2-.45);
      c.fillStyle='#459aaa';c.fillRect(u-.88,b,1.76,-k*1.68);c.strokeRect(u-.88,b,1.76,-k*1.68);
      c.beginPath();c.arc(u,b-k*1.68,.86,0,k>0?-PI:PI,k>0);c.stroke();
      c.fillStyle='#41415a';c.fillRect(u-.69,b-.32,1.38,.6);
      c.fillStyle='#f5eedb';c.fillRect(u-.63,b-.29,1.26,.48);
      c.fillStyle='#b54128';c.fillRect(u-.33,b-.1,.66,.42);
      c.beginPath();c.ellipse(u,b+.27,.22,.14,0,0,2*PI);c.stroke()
    }
  }
  const {r,straight:h}=stadium,x=-stadium.y,y=stadium.x;
  const f=(radius,col)=>{c.fillStyle=col;c.fill(capsule(x,y,radius,h))};
  const track=small?'#cf6446':'#d4654a';
  f(r+.23,'#83674b');f(r+.14,'#f2ce91');f(r,track);
  c.strokeStyle='#f9eac4';c.lineWidth=small?.11:.068;
  for(let i=0;i<=5;i+=small?5:1)c.stroke(capsule(x,y,r-i*.29,h));
  f(r-1.5,'#81c864');
  const tx=x-8.4,ty=y-10.6,tw=16.8,th=21.2;
  c.save();c.clip(capsule(x,y,r-1.5,h));
  c.fillStyle='#54b267';c.fillRect(tx,ty,tw,th);
  if(!small){
    for(let i=0;i<14;i+=2){
      c.fillStyle='#60bb64';c.fillRect(tx,ty+th*i/14,tw,th/14)
    }
  }
  c.fillStyle='#56b478';c.beginPath();c.arc(x,ty-.85,5.1,PI,2*PI);c.fill();
  c.lineWidth=.12;c.strokeStyle='#f0facd';c.strokeRect(tx+.28,ty+.25,tw-.56,th-.5);
  c.beginPath();c.moveTo(tx+.28,y);c.lineTo(tx+tw-.28,y);c.stroke();
  c.beginPath();c.arc(x,y,1.85,0,2*PI);c.stroke();
  if(!small)for(let k of [-1,1]){
    let b=y+k*(th/2-.25);
    c.strokeRect(x-4.2,b,8.4,-k*3.4);c.strokeRect(x-2.2,b,4.4,-k*1.35);
    c.beginPath();c.arc(x,b-k*3.4,1.34,0,k>0?-PI:PI,k>0);c.stroke();
    c.fillStyle='#dae4dc';c.fillRect(x-1.15,b-.24,2.3,.48);
    c.fillStyle='#738784';for(let i=0;i<8;i++)c.fillRect(x-1.04+i*.27,b-.16,.19,.31)
  }
  c.restore();
  for(let k of [-1,1]){
    c.fillStyle='#509763';c.fillRect(x+k*(r+.44),k<0?5.8:18,.23,k<0?21:29.6);
    if(!small)for(let i=0;i<6;i++){
      let u=x+k*(r-i*.29);
      c.fillStyle='#ffedbc';c.fillRect(u-.08,y+7,.16,.36);
      c.fillRect(u-.08,y-7,.16,.36)
    }
  }
  c.restore()
}
const paved=new Set();
function bench(x,y){
  const u=gx(x),v=gy(y);
  shadow(u,v+4,17,4);block(x,y);
  for(let i of [-1,1]){
    box(u+i*10-1,v-5,3,13,'#374853');box(u+i*10,v-4,1,12,'#79837e')
  }
  for(let h of [-9,-5,0,3]){
    cut(u-14,v+h,29,4,'#5e3b32',1);box(u-13,v+h,27,2,'#d57946');box(u-12,v+h,25,1,'#ffbf6d');
    for(let j of [-11,11])d(u+j,v+h+1,'#79432b')
  }
}
function lamppost(x,y){
  const u=gx(x),v=gy(y);block(x,y);
  shadow(u+1,v,6,3);
  const l=paint(18,38,()=>{
    box(7,13,4,23,navy);box(8,12,1,21,'#629294');
    for(let i of [32,14]){cut(5,i,8,5,navy,1);box(6,i,6,1,'#e9b968')}
    cut(3,4,12,11,navy,2);box(5,6,8,7,'#ffcb57');box(6,6,6,6,'#fffbad');box(8,5,1,9,'#a06538');
    for(let j=0;j<5;j++)box(7-j,1+j,4+j*2,1,j===2?'#528494':navy);
    box(2,5,14,2,'#345875');box(8,0,2,2,gold)
  });prop(u,v+2,l);
}
function dress(){
  const trees=greens.map((p,i)=>Array.from({length:3},(_,j)=>growTree(i,j%2)));
  const shrubs=greens.map(p=>[bushArt(p,false),bushArt(p,true)]);
  function tree(x,y,t=pick([0,0,1,1,2]),outside=false){
    const a=gx(x),b=gy(y)+7;
    shadow(a+3,b-2,22,7);prop(a,b,pick(trees[t]),b-5);
    if(!outside)block(round(x),round(y))
  }
  function bush(x,y,k=0){
    shadow(gx(x),gy(y)+5,11,3);prop(gx(x),gy(y)+7,shrubs[pick([0,1,3])][k]);block(x,y)
  }
  for(let y=-65;y<=20;y+=1.78)for(let x=-28;x<73;x+=1.84){
    const u=x+rand()*.77,v=y+rand()*.84;
    if(!bounds(u,v)&&!bounds(u-1.35,v)&&!bounds(u+1.35,v)&&!bounds(u,v-2.4)&&!bounds(u,v+1.2)
       &&!nearLine(u,v,streets,1.45)&&!nearLine(u,v,roads,1.8))
      tree(u,v,pick([0,1,2,2,4]),true)
  }
  for(let h of halls)drawHall(h);
  // South gate and the two pavilions.
  let x=gx(0),y=gy(9)+5;
  shadow(x,y,101,9);prop(x,y,entryArch(),y-5);
  block(-6,5,5,5);block(2,5,5,5);
  for(let [u,v,tablet] of [[-5.5,-21,true],[11,-10,false]]){
    shadow(gx(u),gy(v)+3,37,7);
    prop(gx(u),gy(v)+6,belvedere(tablet));block(round(u)-2,v-3,5,4)
  }
  shadow(gx(5),gy(-5.2),32,6);prop(gx(5),gy(-5.2)+5,kiosk());block(3,-7,5,3);
  for(let [a,b] of blooms)cherry(a,b);
  for(let [a,b] of [[-9,-24],[8,-26],[5,-14],[26,-11],[23,-25],[2,-24]])willow(a,b);
  for(let [a,b] of [[-9,5],[-6,5],[-4,-3],[-9,-3],[-8,-7],[-9,-11],[-9,-17],[-10,-21],[-16,-29],[-14,-28],[-6,-27],[-3,-27],[5,-1],[6,1],[9,-1],[12,-2],[11,-6],[21,-9],[24,-25],[25,-22],[26,-8],[31,-3],[46,-3],[45,-33],[40,-33],[18,-33],[14,-33],[11,-33],[7,-33],[34,-33],[29,-33],[45,-45],[45,-48],[45,-51],[42,-55],[46,-55],[47,-57],[60,-9],[60,-12],[61,-26],[32,-1]])tree(a,b);
  for(let x=6;x<=39;x+=2.44)tree(x,-56.35,pick([0,1,2]));
  for(let [u,v,k] of [[-10,0],[-7,-4],[-3,-6,1],[-3,5],[-2,-3],[-9,-14],[-7,-17],[-3,-17],[5,-7,1],[2,-6],[2,-3,1],[2,-14],[13,-7,1],[11,-4],[16,-9,1],[23,-9],[24,-18],[25,-23],[25,-3],[48,-4],[40,-3],[55,-5],[60,-17],[53,-8],[10,-56],[42,-39],[39,-35],[34,-35],[30,-35],[21,-34]])bush(u,v,k);
  for(let [x,y] of [[-7,-2],[-10,-18],[8,-5],[7,-14],[22,-10],[25,-20],[27,-5],[44,-35],[42,-52],[5,-37],[12,-33],[23,-33],[37,-3],[55,-5]])bench(x,y);
  for(let [x,y] of [[-2,4],[2,4],[-2,-5],[2,-9],[-2,-15],[2,-19],[-2,-27],[2,-27],[6,-30],[13,-30],[20,-30],[28,-30],[18,-15],[26,-15],[32,-15],[47,-15],[51,-19],[51,-10],[-7,9],[7,9],[-13,-7],[-13,5],[30,-5]])lamppost(x,y);
  for(let [u,v,j=3,k=2] of [[-10,-6],[-6,-4,1],[-4,-2,2],[-6,2,0],[-3,3,0],[10,-2,3],[3,-2,0],[5,2,1],[3,5,0],[-3,5],[12,-5,2,4],[10,-8],[13,-4,1],[17,-3],[15,-9],[23,-8,0],[23,-9],[26,-8],[24,-12],[7,-14],[13,-13,2],[10,-26],[6,-26],[2,-25],[24,-26],[25,-25],[34,-34,1],[29,-33,1],[32,-35],[43,-38],[42,-52],[17,-27],[19,-2],[9,8],[40,-3],[28,-7],[54,-5],[-10,6],[48,-26]]){
    bed(gx(u),gy(v),42,20,j,k)
  }
  for(let [u,v] of [[-2,-1],[4,1],[8,-3],[-8,-5],[12,-5],[9,-18],[7,-18],[25,-8],[40,-34],[30,-14],[26,-10],[-9,-18]]){
    stone(gx(u),gy(v),5);stone(gx(u)+5,gy(v)+2,3);tuft(gx(u)-7,gy(v)+3)
  }
  for(let side of [-1,1]){
    for(let h of [1.6,-3.3,-8.4,-13.4,-18.8,-24.1])bed(gx(side*2.2),gy(h),16,23,side<0?2:3,1)
  }
  for(let [x,y] of [[-21,-45],[57,-33],[39,6],[33,8],[54,4],[23,5],[11,7],[62,-37],[60,7],[-22,11]]){
    const l=scenery.length;cherry(x,y);scenery[l].z=mapHeight*2;
  }
  for(const [x,y] of busStops){
    const stop=paint(22,37,()=>{
      box(9,14,4,22,'#344161');box(10,15,2,19,'#bbc1c0');
      cut(0,0,22,22,'#1b3a5e',3);cut(1,1,20,20,'#fff3d8',3);cut(2,2,18,18,'#267eae',2);
      cut(5,5,12,10,'#fff8d6',1);box(6,6,10,5,'#22466c');box(10,6,1,5,'#fff8d6');
      for(let i of [6,14]){box(i,13,2,2,'#ffbc56');box(i,15,2,2,cream)}
    });prop(gx(x),gy(y),stop,gy(y)+65)
  }
}
function generate(){
  seed=3941;on(fixed);turf();walks();canal();
  c.save();c.setTransform(16,0,0,16,OX,OY);athletics();c.restore();
  for(const b of bridges)stoneBridge(...b);
  fieldDetails();
  for(let y=-59;y<14;y++)for(let x=-23;x<65;x++){
    if(!bounds(x,y))continue;
    if(terrainBlocks(x,y))block(x,y);
    else if(nearLine(x,y,roads,.1)||bridgeAt(x,y))paved.add(grid(x,y))
  }
  dress();
  for(let col of [8,16,24,32,40]){
    const lamp=paint(39,51,()=>{
      const a=19,b=50;
      box(a-2,b-41,5,41,'#234556');box(a-1,b-39,2,37,'#91a5a2');
      cut(a-18,b-50,37,18,navy,3);cut(a-16,b-48,33,14,'#758da1',2);
      for(let i=0;i<5;i++)for(let j=0;j<2;j++){
        box(a-14+i*6,b-47+j*6,5,5,'#36577a');box(a-14+i*6,b-47+j*6,4,4,'#fff0b9');
        box(a-14+i*6,b-47+j*6,4,1,'#fffdee')
      }
    });
    prop(gx(col),gy(-55.72),lamp);block(col,-56)
  }
  const ink=()=>{for(const draw of plaques)draw()};
  document.fonts.load('12px Bell','上海市高桥中学').then(ink,ink);
  scenery.sort((a,b)=>a.z-b.z)
}
function fieldDetails(){
  const y=gy(stadium.y),x=gx(stadium.x);
  for(let side of [-1,1]){
    const a=round(x+side*10.32*16);
    box(a-1,y-20,5,40,'#324858');box(a,y-19,3,38,'#fff4d8');
    for(let k=0;k<4;k++)box(a+1,y-18+k*10,2,6,'#da684c');
    let fx=x+side*8.3*16;
    for(let i=0;i<5;i++){
      const fy=round(y+side*(8.6+i*.29)*16);
      box(fx,fy,2,5,'#fff2d8');box(fx+8,fy,4,1,'#ffd398');
    }
  }
  for(let [left,top,width,height] of courts){
    let v=gy(top+height/2);
    for(let h of [-1,1]){
      const u=gx(left+width/2+h*3.71);
      box(u-3,v-9,7,17,'#263d59');box(u-2,v-8,5,15,'#e7f6df');
      oval(u-h*4,v,5,5,'#8b4132');oval(u-h*4,v,4,4,'#ed7036');oval(u-h*4,v,3,3,'#fff5d0');oval(u-h*4,v,2,2,'#558896')
    }
  }
}
