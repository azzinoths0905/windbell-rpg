function turf(){
  // Fine grass variation is baked once, so the same tiles don't shimmer as the camera pans.
  box(0,0,mapWidth,mapHeight,'#79ce58');
  for(let i=0;i<19300;i++){
    let x=n(0,mapWidth),y=n(0,mapHeight);
    oval(x,y,n(3,17),n(1,6),pick(['#72c957','#85d55a','#7cd25a','#8bd85b','#6ec459']))
  }
  for(let i=0;i<219300;i++){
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
  // The gate is on the western approach. Widen only the forecourt.
  area(rectPts(-8.9,-5,-5.3,-1.5),paver);
  area([[-9,-1.7],[-4,-1.7],[-1,-1.15],[4,-1.15],[4,1.22],[-9,1.45]],paver);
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
    const p=pond.map(([x,y])=>[x+(x<12?-1:1)*t/2,y+(y<11?-1:1)*t/2]);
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
  for(const [x,y,w,h] of courts){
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
  const {x,y,r,straight:h}=stadium;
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
function generate(){
  seed=3941;
  const plane=layer(mapWidth,mapHeight);on(plane);turf();walks();canal();
  c.save();c.setTransform(16,0,0,16,OX,OY);athletics();c.restore();
  for(const b of bridges)stoneBridge(...b);
  on(fixed);box(0,0,mapWidth,mapHeight,'#57934a');
  c.save();c.translate(OX,OY);c.transform(1,-5/16,5/16,1,0,0);c.drawImage(plane,-OX,-OY);c.restore();
  plane.width=1;
  for(let y=-23;y<65;y++)for(let x=-13;x<60;x++){
    if(!bounds(x,y))continue;
    if(terrainBlocks(x,y))block(x,y);
    else if(nearLine(x,y,roads,.1)||bridgeAt(x,y))paved.add(grid(x,y))
  }
  dressing();
  const ink=()=>{for(const draw of plaques)draw()};
  document.fonts.load('12px Bell','上海市高桥中学').then(ink,ink);
  scenery.sort((a,b)=>a.z-b.z)
}
function dressing(){
  const trees=greens.map((p,i)=>Array.from({length:3},(_,j)=>growTree(i,j%2)));
  const bushes=greens.map(p=>[bushArt(p,false),bushArt(p,true)]);
  function tree(x,y,t=pick([0,0,1,1,2]),outside=false){
    let a=mx(x,y),b=my(x,y)+7;
    shadow(a+3,b-2,22,7);prop(a,b,pick(trees[t]),b-5);
    if(!outside)block(round(x),round(y))
  }
  function bush(x,y,k=0){
    shadow(mx(x,y),my(x,y)+5,11,3);prop(mx(x,y),my(x,y)+7,bushes[pick([0,1,3])][k]);
    block(x,y)
  }
  // Trees soften the outside edge without changing the asymmetric site boundary.
  for(let y=-47;y<=86;y+=1.86)for(let x=-38;x<90;x+=1.91){
    const u=x+rand()*.75,v=y+rand()*.82;
    if(!bounds(u,v)&&!bounds(u-1.55,v)&&!bounds(u+1.55,v)&&!bounds(u,v-2.4)&&!bounds(u,v+1.5)
       &&!nearLine(u,v,streets,1.4)&&!nearLine(u,v,roads,1))
      tree(u,v,pick([0,1,2,2,4]),true)
  }
  for(const [x,y] of busStops){
    const stop=paint(22,37,()=>{
      box(9,14,4,22,'#344161');box(10,15,2,19,'#bbc1c0');
      cut(0,0,22,22,'#1b3a5e',3);cut(1,1,20,20,'#fff3d8',3);cut(2,2,18,18,'#267eae',2);
      cut(5,5,12,10,'#fff8d6',1);box(6,6,10,5,'#22466c');box(10,6,1,5,'#fff8d6');
      for(let i of [6,14]){box(i,13,2,2,'#ffbc56');box(i,15,2,2,cream)}
    });
    prop(mx(x,y),my(x,y),stop,my(x,y)+57)
  }
  for(let h of halls)drawHall(h);
  // Entry portico above the west approach.
  let x=mx(-6.6,-2.25),y=my(-6.6,-2.25)+6;
  shadow(x,y,101,9);prop(x,y,entryArch(),y-5);
  block(-11,-5,3,4);block(-5,-5,4,3);
  for(let [u,v,tablet] of [[22,-4,true],[11,11,false]]){
    shadow(mx(u,v),my(u,v)+3,37,7);
    prop(mx(u,v),my(u,v)+6,belvedere(tablet));block(u-2,v-3,5,4)
  }
  shadow(mx(6,5),my(6,5)+3,32,6);
  prop(mx(6,5),my(6,5)+6,kiosk());block(4,4,5,2);
  for(let [a,b] of blooms)cherry(a,b);
  for(let [a,b] of [[27,-7],[26,6],[8,12],[18,25],[25,-2],[56,12]])willow(a,b);
  for(let [a,b] of [[-6,-9],[-5,-7],[-3,-6],[0,-6],[2,-9],[-4,3],[8,-9],[11,-7],[9,-3],[17,-8],[24,-10],[28,-15],[29,-18],[31,-16],[31,-14],[9,5],[6,12],[9,22],[14,24],[22,26],[33,32],[32,20],[33,17],[32,11],[35,7],[56,17],[57,20],[57,24],[57,28],[57,31],[51,42],[32,39],[37,40],[29,37],[29,44],[13,60],[26,60]])tree(a,b);
  for(let [u,v,j] of [[-11,2,1],[-6,2],[-1,-2],[-2,2],[2,-2],[5,-2,1],[7,2,1],[9,3],[13,6],[18,-5],[19,-2],[24,-8,1],[24,-2],[27,-4],[9,-5],[7,-6],[14,22],[21,25],[24,26],[33,9],[34,13],[33,27],[35,37],[39,40,1],[56,10],[55,36],[54,42],[24,51,1],[15,57]])bush(u,v,j);
  for(let [u,v,j=3,k=2] of [[-10,-2],[-1,-3,1],[-4,2,2],[-6,2,0],[-1,2,0],[10,28,3],[3,-2,0],[1,2],[5,2,0],[9,-2],[4,-8,2,4],[10,-9],[12,-4,1],[17,-4],[18,-2],[23,-2,0],[23,-9],[26,-8],[27,5],[10,6],[13,3,2],[17,2],[8,23,1],[13,26],[21,22],[25,25],[34,17,1],[33,21,1],[38,38],[44,43],[51,42],[56,35,1],[19,51],[9,51],[26,60],[28,42]]){
    bed(mx(u,v),my(u,v),34,18,j,k)
  }
  for(let [u,v] of [[-2,1],[1,-2],[8,2],[11,-5],[17,2],[24,-9],[25,-3],[21,26],[13,24],[33,10],[32,25],[36,37],[57,9],[53,41],[11,60]]){
    stone(mx(u,v),my(u,v),5);stone(mx(u,v)+5,my(u,v)+2,3);tuft(mx(u,v)-7,my(u,v)+3)
  }
}
