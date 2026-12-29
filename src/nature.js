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
const tracks=[
 [[-17,1,21],[-12,1.3,18],[-7,1.4,21],[-1,0,23],[5,0,18],[12,0,18],[17,0,16],[20,-.8,16],[24,1.2,13],[27,1,15],[32,-1,14],[35,-1.8,12],[39,-1.8,14],[44,-3,25],[48,-3,13]],
 [[-7,1,13],[-7,-3,12]],[[4,0,12],[4,-3.5,13]],[[0,1,19],[-.6,-2.5,16],[-1,-7,13],[-1,-10,14]],
 [[0,0,24],[.25,3,17],[-.7,6,14],[-.7,10,13]],[[0,3,12],[-4,4,12]],
 [[19,0,10],[19,3,10],[23,6,10]],[[27,1,9],[27,-3,10],[25,-6,9]],
 [[37,-2,11],[37,2,10],[40,5,10]]
];
function river(y){
  let a=y/16;
  return [round((10.5+1.03*sin(a*.39)+sin(a*.85)*.3)*8)*2,round((34+3*cos(a*.53)+4*sin(a*.8))/3)*3]
}
function terrain(){
  const groundW=mapWidth;
  const dist=new Float32Array(groundW*mapHeight).fill(1e4);
  for(let tr of tracks)for(let i=1;i<tr.length;i++){
    let [a,b,k]=tr[i-1],[u,v,m]=tr[i];
    a=mx(a);b=my(b);u=mx(u)-a;v=my(v)-b;
    const r=max(k,m)+8;
    for(let j=floor(b+min(0,v)-r);j<b+max(0,v)+r;j++)for(let g=floor(a+min(0,u)-r);g<a+max(0,u)+r;g++){
      const t=clamp(((g-a)*u+(j-b)*v)/(u*u+v*v),0,1),dx=g-a-u*t,dy=j-b-v*t;
      const l=sqrt(dx*dx+dy*dy)-k-(m-k)*t;
      const key=j*groundW+g;
      if(l<dist[key])dist[key]=l;
    }
  }
  const canvasData=c.createImageData(mapWidth,mapHeight),pixels=new Uint32Array(canvasData.data.buffer);
  const palette=['87d554','81ce50','97db59','74c955','73c653','66bd54','56b455','42a65c','4dac50','6bb849',
   'f5d683','f9db8d','f2cd76','e8b964','ca9e4f','bbdb58','b2de60','bee660','9fd956','7ac950','409570',
   '275f63','664a3c','a16940','cf9050','efb760','f2cd76','26789c','278eb1','34abc4','46c7d3','60dcd4','a5f2d7','f2fff5','299aca','329fd0','46b9db','5ecee6','328fc4','378bb3'].map(k=>parseInt('ff'+k.slice(4)+k.slice(2,4)+k.slice(0,2),16));
  for(let j=0;j<mapHeight;j++){
    let y=j-OY,[center,wide]=river(floor(y/4)*4);
    const left=center-wide,right=center+wide;
    for(let i=0;i<mapWidth;i++){
      const x=i-OX,k=j*groundW+i,edge=abs(x-center)-wide;
      const a=hash(i>>2,j>>1),b=hash(i>>1,j>>1,2),r=hash(i>>3,j>>2,6);
      let f=sin(i*.124+j*.063)+sin(j*.14)+cos(i*.074-j*.08)+sin(j*.23-i*.031)*.63+a*.6+b*.48+r*.6;
      let forest=clamp((x-225)/155+(abs(y)-112)/400,0,1);
      let shade=f-forest*1.9;
      let l=shade<-2?6:shade<-.5?3:shade<1.5?1:shade<3.1?0:2;
      if(x>280)l=shade<-2.5?7:shade<-.7?6:shade<.5?5:shade<1.7?3:0;
      if(abs(y)>161||x<-264||x>801)l=shade<0?7:6;
      const h=dist[k] + 3.4*(a-.5)+3*(r-.5)+2*(b-.5)+.82*sin(i*.32+j*.14)+1.24*cos(j*.22-i*.061);
      if(h<3.3)l=h< -3?(f<-.2?12:f>2.8?11:10):h<-.8?12:h<.8?(b<.13?14:13):h<2.6?(a<.72?15:16):l;
      if(edge<6&&edge>=0)l=edge<1?8:edge<3?9:l;
      if(edge<0){
        const q=abs(x-center),deep=-edge,jit=floor(hash(floor(y/5),x< center?1:2)*3);
        if(deep===1)l=8;
        else if(deep<4+jit)l=hash(floor(y/3),floor(x/2))<.4?5:6;
        else if(deep===4+jit)l=21;
        else if(deep<9+jit)l=hash(floor((y+3)/5),floor(x/3))<.24?22:deep===5+jit?25:deep<7+jit?24:23;
        else if(deep<11+jit)l=21;
        else if(deep<13+jit)l=a>.58?33:32;
        else if(deep<17+jit+r*2)l=a>.53?30:31;
        else if(deep<21+jit+r*3)l=36;
        else l=sin(y*.14)+r+a*.4+sin(x*.2)>.7?35:34;
      }
      pixels[k]=palette[l]
    }
  }
  c.putImageData(canvasData,0,0);
  for(let i=0;i<25700;i++){
    let x=n(0,mapWidth-1),y=n(0,mapHeight-1),[u,r]=river(y-OY),edge=abs(x-OX-u)-r;
    if(edge<1)continue;
    const p=dist[x+y*groundW];
    if(p<.8){
      if(p> -4||rand()<.47){
        let k=pick(['#fbe797','#ffea9c','#e9bb66','#f2c978','#ebba65']);
        box(x,y,n(1,4),1,k);if(rand()<.27)box(x+2,y+1,n(1,2),1,k)
      }
      if(rand()<.09){
        cut(x,y,5,3,'#d9a75c',1);cut(x,y-1,5,3,'#f9e49b',1);box(x+1,y-1,2,1,'#fff0af')
      }
    }else{
      if(rand()<.40){
        box(x,y,n(1,3),1,pick(['#9bde5d','#70c452','#aedf63','#6dc64f']));
        if(rand()<.43)box(x+2,y-1,2,1,'#a5e162')
      }else if(rand()<.3){
        const pal=x>730&&rand()<.55?greens[1]:herbColors;
        let base=pal===herbColors?n(1,3):n(2,4);
        let a=pal[base],b=pal[base+2];
        line(x,y,x+2,y-2,a);box(x-2,y-1,2,1,a);d(x-2,y-2,b);d(x+2,y-3,b);d(x-1,y,a);d(x+1,y+1,b);
        if(rand()<.39)box(x+4,y-1,2,1,b)
      }else if(rand()<.16){
        tuft(x,y,herbColors,n(1,3));if(rand()<.21)tuft(x+4,y+2,herbColors,2)
      }
      if(rand()<.023)flower(x,y,pick([2,1,2,2]),true)
    }
  }
  for(let j=4;j<mapHeight;j+=2){
    let [u,r]=river(j-OY),x=OX+u+n(15-r,r-15),y=j;
    if(rand()<.63)box(x,y,n(3,11),1,pick(['#77e0ea','#59ccea','#4bb8df','#459ed2']));
    if(rand()<.2)ripples.push([x,y,rand()*7]);
    if(abs(y-OY)<28)continue;
    if(rand()<.16){
      let l=pick([-1,1]),g=OX+u+l*(r-n(11,15));
      if(rand()<.49)stone(g,j,n(2,6),true);
      else {
        for(let b=0;b<4;b++){
          let a=g+n(-2,2),v=y-n(3,9);line(a,y,a+n(-2,2),v,'#237841',2);line(a,y-1,a+1,v,'#a8db51');
          if(rand()<.3){box(a,v-3,2,4,'#ac5736');box(a,v-3,1,3,'#f6af41')}
        }
      }
    }
    if(rand()<.088){
      let a=OX+u+pick([-1,1])*(r-n(17,23));
      oval(a,y,4,2,'#217c86');oval(a,y-1,4,2,'#62bd50');box(a-2,y-3,4,1,'#c4ef68');box(a+2,y-1,3,1,'#3596ac');
      if(rand()<.38)flower(a-1,y-4,3,true)
    }
  }
}
