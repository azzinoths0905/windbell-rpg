// Coordinates are game tiles. The atlas uses these same public landmarks and paths.
const halls=[
  [-8,-9,9,3,'实验楼'],[5,-10,15,4,'求是楼',true],[18,-10,7,3,'综合楼'],
  [9,6,6,2,'行政楼'],[-1,14,8,3,'南大楼'],[10,14,7,3,'教学楼'],
  [-1,24,8,3,'食堂'],[10,24,8,3,'体育馆',true],
  [-1,31,8,3,'宿舍'],[10,31,8,3,'宿舍']
];
const paths=[
  [-13,0,20,0,36],[-10,-7,21,-7,24],[-8,-9,-8,-6,21],[5,-10,5,-7,22],[18,-10,18,-7,20],
  [0,-7,0,8,27],[5,-7,5,27,26],[-6,-4,-6,7,32],[-6,7,-3,7,17],[-5,9,18,9,23],
  [-6,6,-6,26,18],[-6,15,18,15,19],[-5,19,18,19,20],[17,-10,17,25,28],
  [-6,26,17,26,22],[5,22,5,32,23],[-5,32,15,32,20],[17,-2,39,-2,18],
  [17,21,40,21,19],[39,-2,39,21,17],[20,0,20,18,16],
  [9,0,9,-3,20],[-4,4,-1,4,19],[10,6,10,8,19]
];
const waterways=[[13,-9,15,8],[1,3,4,8],[3,8,15,8],[-2,17,15,18]];
const bridges=[[14,0,'清溪桥',0],[14,8,'越秀桥',0],[5,8,'存心桥',1],[5,17.5,'宝界桥',1]];
function turf(){
  // Fine grass variation is baked once, so the same tiles don't shimmer as the camera pans.
  box(0,0,mapWidth,mapHeight,'#79ce58');
  for(let i=0;i<9600;i++){
    let x=n(0,mapWidth),y=n(0,mapHeight);
    oval(x,y,n(3,17),n(1,6),pick(['#72c957','#85d55a','#7cd25a','#8bd85b','#6ec459']))
  }
  for(let i=0;i<29600;i++){
    let x=n(0,mapWidth),y=n(0,mapHeight);
    if(i%5===0)tuft(x,y,herbColors,n(1,3));
    else {box(x,y,n(1,4),1,pick(['#a2e769','#9add5f','#67bd55','#60b74f']));d(x+2,y-1,'#a3e967')}
    if(i%53===0)flower(x,y,pick([2,1,2]),true)
  }
}
function walks(){
  const flag=new Path2D();
  for(let [a,b,e,f,r] of paths){
    const w=(e-a)*16+r,h=(f-b)*16+r;
    flag.rect(round(mx(a)-r/2),round(my(b)-r/2),w,h)
  }
  flag.rect(mx(-11),my(-2),178,74);
  flag.rect(mx(0),my(-1.5),122,47);
  for(let [x,y,w] of halls)flag.rect(mx(x)-w*8,my(y)-8,w*16,34);
  for(let [t,col] of [[11,'#519753'],[8,'#a1b784'],[6,'#7e8e80'],[4,'#ece8c1']]){
    c.lineWidth=t;c.strokeStyle=col;c.lineJoin='round';c.stroke(flag)
  }
  c.save();c.clip(flag);box(0,0,mapWidth,mapHeight,'#dac598');
  const p=['#ebe1be','#e5dab8','#eadfbb','#f3e7c2','#e5d7ae'];
  for(let y=my(-15);y<my(34);y+=7){
    for(let x=mx(-18)+((y%2)*7);x<mx(44);x+=14){
      box(x,y,13,6,pick(p));box(x,y,13,1,'#f7edce');box(x+1,y+5,11,1,'#e1d3ac');
      if(rand()<.3)box(x+n(1,8),y+n(2,4),n(1,3),1,'#d7c49f')
    }
  }
  c.restore()
}
function canal(){
  const channel=new Path2D();
  for(let [x,y,u,v] of waterways){
    channel.rect(mx(x)-8,my(y)-8,(u-x+1)*16,(v-y+1)*16);
    block(x,y,u-x+1,v-y+1)
  }
  c.lineJoin='round';
  for(let [t,col] of [[12,'#639653'],[10,'#476358'],[8,'#f8edc5'],[6,'#d8d1aa'],[4,'#878d79']]){
    c.lineWidth=t;c.strokeStyle=col;c.stroke(channel)
  }
  c.save();c.clip(channel);
  box(0,0,mapWidth,mapHeight,'#338ec2');
  for(let [a,b,u,v] of waterways){
    for(let j=0;j<120*(u-a+v-b);j++){
      let x=n(mx(a)-7,mx(u)+7),y=n(my(b)-8,my(v)+8);
      box(x,y,n(3,17),n(1,4),pick(['#348eca','#30a0c7','#46b6d5','#41a6cd','#48b4d5']))
    }
  }
  for(let [t,col] of [[19,'#4fc8d5'],[13,'#78dfd8'],[11,'#bfefe1'],[9,'#286e7c'],[6,'#6c6960'],[4,'#a6a48c'],[2,'#656053']]){
    c.lineWidth=t;c.strokeStyle=col;c.stroke(channel)
  }
  for(let [a,b,u,v] of waterways){
    for(let j=0;j<11*(u-a+v-b);j++){
      let x=n(mx(a)+2,mx(u)-2),y=n(my(b),my(v));
      box(x,y,n(2,7),1,pick(['#b5f7e7','#77deeb','#6bd1ed']));
      if(bridges.some(([tx,ty])=>abs(mx(tx)-x)<37&&abs(my(ty)-y)<38))continue;
      if(j%5===0)ripples.push([x,y,rand()*4]);
      if(j%11===0){
        oval(x,y,5,3,'#257771');oval(x,y-1,5,2,'#74bc4b');box(x-3,y-3,6,1,'#ceef6f');box(x+1,y-1,5,1,'#3ba8b6');
        if(j%3===0)flower(x-1,y-4,3)
      }
    }
  }
  c.restore()
}
function stoneBridge(x,y,name,vertical){
  const u=mx(x),v=my(y);
  const p=['#30404a','#526069','#86969b','#a9b7b8','#cad1c8','#edeedb','#fff9de'];
  // The deck creates a narrow crossing without opening adjacent water tiles.
  if(vertical){
    for(let i=-1;i<=1;i++)for(let j=floor(y);j<=ceil(y);j++)blocked.delete(grid(x+i,j))
  }else for(let i=-2;i<=2;i++)blocked.delete(grid(x+i,y));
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
function athletics(){
  const x=mx(29),y=my(9),h=73;
  // 4 campus courts north of the oval.
  for(let i=0;i<4;i++){
    let u=mx(24+i*4.5),v=my(-7);
    box(u-34,v-62,68,125,'#506e78');box(u-33,v-61,66,122,'#da7e54');box(u-31,v-58,62,116,'#ffefcf');box(u-30,v-57,60,114,'#25987d');
    box(u-31,v,62,1,cream);oval(u,v,9,9,cream);oval(u,v,8,8,'#229376');
    for(let k of [-1,1]){
      let a=v+k*36;
      oval(u,a,9,9,cream);oval(u,a,8,8,'#25987d');
      box(u-10,k<0?v-57:a,21,22,cream);box(u-9,k<0?v-57:a+1,19,21,'#429aa9');
      let yy=v+k*56;
      box(u-2,yy-16,4,17,'#234663');slab(u-10,yy-21,21,12);box(u-4,yy-16,9,7,'#e65b36');box(u-3,yy-15,7,5,cream);oval(u,yy-10,4,2,'#ac3833');oval(u,yy-10,3,1,'#f3ad67')
    }
  }
  for(let i=-158;i<=158;i++){
    let q=max(0,abs(i)-h);
    let r=round(sqrt(max(0,85*85-q*q)));
    box(x-r-2,y+i,2*r+5,1,'#a85440');box(x-r,y+i,2*r+1,1,i%2?'#d96951':'#dd7250');
    for(let j=0;j<=5;j++){
      let a=85-j*6;
      if(q>a)continue;
      let b=round(sqrt(a*a-q*q)),l=max(1,b-round(sqrt(max(0,(a-1)**2-q*q))));
      if(q===a)box(x-ceil(sqrt(a)),y+i,ceil(sqrt(a))*2+1,1,'#f9e6cb');
      else {box(x-b,y+i,l,1,'#f9e6cb');box(x+b-l+1,y+i,l,1,'#f9e6cb')}
    }
    if(q<54){
      let g=round(sqrt(54*54-q*q));
      box(x-g,y+i,g*2+1,1,(i+162)%24<12?'#55b55c':'#62bf65')
    }
  }
  const fieldLine='#f3f6cb';
  for(let k of [-1,1]){
    box(x-48,y+k*84,97,2,fieldLine);box(x+k*48,y-84,2,169,fieldLine);
    box(x-25,y+k*63,51,2,fieldLine);
    for(let j of [-25,25])box(x+j,k===1?y+63:y-84,2,22,fieldLine);
    box(x-10,y+k*84-3,21,5,'#e6efe0');box(x-8,y+k*84-2,17,3,'#74999e');
    for(let l=-8;l<10;l+=3)box(x+l,y+k*84-3,1,5,'#e3ece5')
  }
  oval(x,y,16,16,fieldLine);oval(x,y,14,14,'#5bb759');box(x-48,y,98,2,fieldLine);oval(x,y,2,2,fieldLine);
  for(let j of [-1,1]){
    for(let i=0;i<5;i++){let u=x+j*(57+i*6);box(u-2,y+54,5,2,cream);box(u-2,y-57,5,1,cream)}
    for(let i=0;i<6;i++){
      let u=x+j*114,v=y-76+i*29;
      cut(u-6,v,12,19,'#875941',2);box(u-5,v,10,17,'#c79060');box(u-4,v+2,2,14,'#f1c482');box(u+3,v+2,2,14,'#f1c482')
    }
  }
}
function generate(){
  seed=3941;on(fixed);turf();walks();canal();athletics();
  for(let b of bridges)stoneBridge(...b);
  const trees=greens.map((p,i)=>Array.from({length:4},(_,j)=>growTree(i,j%2)));
  const bushes=greens.map(p=>[bushArt(p,false),bushArt(p,true)]);
  function tree(x,y,t=pick([0,0,1,1,2])){
    const u=mx(x),v=my(y)+7;
    shadow(u+3,v-2,22,7);prop(u,v,pick(trees[t]),v-5);block(round(x),round(y))
  }
  function bush(x,y,t=1,k=0){
    shadow(mx(x),my(y)+5,11,3);prop(mx(x),my(y)+7,bushes[t][k]);block(round(x),round(y))
  }
  for(let y=-27;y<50;y+=2)for(let x=-32;x<69;x+=2){
    if(!bounds(x,y,1.5))tree(x+rand(),y+rand()*.7,pick([0,1,1,2,2,4]))
  }
  for(let [x,y,w,s,title,f] of halls){
    let u=mx(x),v=my(y)+6;
    cut(u-w*8+3,v-22,w*16,28,'#23473667',3);
    let sprite=schoolBlock(title,w*16,s,f);
    prop(u,v,sprite);block(x-floor((w-1)/2),y-s,w%2?w:w-1,s+1);
  }
  // The main gate is represented front-on so the plaque is visible from the west plaza.
  let x=mx(-6),v=my(-2)+6;
  for(let i of [-1,1]){
    cut(x+i*64-36,v-12,74,17,'#1e3a4b55',3);
    block(i<0?-12:-3,-5,4,4)
  }
  box(x-48,v-9,96,9,'#293d544d');
  prop(x,v,entryArch(),v-4);
  shadow(mx(9),my(-2)+2,36,7);
  prop(mx(9),my(-2)+8,belvedere(true));block(7,-4,5,3);
  shadow(mx(3),my(6)+3,31,6);prop(mx(3),my(6)+6,belvedere());block(1,4,4,3);
  shadow(mx(-8),my(5)+5,31,6);prop(mx(-8),my(5)+7,kiosk());block(-10,4,5,2);
  for(const [x,y] of [[3,-3],[-10,3],[-3,-7],[20,10],[8,28],[37,20],[35,-12],[-4,22],[36,2]])cherry(x,y);
  for(const [x,y] of [[12,5],[16,-3],[-1,7],[12,21],[16,12],[11,-7],[16,5],[-2,18]])willow(x,y);
  for(let [x,y] of [[-13,-2],[-12,-6],[-13,-4],[-3,-6],[1,-6],[7,-6],[10,-6],[13,-11],[16,-8],[-13,2],[-12,5],[-11,7],[-9,8],[-3,8],[-5,10],[-4,11],[9,11],[12,11],[16,15],[19,3],[19,6],[19,13],[19,16],[24,21],[34,22],[37,22],[20,22],[18,24],[-5,17],[1,21],[7,21],[-6,24],[-5,27],[12,29],[14,27],[-7,30],[40,8],[40,4],[40,1],[40,13],[40,16],[-11,-8],[13,-14],[6,-14],[-2,-14],[-11,10],[-9,12]])tree(x,y);
  for(let [x,y,k] of [[-11,-1,1],[-12,-1],[-2,-1],[-1,-2],[1,-3],[4,-2],[6,-2,1],[11,-1],[11,2],[1,2],[-3,3],[-4,4],[-4,5],[-4,6,1],[-8,7],[7,3],[12,7],[12,-6],[16,-5],[18,7],[19,8],[20,12],[12,15],[16,17],[14,25],[1,20],[-5,20],[38,12],[39,14],[37,17],[15,22],[-3,-8],[16,-11],[27,-12]])bush(x,y,pick([1,0,3]),k);
  for(let [x,y,p=3,b=2,w=33,h=17] of [[-10,-1,1],[-3,-1,0],[-12,1],[2,-1.6],[5,-1.5,1],[7,-1,3,1],[10.1,-1,0],[9,2,2,1],[-3,2,2,1],[-4,3,0],[-10,6],[-7,8,1],[-2,6,3],[7,7],[13,11,1],[16,9,0],[18,4,4],[21,9,4],[23,19],[7,18,0],[4,24],[15,20,0],[2,28],[11,26],[13,27],[4,-8],[8,-8],[17,-7],[19,-4],[12,-5],[33,20],[37,9],[37,6],[37,0,4]])bed(mx(x),my(y),w,h,p,b);
  for(let [x,y] of [[-4,2],[1,-2],[7,-1],[10,2],[12,-4],[19,-4],[-3,6],[0,18],[15,24],[1,27]]){
    stone(mx(x),my(y),5);stone(mx(x)+5,my(y)+2,3);tuft(mx(x)-7,my(y)+3)
  }
  // Load the pixel typeface before baking signs into their own transparent layers.
  const ink=()=>{for(const draw of plaques)draw()};
  document.fonts.load('12px Bell','上海市高桥中学').then(ink,ink);
  scenery.sort((a,b)=>a.z-b.z);
}
function bounds(x,y,p=0){
  return x>= (y<10?-13:-7)-p && x<=(y<23?40:18)+p &&
    y>=-15+round(((x-9)/15)**2)-p && y<=32+p
}
