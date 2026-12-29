// Sprites are painted from the roofline down in 1px units.
const timber=['#392b32','#5b3530','#8b4833','#af6239','#d68746','#f8b85d','#ffe08d'];
const roofPal=[
  ['#532b36','#86323b','#b33c36','#d54c32','#ee663b','#ff8748','#ffb561','#ffdb89'],
  ['#25364a','#284364','#305880','#3176a0','#3996b4','#54bccc','#80d7dc','#b0eeed'],
  ['#432d3d','#703544','#9e4242','#bf4c42','#d86148','#f1814b','#ffad58','#ffcf7b']
];
function beam(x,y,w,h,vertical=false,p=timber){
  box(x,y,w,h,p[0]);box(x+1,y+1,w-2,h-2,p[2]);box(x+1,y+1,w-(vertical?3:2),h-(vertical?2:3),p[3]);
  box(x+1,y+1,vertical?1:w-2,vertical?h-2:1,p[5]);
  for(let i=0;i<(vertical?h:w)/8;i++){
    const t=n(2,(vertical?h:w)-4);
    box(x+(vertical?2:t),y+(vertical?t:2),vertical?1:n(1,4),vertical?n(2,4):1,pick([p[4],p[2]]))
  }
}
function tiles(x,y,w,rows,p){
  const top=y-rows*5;
  for(let k=0;k<rows;k++){
    let gap=(rows-k-1)*2;
    let a=x+gap,b=y-(rows-k)*5,len=w-2*gap;
    box(a-1,b-1,len+2,8,p[0]);box(a,b,len,6,p[2]);
    for(let i=0;i<len;i+=7){
      let l=min(7,len-i),t=a+i,col=rand()<.24?3:4;
      box(t,b,l-1,5,p[col]);box(t+1,b,l-2,1,p[col+1]);
      box(t,b+1,1,3,p[col+1]);box(t+1,b+4,l-2,1,p[col-1]);box(t+1,b+5,l-3,1,p[1]);
      if(rand()<.38)box(t+1,b+1,min(l-1,2),1,p[col+1]);
    }
    for(let a2 of [a-1,a+len-4]){
      box(a2,b-1,6,6,p[0]);box(a2,b-1,5,5,p[4]);box(a2,b,2,4,p[5]);box(a2,b-1,5,1,p[6]);
    }
  }
  const l=(rows-1)*2;
  cut(x+l-3,top-5,w-l*2+6,7,p[0]);cut(x+l-2,top-4,w-l*2+4,5,p[3],1);
  box(x+l-1,top-4,w-l*2+2,2,p[5]);box(x+l,top-4,w-l*2,1,p[7]);
  for(let i=x+l+2;i<x+w-l;i+=8){box(i,top-4,1,5,p[2]);box(i-1,top-3,1,2,p[6])}
}
function windowPane(x,y){
  cut(x-9,y-10,19,21,'#b27a51');cut(x-8,y-11,17,21,timber[0]);
  box(x-7,y-10,15,19,timber[3]);box(x-6,y-9,13,17,'#402e37');
  for(let i=-1;i<=1;i+=2)for(let j=0;j<2;j++){
    let a=x+i*3-2,b=y-8+j*8;
    box(a,b,5,7,'#396173');box(a,b+1,5,6,'#519ba8');box(a,b+4,5,3,'#8cdbd3');
    line(a,b+4,a+3,b+1,'#c0efdb');line(a+1,b+5,a+4,b+2,'#b2e6cf')
  }
  box(x,y-9,1,17,'#864831');box(x-5,y-1,11,1,'#854735');
  for(let i of [-1,1]){
    const a=x+(i<0?-13:9);beam(a,y-9,5,18,true);
    for(let b=y-7;b<y+8;b+=3){box(a+1,b,3,1,timber[1]);box(a+1,b+1,3,1,timber[4])}
  }
  beam(x-10,y+7,21,5);
  for(let i=-8;i<10;i+=3)tuft(x+i,y+8,greens[1],n(1,3));
  for(let i=-7;i<=7;i+=4)flower(x+i,y+n(3,5),pick([0,1,2]),true)
}
function lamp(x,y){
  box(x-1,y-5,3,11,'#492e31');cut(x-3,y-3,7,8,'#492f2d',1);
  box(x-2,y-2,5,6,'#da6342');box(x-2,y-2,4,5,'#ffb040');box(x-1,y-1,2,4,'#fff999');
  box(x-3,y-4,7,2,'#513039');box(x-2,y-4,4,1,'#c58447');d(x,y+5,'#ffbc58')
}
function cottage(style=0){
  return paint(112,100,()=>{
    let p=roofPal[style],x=56;
    // Weathered stone sill and oak posts.
    cut(9,49,94,50,timber[0],2);box(10,54,92,41,'#985843');
    for(let j=0;j<2;j++)for(let i=11;i<99;i+=10){
      let u=i+j*3,b=90+j*4;box(u,b,min(101-u,9),3,'#97806a');box(u,b,min(101-u,8),1,'#dbbb8c');d(u+2,b+1,'#b8a083')
    }
    box(11,54,90,35,'#eeb470');box(14,54,84,31,'#ffda88');box(15,59,82,24,'#ffe8aa');
    for(let i=0;i<44;i++){
      let u=n(15,96),b=n(55,85);box(u,b,n(1,3),1,pick(['#fff3bd','#f2c883']))
    }
    for(let i of [9,40,66,96])beam(i,51,7,41,true);
    for(let i of [16,73])windowPane(i+11,73);
    beam(9,87,94,5);
    // Arched door, little iron braces and a brass handle.
    cut(44,59,24,39,timber[0],5);cut(46,61,20,36,'#864631',5);
    cut(47,62,18,35,'#e2954c',4);cut(48,63,16,34,timber[0],4);cut(49,64,14,32,'#713932',4);
    for(let i=-6;i<=6;i+=3){
      let h=29-round(abs(i)*.45);
      box(x+i,95-h,2,h,'#9e5030');box(x+i,96-h,1,h-2,'#bf7139')
    }
    for(let yy of [79,92]){
      box(49,yy,14,2,'#533137');d(51,yy,'#eda658');d(60,yy,'#eda658')
    }
    cut(51,67,10,11,timber[0],3);cut(52,68,8,9,'#ffb34c',2);box(53,69,5,6,'#ffe17c');box(55,68,2,9,timber[1]);box(52,72,8,1,timber[1]);
    oval(60,85,2,2,timber[0]);oval(60,84,1,1,'#ffbe46');d(60,83,'#fff594');
    box(45,96,22,2,'#3d3436');box(44,97,24,2,'#a57a60');box(45,97,22,1,'#fee2a5');
    for(let i of [42,69])lamp(i,73);
    // Eaves, chimney and overlapping ceramic tiles.
    box(10,52,92,8,'#7b42336e');
    for(let i=8;i<104;i+=10)beam(i,49,6,11,true);
    beam(4,50,104,7);
    const ch=style===0?80:24;
    cut(ch-6,5,13,24,timber[0],1);box(ch-5,6,11,19,'#ae624b');
    for(let j=0;j<5;j++)for(let i=0;i<2;i++){
      box(ch-5+i*5,5+j*4,4,3,pick(['#da9260','#f2b874','#ce7f54']))
    }
    beam(ch-8,3,17,6);box(ch-5,3,11,1,'#3a2930');
    tiles(4,51,104,7,p);
    // Timbered dormer.
    for(let i=0;i<24;i++){
      let l=round(i*.93);
      box(x-l,34+i,2*l+1,1,'#732f31aa');box(x-l,32+i,2*l+1,1,i<10?'#eaac6a':'#ffdf90')
    }
    for(let i of [41,67])beam(i,48,5,9,true);
    beam(36,54,41,5);
    for(let s of [-1,1]){
      for(let i=0;i<=23;i++){
        let a=x+s*i,b=29+round(i*1.03);
        box(a,b-3,1,10,timber[0]);box(a,b-2,1,7,p[1]);box(a,b-2,1,5,p[4]);box(a,b-2,1,2,p[6]);
        box(a,b+4,1,1,timber[4]);
        if(i%4===2)box(a,b-1,1,4,p[2])
      }
      beam(x+s*23-3,50,7,5)
    }
    oval(x,46,7,7,timber[0]);oval(x,46,6,6,timber[4]);oval(x,46,5,5,'#503238');oval(x,46,4,4,'#ffb642');
    oval(x,46,3,3,'#fff696');box(x,42,1,9,timber[1]);box(x-4,46,9,1,timber[1]);
    box(x-2,28,5,4,p[0]);box(x-1,28,3,3,p[6]);d(x-1,28,'#fff3aa');
    for(let j=0;j<3;j++){
      let xx=(style===0?12:94)+n(-4,5),yy=54;
      for(let i=0;i<n(6,17);i++){sprig(xx+n(-2,2),yy+i,greens[1],n(1,4),n(0,1))}
    }
  })
}
function post(x,y,h=14){
  beam(x-3,y-h,7,h,true);cut(x-4,y-h-2,9,5,timber[0],1);cut(x-3,y-h-2,7,4,timber[4],1);
  box(x-2,y-h-2,5,1,timber[6]);box(x-1,y-h,3,1,timber[2]);box(x-2,y-4,5,2,timber[1]);d(x-1,y-4,'#ffdd71')
}
function fence(x,y,l){
  const u=mx(x),v=my(y)+6,w=l*16;
  shadow(u+w/2,v-1,round(w*.56),3);
  prop(u+w/2,v,paint(w+10,20,()=>{
    for(let j of [8,14])beam(3,j,w+4,5);
    for(let i=5;i<=w+5;i+=16){post(i,20,14);if(rand()<.45)tuft(i+2,19,greens[0],3)}
  }));
  block(x,y,l+1)
}
function bridge(){
  let x=mx(10.5)-56,y=my(0)-20;
  cut(x+1,y,114,49,'#173a4665');
  box(x,y+1,112,44,timber[0]);
  for(let j of [0,34,40])beam(x-1,y+j,114,5);
  for(let i=0;i<14;i++){
    const u=x+8*i,v=y+1+round(abs(6.5-i)*.46),p=timber;
    box(u,v,8,39,p[1]);box(u,v,7,36,p[3]);box(u,v+1,6,34,p[4]);box(u,v+1,1,33,p[5]);
    box(u+1,v+4,5,1,p[5]);box(u,v+29,7,4,'#81422d66');
    for(let a=0;a<7;a++)box(n(u+1,u+6),n(v+3,v+26),1,n(2,7),pick([p[3],p[5],'#f0a44c']));
    for(let j of [v+5,v+29]){box(u+3,j,2,2,p[2]);d(u+3,j,p[6])}
  }
  for(let j of [0,38]){
    let u=x+4,v=y+j;
    for(let i=0;i<3;i++){
      let len=i===1?40:32;
      let a=u,b=v-9;
      for(let h=0;h<=len;h++){
        let z=b+floor(sin(h/len*PI)*4);
        box(a+h,z,1,3,timber[0]);box(a+h,z,1,1,timber[5]);
        if(h%5===0)d(a+h,z,timber[2])
      }
      u+=len
    }
    for(let i of [4,36,76,108]){
      let h=v+(i===4||i===108?4:2);
      post(x+i,h+3,17);box(x+i-3,h-10,7,3,timber[0]);box(x+i-2,h-9,5,1,'#92928b');
    }
  }
}
function well(){
  return paint(54,51,()=>{
    for(let y=42;y>=32;y--){
      oval(27,y,21,8,'#413b3d');oval(27,y,20,7,y>38?'#6e6561':'#85827c')
    }
    for(let i=0;i<2;i++)for(let j=1;j<6;j++){
      let a=(j-i*.5)*PI/6,u=27+cos(a)*20,y=34+i*5+sin(a)*7;box(u,y,1,5,'#49464b');box(u+1,y,1,4,'#b4a589')
    }
    oval(27,32,21,8,'#453c39');oval(27,32,20,7,'#cfc19c');oval(27,32,15,5,'#534042');
    oval(27,33,13,3,'#213f53');box(19,33,6,1,'#468294');box(27,35,5,1,'#62a6b5');
    for(let i=0;i<10;i++){let a=i*PI/5;line(27+cos(a)*16,32+sin(a)*5,27+cos(a)*20,32+sin(a)*7,'#817162')}
    for(let i of [7,41])beam(i,13,6,23,true);
    beam(5,19,44,5);box(26,18,2,17,'#392b32');box(26,24,1,10,'#e79c50');
    for(let i=0;i<5;i++){box(21+i*2,18,2,7,timber[1]);box(21+i*2,19,1,5,timber[5])}
    tiles(2,18,50,2,roofPal[2]);
    tuft(10,47,herbColors);tuft(45,46,herbColors)
  })
}
function signboard(x,y,type){
  shadow(mx(x),my(y)+5,10,3);
  prop(mx(x),my(y)+7,paint(28,26,()=>{
    beam(11,7,6,19,true);
    if(type===0){
      beam(2,5,21,12);
      for(let i=0;i<6;i++){box(22+i,5+i,1,12-i*2,timber[0]);box(21+i,6+i,1,10-i*2,timber[4])}
      box(4,7,17,8,timber[4]);box(8,10,10,2,timber[0]);
      for(let i=-3;i<=3;i++)box(18-abs(i),11+i,2,1,timber[0])
    }else{
      beam(3,2,22,16);box(5,4,18,12,'#393d4b');
      oval(13,9,5,5,'#ffd759');oval(16,7,4,4,'#393d4b');spark(18,7,2)
    }
    tuft(12,25,herbColors,0)
  }));
  block(x,y)
}
function village(tree,bush){
  for(let [x,y,p] of [[-7,-2,0],[4,-3,1]]){
    let u=mx(x),v=my(y)+6;
    cut(u-51,v-18,105,22,'#32653570',7);
    box(u-46,v,92,5,'#29543750');
    for(let j=0;j<2;j++){
      cut(u-12-j*2,v+j*4,24+4*j,5,'#886044',1);box(u-11-j*2,v+j*4,22+4*j,3,'#ddbb83');box(u-11-j*2,v+j*4,22+4*j,1,'#fff0bb')
    }
    prop(u,v,cottage(p));block(x-3,y-4,7,5);
    smoke.push([u+(p===0?24:-32),v-97])
  }
  fence(-12,0,3);fence(-5,0,2);fence(-12,3,3);fence(-8,6,3);fence(3,3,3);
  signboard(6,-1,0);signboard(-9,-1,1);
  bridge();
  shadow(mx(-4)+2,my(4)+4,25,6);prop(mx(-4),my(4)+7,well());block(-5,3,3,2);
  for(let [x,y,t] of [[-16,-1],[-14,4],[-16,8],[-13,9],[-11,10],[-9,10],[-7,11],[-3,11],[-1,12],[2,11],[5,11],[-16,-8],[-13,-10],[-11,-9],[-8,-10],[-6,-10],[-4,-10],[2,-10],[5,-10],[14,-9],[15,-7]])tree(x,y,t)
}
