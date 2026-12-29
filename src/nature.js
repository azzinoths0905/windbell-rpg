const greens=[
 ['#143f40','#185644','#20704a','#338d4d','#52ac4e','#84cc51','#b5e959','#ddf67c'],
 ['#174646','#145849','#1f7453','#289457','#43af56','#66ce57','#a2e861','#d7f378'],
 ['#163e47','#15504c','#196354','#247f5a','#319a60','#53ba5f','#89d85b','#c6ef6a'],
 ['#244641','#32643c','#43853e','#67a343','#90c746','#bede55','#e1ee75','#fff4a4'],
 ['#134450','#14535a','#12655a','#147b68','#269561','#3caf6c','#62cc74','#a8ed79']
];
const herbColors=['#3c9954','#44ae53','#55b756','#76c957','#92da62','#b8e96a','#daf389'];
function sprig(x,y,p,l,k=0){
  const s=p[l],a=p[l+1];
  if(k===0){
    box(x,y,3,2,s);d(x+2,y-1,s);box(x-1,y-1,2,1,a);d(x,y,a);d(x+2,y-1,a)
  }else if(k===1){
    box(x,y,4,1,s);box(x+1,y+1,2,1,s);box(x+2,y-1,3,1,a);d(x,y,a)
  }else{box(x,y,2,1,a);d(x-1,y+1,s);d(x+2,y-1,s)}
}
function tuft(x,y,p=herbColors,l=0){
  const a=p[l],b=p[l+1],g=p[l+2];
  box(x-2,y,5,1,b);line(x-1,y,x-3,y-2,a);box(x,y-3,1,3,a);d(x+1,y-4,g);line(x+1,y,x+3,y-2,a);
  box(x-2,y-1,2,1,b);d(x-3,y-3,g);d(x+3,y-3,g);d(x+1,y-1,g)
}
function crown(x,y,r,p,lit=0){
  const sides=[];
  for(let i=0;i<11;i++){
    let ang=PI*2*i/11,scale=rand()*.18+.77;
    sides.push([round(x+cos(ang)*r*.69),round(y+sin(ang)*r*.56),round(r*.42*scale),round(r*.37*scale)])
  }
  for(let u=1;u>=0;u--){
    oval(x,y,r+u,r*.76+u,p[u?0:1]);
    for(let [a,b,g,h] of sides)oval(a,b,g+u,h+u,p[u?0:1])
  }
  for(let i=0;i<sides.length;i++){
    let [a,b,g,h]=sides[i];
    oval(a-1,b-1,g-1,h-1,p[(b<y+1?3:2)+lit]);
    sprig(a-2,b+1,p,1+lit,n(0,2))
  }
  oval(x,y-1,r-1,r*.73,p[2+lit]);
  oval(x-1,y-3,r-2,r*.61,p[3+lit]);
  const arr=[];
  for(let i=0;i<r*1.25;i++){
    const a=n(-r+2,r-2),b=n(-round(r*.75),round(r*.66));
    if((a/r)**2+(b/(r*.84))**2>1)continue;
    arr.push({a,b})
  }
  for(const {a,b} of arr.sort((a,b)=>b.b-a.b)){
    const l=clamp(round(3.3+lit-b/r*2-a/r*.52+rand()*.9),2,6);
    const u=x+a,v=y+b,h=n(2,3);
    oval(u,v,n(3,4),h,p[l-1]);oval(u-1,v-1,3,h-1,p[l]);
    sprig(u-2,v-1,p,l,n(0,2))
  }
  for(let i=0;i<r*.91;i++){
    let u=n(-r+1,r-1),v=n(-floor(r*.7),floor(r*.65));
    if((u/r)**2+(v/(r*.83))**2<=.92)sprig(x+u-1,y+v,p,clamp(round(2.95+lit-v/r*2-u/r*.42+n(-1,1)),1,6),n(0,2))
  }
}
function growTree(palette,type){
  const p=greens[palette],w=type?54:48;
  return paint(w,62,()=>{
    const x=w/2,y=58;
    const ink='#39363b';
    for(let k of [1,-1]){
      line(x-2,y-13,x-3+9*k,y-4,ink,6);line(x-1,y-12,x-2+9*k,y-4,'#744231',4);
      line(x,y-10,x-2+10*k,y-3,'#ab6635',2);
      line(x,y-10,x-2+10*k,y-4,'#d58a47')
    }
    cut(x-7,y-23,14,25,ink);
    cut(x-5,y-23,10,24,'#634031');
    box(x-5,y-13,3,13,'#a36339');box(x-4,y-11,1,8,'#d5974a');
    line(x-1,y,x+1,y-9,'#a96535',2);line(x,y-3,x-1,y-7,'#573933');box(x+4,y-15,1,12,'#503038');
    tuft(x-8,y+1,p,2);tuft(x+6,y+1,p,1);
    const r=type?14:12;
    oval(x,y-26,r+7,16,p[0]);
    crown(x,y-19,11,p,-1);crown(x+10,y-21,r,p,-1);crown(x-10,y-22,r,p,0);
    crown(x+1,y-27,12,p,0);
    crown(x+9,y-32,12,p,0);crown(x-8,y-34,r-1,p,1);
    crown(x+1,y-42,r,p,1);
    for(let i=0;i<7;i++){
      let u=x+n(-12,11),v=y-n(18,30);sprig(u,v,p,3,n(0,2))
    }
  })
}
function bushArt(p,berries){
  return paint(24,18,()=>{
    crown(12,10,9,p,1);tuft(5,16,p,2);tuft(18,16,p,2);
    if(berries)for(let [x,y] of [[6,9],[10,6],[14,11],[18,8]]){
      oval(x,y,1,1,'#933645');box(x-1,y-1,2,2,'#ff604d');d(x-1,y-1,'#ffce78')
    }
  })
}
function stone(x,y,size=5,blue=false){
  const p=blue?['#214858','#2b6170','#598a8c','#8ab6ad','#bfdbc3']:['#344c46','#56656a','#848886','#b5b499','#e6dfb9'];
  const r=size,h=ceil(.75*r);
  oval(x,y,r+1,ceil(h*.6),'#2752425e');
  cut(x-r-1,y-h-1,2*r+2,h+3,p[0],floor(r*.4));
  cut(x-r,y-h,2*r,h+1,p[1],floor(r*.4));
  cut(x-r,y-h,2*r-2,h,p[2],floor(r*.35));
  cut(x-r+1,y-h,round(r*1.45),ceil(h*.6),p[3],1);
  box(x-floor(r*.5),y-h,r,1,p[4]);d(x-1,y-h+1,p[4]);d(x-r+1,y-h+2,p[4]);
  if(r>4){line(x+1,y-h+2,x,y-1,p[1]);box(x+2,y-2,2,1,p[3]);d(x-3,y-1,p[1])}
}
const ceil=Math.ceil;
const flowerPal=[['#b24447','#fa6461','#ffb284'],['#cf7b27','#ffcb35','#fff892'],['#7e8aa1','#fffbd7','#fff'],['#864780','#e574bc','#ffbcca'],['#6068ad','#9c8aed','#eacbff']];
function flower(x,y,color=0,small=false){
  const p=flowerPal[color];
  box(x,y,1,4,'#31834d');box(x-1,y+3,3,1,'#31834d');
  d(x-2,y+2,'#4da346');d(x+2,y+1,'#3b9254');d(x+1,y+2,'#b5e758');d(x-1,y+2,'#bcec57');
  if(small){box(x-1,y,3,1,p[1]);d(x,y-1,p[2]);d(x,y+1,p[0]);return}
  box(x-1,y-1,3,4,p[0]);box(x-2,y,5,2,p[0]);
  box(x-2,y-1,5,2,p[1]);box(x-1,y-2,3,4,p[1]);
  box(x-1,y-2,2,1,p[2]);d(x-2,y-1,p[2]);d(x+1,y+1,p[2]);d(x,y,color===2?'#ffac2b':'#ffed75')
}
function bed(x,y,w,h,a,b){
  const count=round(w*h/40);
  for(let i=0;i<count;i++){
    let u=n(-w/2,w/2),v=n(-h/2,h/2);
    if((u/w)**2+(v/h)**2<.24)tuft(x+u,y+v,herbColors,n(0,2))
  }
  for(let i=0;i<count*.87;i++){
    let u=n(-w/2,w/2),v=n(-h/2,h/2);
    if((u/w)**2+(v/h)**2<.24)flower(x+u,y+v,rand()<.61?a:b,rand()<.27)
  }
}
