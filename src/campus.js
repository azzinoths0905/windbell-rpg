// Original pixel architecture. Billboard-style façades keep the campus signs readable.
const timber=['#392b32','#5b3530','#8b4833','#af6239','#d68746','#f8b85d','#ffe08d'];
const tileBlue=['#15263d','#233955','#2d507c','#346a99','#4385bb','#69afe0','#b0e0ed','#e2fafe'];
const plaster=['#303a4b','#52627a','#7a8b9b','#abbcc2','#d3dad0','#f2efe0','#fff9dd','#fffefa'];
const plaques=[];
function inscribe(x,y,t,ink='#ffe9a9',shadowInk='#401e25'){
  const ctx=c;
  function apply(){
    ctx.save();ctx.font='12px Bell, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle=shadowInk;ctx.fillText(t,x,y+1);
    ctx.fillStyle=ink;ctx.fillText(t,x,y);ctx.restore()
  }
  plaques.push(apply)
}
function slab(x,y,w,h,p=plaster){
  box(x,y,w,h,p[0]);box(x+1,y+1,w-2,h-2,p[2]);box(x+1,y+1,w-3,h-3,p[4]);
  box(x+1,y+1,w-3,1,p[6]);box(x+1,y+1,1,h-3,p[5])
}
function roof(x,y,w,h,bow=4,p=tileBlue){
  // Layered glazed tiles, sweeping corners and ridge caps.
  let m=floor(w/2),inset=floor(h*.88);
  for(let j=0;j<w;j++){
    let u=x+j,a=min(j,w-j-1),f=max(0,1-a/inset),r=round(bow*f*f),b=y+h-r;
    let up=y+round(h*max(0,1-a/(inset+1))*.82)-r;
    box(u,b-1,1,6,p[0]);box(u,b,1,4,p[1]);d(u,b+2,p[2]);
    for(let k=b-1;k>=up;k--){
      let z=(j+round((k-y)*.12*(m-j)/m)+w)%5;
      let v=[2,4,5,4,3][z];
      if((b-k)%6===0)v--;
      if(k<y+3)v++;if(k>b-5)v--;
      d(u,k,p[clamp(v,1,6)])
    }
    d(u,up,p[1]);d(u,up+1,p[6]);d(u,b-1,p[2]);
    if(j%5===0){box(u-1,b-1,5,3,p[0]);box(u,b-2,3,3,p[3]);box(u,b-2,2,1,p[5]);d(u+1,b-1,p[4])}
  }
  let l=x+inset-2,r=x+w-inset+1;
  slab(l,y-3,r-l,5,p);
  for(let a of [l,r-4]){slab(a,y-5,5,6,p);box(a-1,y-5,7,2,p[3]);box(a,y-5,5,1,p[6])}
  for(let k of [-1,1]){
    let a=k<0?x:x+w-2;
    for(let t=0;t<=inset;t++){
      let v=round(y+h-h*t/inset-bow*(1-t/inset)**2);
      box(a+k*-t,v-3,3,5,p[0]);box(a+k*-t,v-3,3,3,p[4]);box(a+k*-t,v-3,3,1,p[6])
    }
    slab(a-1,y+h-bow-5,4,6,p)
  }
}
function glazing(x,y,w,h,num=4){
  const p=plaster;
  box(x-1,y-1,w+2,h+2,p[3]);box(x,y,w,h,p[0]);box(x+1,y+1,w-2,h-2,'#375677');
  for(let i=1;i<w-1;i++){
    let j=i%16;
    box(x+i,y+round(h*.37),1,ceil(h*.63)-1,j<7?'#5097af':'#62afc0');
    if(j<3)line(x+i,y+h-3,x+min(w-2,i+floor(h*.4)),y+5,'#8ed9d5')
  }
  for(let i=1;i<num;i++){let u=x+floor(i*w/num);box(u,y,1,h,'#213954');box(u+1,y+1,1,h-2,'#89b5bd')}
  box(x,y+4,w,1,p[0]);box(x-1,y+h,w+2,2,p[6]);box(x,y+h+2,w,1,p[2]);
}
function wall(x,y,w,h){
  box(x,y,w,h,plaster[0]);box(x+1,y+1,w-2,h-2,plaster[5]);box(x+2,y+3,w-7,h-11,plaster[6]);
  box(x+w-5,y+2,4,h-5,plaster[3]);box(x+1,y+h-8,w-2,7,plaster[1]);box(x+1,y+h-8,w-5,5,plaster[2]);
  box(x+1,y+1,w-2,5,'#adb7b0');box(x+1,y+1,w-2,2,plaster[2])
}
function entryArch(){
  return paint(203,100,()=>{
    const p=plaster;
    for(let i of [0,1]){
      let x=i?146:4,y=i?44:29,w=i?53:55;
      wall(x,y,w,98-y);
      if(!i){glazing(x+7,y+9,36,18);slab(x-1,59,w+3,5);glazing(x+6,68,42,17,5)}
      else{glazing(x+7,y+11,37,27,4);box(x+3,87,44,2,p[4])}
      roof(x-4,y-12,w+7,13,2);
    }
    for(let i of [0,1]){
      let x=i?137:53;
      wall(x,36,13,62);box(x+1,41,11,10,p[3]);box(x+2,48,9,3,p[4]);
      slab(x-2,88,17,10);slab(x-1,42,15,5);slab(x-2,37,17,6);
      box(x+1,50,3,38,p[7]);box(x+10,49,2,39,p[3]);
      if(!i){
        box(x+1,65,11,6,'#156056');box(x+2,65,9,1,'#59ada3');
        for(let k=0;k<3;k++){box(x+2+k*3,67,2,3,'#e5ffde');d(x+2+k*3,68,'#156056')}
      }
    }
    box(41,26,120,13,p[0]);box(42,27,118,9,'#384559');box(43,28,116,3,p[1]);
    for(let i of [51,134]){
      box(i,34,19,6,p[1]);slab(i-2,34,23,3,tileBlue);
      box(i+4,40,11,3,p[2])
    }
    roof(33,9,137,22,5);
    cut(56,36,91,20,'#342c3a',1);box(57,37,89,18,'#8d4731');
    box(58,38,87,16,'#be7547');box(59,39,85,14,'#874133');
    inscribe(101,46,'上海市高桥中学','#ffebad');
    for(let i of [56,144])for(let j of [37,53])box(i,j,2,2,'#edba62');
    for(let i of [3,179]){slab(i+4,88,17,11);for(let j=0;j<6;j++)sprig(i+n(2,17),n(83,90),greens[1],n(2,5),0);for(let j=0;j<4;j++)flower(i+n(5,17),n(82,86),pick([0,3,1]),true)}
  })
}
function belvedere(tablet=false){
  return paint(91,82,()=>{
    slab(11,73,70,7);slab(14,69,64,5);
    for(let i of [22,63]){
      box(i,30,5,39,'#2c2a3b');box(i+1,30,2,38,'#874034');slab(i-1,63,7,6)
    }
    if(tablet){
      slab(31,64,29,5);slab(34,60,23,6);
      cut(36,34,19,29,'#263348',3);cut(37,35,17,28,'#748593',3);
      cut(38,36,15,26,'#abafa6',3);cut(39,40,13,20,'#526269',1);
      for(let i=0;i<4;i++)for(let j=0;j<8;j++)box(41+i*3,42+j*2,n(1,2),1,'#d9cb98');
      diamond(45,37,'#ecd793',2)
    }else{slab(24,62,43,5,timber);slab(28,66,5,5,timber);slab(58,66,5,5,timber)}
    for(let x of [13,71]){
      slab(x,33,7,39,timber);box(x+2,34,3,31,'#b9442e');slab(x-1,64,9,8);
      slab(x-3,34,13,6,timber);slab(x-1,39,9,4,timber)
    }
    for(let x of [8,82]){
      box(x,27,1,20,'#582934');oval(x,41,4,6,'#852339');oval(x,40,3,5,'#f04d31');box(x-2,37,2,6,'#ff9c47');box(x-1,46,3,2,gold);box(x,48,1,3,'#ff5e36')
    }
    slab(9,30,73,8,timber);box(11,34,68,1,'#d3a347');
    for(let j=0;j<26;j++){
      const w=round(1+j*1.36+max(0,j-19)*1.18);
      box(45-w,6+j,2*w+1,1,tileBlue[1]);
      for(let k=-6;k<=6;k++)box(45+round(k*w/6),6+j,round(w/7)+1,1,tileBlue[k<0?4:3])
    }
    for(let i=-10;i<=10;i++){
      const a=45+i*4;line(45,7,a,32-floor(abs(i)*.3),tileBlue[2]);line(45,7,a+1,31-floor(abs(i)*.3),tileBlue[i%5===0?6:4])
    }
    for(let i=-44;i<=44;i++){
      let y=31-round(9*(abs(i)/44)**7);
      box(45+i,y,1,5,tileBlue[0]);box(45+i,y-1,1,4,tileBlue[3]);box(45+i,y-1,1,1,tileBlue[6]);if(i%3===0)box(45+i,y+1,1,2,tileBlue[5])
    }
    for(let k of [2,87]){box(k-1,20,3,6,tileBlue[0]);box(k,18,1,7,tileBlue[2]);d(k,18,cream)}
    box(44,2,3,8,tileBlue[1]);oval(45,4,2,2,'#edab48');d(44,3,'#fff799');
    if(tablet){slab(25,30,41,16,timber);box(27,32,37,12,'#17424e');inscribe(45,38,'御碑亭')}
    else{slab(31,30,29,16,timber);box(33,32,25,12,'#17424e');inscribe(45,38,'岛亭')}
  })
}
function schoolBlock(label,width,stories=3,front=false){
  let h=27*stories+33,w=width,x=w>>1;
  return paint(w,h,()=>{
    wall(7,26,w-14,h-28);
    const cols=floor((w-54)/54),span=floor((w-54)/(cols*2));
    for(let i=0;i<stories;i++){
      let y=30+i*27;
      for(let j=0;j<cols;j++){
        for(let xx of [x-19-(j+1)*span,x+20+j*span]){
          glazing(xx+3,y+1,span-6,14,3);
          if(i<stories-1){
            box(xx+2,y+17,span-4,6,plaster[1]);box(xx+4,y+18,span-8,4,plaster[5]);box(xx+6,y+19,span-12,2,plaster[1])
          }
        }
      }
      if(i<stories-1)slab(5,y+23,w-10,5)
    }
    roof(2,12,w-5,14,3);
    if(!front){
      wall(x-24,21,48,h-22);
      for(let i=0;i<stories-1;i++)glazing(x-18,30+i*24,36,17,5);
      roof(x-31,8,62,13,4);
    }else{
      wall(x-30,18,60,h-19);
      for(let i=0;i<5;i++){glazing(x-24+i*10,27,8,h-64,1)}
      roof(x-36,7,71,13,4);
      oval(x,30,12,12,tileBlue[0]);oval(x,30,10,10,'#eee1a7');oval(x,30,8,8,'#fffae5');
      for(let i=0;i<12;i++)d(x+sin(i*PI/6)*7,30+cos(i*PI/6)*7,navy);
      line(x,30,x,24,navy);line(x,30,x+4,32,navy)
    }
    box(x-16,h-26,32,24,plaster[0]);glazing(x-14,h-23,28,20,4);
    for(let i of [-1,1])box(x+i*2,h-14,1,6,'#ffd793');
    let a=max(38,label.length*12+2);
    slab(x-a/2-2,h-40,a+4,17);box(x-a/2,h-38,a,13,'#224365');
    inscribe(x,h-32,label,cream,navy);
    slab(x-22,h-4,44,4);
    for(let k of [9,w-24]){
      slab(k,h-9,16,8,timber);
      for(let j=0;j<5;j++){tuft(k+1+j*3,h-8);flower(k+1+j*3,h-13+n(0,2),j%3,true)}
    }
  })
}
function willow(x,y){
  const a=paint(61,68,()=>{
    const p=greens[0];
    for(let j=0;j<4;j++){
      let col=['#433431','#6c4331','#925838','#c48442'][j];
      line(26+j,55,31+j,31,col,10-j*2);line(32+j,34,19+j,18,col,7-j);line(31+j,38,44+j,23,col,6-j)
    }
    line(29,56,20,63,'#523631',3);line(31,57,41,63,'#664134',3);
    crown(17,24,12,p,0);crown(44,22,12,p,0);crown(29,16,14,p,1);
    for(let i=0;i<21;i++){
      let u=n(3,55),v=n(14,23),h=round(19+abs(u-29)*.67+n(-6,8));
      for(let j=0;j<h;j++){
        let b=u+sin(j*.13+i)*2;
        d(b,v+j,p[1]);if(j%3===0){box(b-1,v+j,2,3,p[3]);box(b-2,v+j+1,1,3,p[5]);d(b-2,v+j,p[6])}
      }
    }
    tuft(23,64);tuft(34,65)
  });
  shadow(mx(x),my(y)+4,21,6);prop(mx(x),my(y)+7,a);block(x,y)
}
const sakura=['#5b3652','#903f63','#b64970','#d95a81','#ee7c98','#ff9fb1','#ffc7c5','#ffe7d7'];
function cherry(x,y){
  let u=mx(x),v=my(y)+7;
  const a=paint(79,74,()=>{
    const p=['#362942','#553042','#713d41','#a55b48','#e79560'];
    let arms=[[36,61,38,35,10],[34,57,23,67,5],[36,60,51,67,5],[36,48,16,32,6],[37,50,55,32,7],[39,43,33,22,5]];
    for(let i=0;i<4;i++)for(let [x1,y1,x2,y2,w] of arms)line(x1+i,y1,x2+i,y2,p[i],max(1,w-i*2));
    tuft(26,71);tuft(47,71);
    for(let [x1,y1,r,l] of [[37,39,13,-1],[19,34,15,0],[59,32,15,0],[34,30,16,0],[48,28,13,1],[21,22,12,1],[40,15,14,1]])crown(x1,y1,r,sakura,l);
    for(let i=0;i<61;i++){
      const s=n(9,68),t=n(10,42);
      if(((s-38)/31)**2+((t-26)/20)**2<.95){
        box(s,t,2,1,'#ffe7d0');d(s-1,t+1,'#ffc7c2');if(i%4===0)spark(s,t,2,'#fff0de')
      }
    }
  });
  shadow(u+2,v-2,27,7);
  for(let i=0;i<65;i++){
    let a=n(-39,39),b=n(-13,13);box(u+a,v+b,2,1,pick(['#ff9c98','#ffe0c6','#ffd1d1']))
  }
  prop(u,v,a);block(x,y);flutters.push([u,v])
}
function kiosk(){
  return paint(66,53,()=>{
    for(let a of [6,55])slab(a,13,5,36,timber);
    slab(4,33,58,17,timber);
    for(let i=0;i<9;i++)box(8+i*6,37,4,11,'#de984f');
    for(let a of [10,25,41]){
      cut(a,27,11,4,'#945035',1);cut(a,25,11,4,'#fff2ba',1);oval(a+5,25,5,2,'#eca046');box(a+3,24,3,1,'#ffe7b0')
    }
    slab(2,31,62,5);slab(17,34,32,17,timber);box(19,36,28,13,'#944138');inscribe(33,42,'点心');
    for(let i=0;i<9;i++){
      const col=i%2?'#fff0bc':'#df4b45',s=i%2?'#ccac79':'#932e36',x=2+i*7;
      box(x,6,7,12,col);cut(x,16,7,7,'#6c3b31',2);cut(x,14,7,7,s,1);box(x,14,6,4,col);box(x,6,7,2,s)
    }
    slab(4,2,57,5,timber)
  })
}
