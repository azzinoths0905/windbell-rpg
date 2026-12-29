// Static interactions, actors and encounter tiles use the same coordinates as the atlas.
const entities=[
 {id:'elder',x:3,y:0,name:'松老师',type:1},
 {id:'host',x:7,y:-4,name:'芙拉同学',type:2},
 {id:'captain',x:2,y:-39,name:'小宇同学',type:3},
 {id:'coach',x:37,y:-17,name:'林老师',type:4},
 {id:'cat',x:-2,y:1,name:'橘子'},
 {id:'inn',x:40,y:-6,name:'用餐处',door:true},
 {id:'moon',x:5,y:-5,name:'点心摊',door:true},
 {id:'shop',x:40,y:-18,name:'体育馆 · 器材室',door:true},
 {id:'well',x:-5,y:-21,name:'御碑亭',door:true},
 {id:'isle',x:11,y:-10,name:'岛亭',door:true},
 {id:'west',x:-11,y:3,name:'旧木箱',chest:true},
 {id:'herb',x:5,y:-52,name:'点心箱',chest:true},
 {id:'band',x:23,y:-11,name:'南楼宝箱',chest:true},
 {id:'spring',x:50,y:-22,name:'补给箱',chest:true},
 {id:'bud',x:-12,y:-10,name:'芽豆兽',monster:0},
 {id:'bee',x:2,y:-32,name:'灯羽蜂',monster:1},
 {id:'bud2',x:34,y:-16,name:'芽豆兽',monster:0},
 {id:'bee2',x:24,y:-30,name:'灯羽蜂',monster:1},
 {id:'boss',x:round(stadium.x),y:round(stadium.y),name:'荆冠鹿王',monster:2}
];
const find=id=>entities.find(e=>e.id===id);
const SAVE='bell-gaoqiao:v1',START={plan:3,x:0,y:1,dir:0,hp:38,mp:12,exp:0,gold:12,herbs:2,dew:1,quest:0,defeated:[],chests:[],steps:0,well:false,racket:false};
function fresh(){return {...START,defeated:[],chests:[]}}
function loadSave(){
  try{
    const s=JSON.parse(localStorage.getItem(SAVE));
    if(s&&Array.isArray(s.defeated)&&Array.isArray(s.chests)&&Number.isInteger(s.x)&&s.hp>0){
      // Previous plans used different tiles. Keep progress and the existing +3 upgrade.
      if(s.plan!==START.plan){
        Object.assign(s,{plan:START.plan,x:START.x,y:START.y,dir:START.dir});
        s.racket=Boolean(s.racket||s.blade);delete s.blade
      }
      return {...fresh(),...s}
    }
  }catch{}
  return fresh()
}
let P=loadSave(),canSave=true,mode='field',menu='',sel=0,message=null,battle=null;
let motion=null,route=[],target=null,toast='',toastT=0,fx=0,fxTint='',locked=0;
let presses=[],nextStep='',touchDir=-1,interactWait=false,lastGoal=null;
const level=()=>1+(P.exp>=10)+(P.exp>=24)+(P.exp>=46);
const maxHP=()=>38+(level()-1)*8, maxMP=()=>12+(level()-1)*3;
const attack=()=>10+3*(level()-1)+(P.chests.includes('band')?4:0)+(P.racket?3:0);
const cleared=()=>P.defeated.length>=2;
const alive=e=>e.monster===undefined||!P.defeated.includes(e.id);
const between=(a,b)=>abs(a.x-b.x)+abs(a.y-b.y);
const reach=(x,y,e)=>e.id==='isle'?x===7&&abs(y+11)<=1:abs(x-e.x)+abs(y-e.y)<=1;
function zone(){
  let {x,y}=P;
  const bridge=bridgeAt(x,y);
  if(bridge)return bridge[2];
  if(y<=-33)return x<4?(x< -5?'综合楼':'篮球场'):'操场';
  if(x>=52)return '宿舍区';
  if(x>=30&&y> -30)return y>=-14?'用餐处':'体育馆';
  if(y<=-30)return x< -5?'综合楼':'操场南路';
  if(x<=-11)return y>=-3?'实验楼':'求是楼';
  if(y<=-18&&x<0)return '御碑亭';
  if(x>=15&&x<30&&y> -16)return '南大楼';
  if(x>2&&x<=15&&y< -7)return y> -16?'岛亭':'行政楼';
  if(y>=1&&abs(x)<8)return '南门';
  return '高桥园'
}
function goal(){
  if(P.quest===3)return ['风铃再响','自由探索高桥园',null];
  if(P.quest===2)return ['带回风铃','把风铃交给松老师','elder'];
  if(!P.quest)return ['消失的风铃','与松老师交谈','elder'];
  if(!cleared())return ['收集两簇萤火','击败校园魔物  '+P.defeated.length+'/2',entities.filter(e=>e.monster<2&&alive(e)).sort((a,b)=>between(a,P)-between(b,P))[0]?.id];
  return ['操场上的鹿影','前往操场挑战鹿王','boss']
}
function save(){
  try{localStorage.setItem(SAVE,JSON.stringify(P));canSave=true}
  catch{canSave=false}
}
function notify(t,duration=2){toast=t;toastT=duration}
function flash(tint='#fff9e0',dur=.3){fx=dur;fxTint=tint}
function stop(){route=[];target=null;nextStep='';interactWait=false;presses=[];touchDir=-1;lastGoal=null}
function warp(x,y,dir=0){stop();motion=null;Object.assign(P,{x,y,dir});flash('#fffbd9',.65);save()}
function rest(){P.hp=maxHP();P.mp=maxMP();save()}
function facing(x,y){
  const dx=x-P.x,dy=y-P.y;
  return abs(dx)>abs(dy)?(dx<0?1:2):(dy<0?3:0)
}
function solid(x,y){
  if(!bounds(x,y)||blocked.has(grid(x,y)))return true;
  return entities.some(e=>e.x===x&&e.y===y&&alive(e))
}
function routeTo(x,y,obj=null){
  // Integer travel costs keep the guide on paths and bridges when a lawn is also passable.
  const head={x:P.x,y:P.y},buckets=[[head]],costs=new Map([[grid(P.x,P.y),0]]),pos={x,y};
  let best=head,bestD=Infinity;
  search:for(let cost=0;cost<buckets.length;cost++){
    for(const a of buckets[cost]||[]){
      if(cost!==costs.get(grid(a.x,a.y)))continue;
      const l=between(a,pos);
      if(l<bestD){best=a;bestD=l}
      if(obj?reach(a.x,a.y,obj):!l){best=a;bestD=0;break search}
      for(let j of [2,1,3,0]){
        const u=a.x+dirs[j][0],v=a.y+dirs[j][1],k=grid(u,v);
        const next=cost+(paved.has(k)?2:3);
        if(costs.get(k)<=next||solid(u,v))continue;
        costs.set(k,next);(buckets[next]??=[]).push({x:u,y:v,parent:a,dir:j})
      }
    }
  }
  const path=[];
  for(let node=best;node.parent;node=node.parent)path.unshift(node.dir);
  return {path,best,bestD}
}
function go(x,y,e=null){
  stop();
  const {path,best,bestD}=routeTo(x,y,e);
  if(e&&bestD){notify('前方被挡住了');return}
  route=path;target=e;
  lastGoal={x:best.x,y:best.y};
  if(!path.length&&!motion){
    lastGoal=null;
    if(e){target=null;interact(e)}
    else if(x===P.x&&y===P.y)action()
  }
}
function track(){
  const id=goal()[2];
  if(!id){openMenu('quest');return}
  let e=find(id);go(e.x,e.y,e)
}
function nearby(){
  const arr=entities.filter(e=>alive(e)&&reach(P.x,P.y,e));
  const [dx,dy]=dirs[P.dir];
  return arr.find(e=>e.x===P.x+dx&&e.y===P.y+dy)||arr[0]
}
function action(){
  if(motion){stop();interactWait=true;return}
  const e=nearby();
  if(e)interact(e);
  else if(!P.quest&&between(P,find('elder'))<6)track();
  else{
    const closest=entities.filter(e=>alive(e)&&between(e,P)<=3&&(!e.chest||!P.chests.includes(e.id))).sort((a,b)=>between(P,a)-between(P,b))[0];
    if(closest)go(closest.x,closest.y,closest);
    else notify('靠近人物、宝箱或魔物再交互')
  }
}
function step(j){
  let [dx,dy]=dirs[j],x=P.x+dx,y=P.y+dy;P.dir=j;
  if(solid(x,y)){
    const e=entities.find(e=>e.x===x&&e.y===y&&alive(e));
    if(e?.monster!==undefined)interact(e);
    else if(e)notify('交互  ·  '+e.name,.75);
    return
  }
  motion={dx,dy,t:0,dur:route.length?.093:.145};
  P.x=x;P.y=y;P.steps++
}
function updateField(dt){
  if(motion){
    motion.t+=dt;
    if(motion.t>=motion.dur){
      motion=null;
      if(!route.length){lastGoal=null;save()}
      if(target&&!route.length){const a=target;target=null;interact(a);return}
      if(interactWait){interactWait=false;action();return}
    }
  }
  if(!motion&&mode==='field'){
    if(route.length)step(route.shift());
    else if(nextStep!==''||presses.length||touchDir!==-1){
      const j=nextStep!==''?nextStep:touchDir!==-1?touchDir:presses[presses.length-1];nextStep='';step(j)
    }
  }
}
function talk(name,pages,after=null,portrait=undefined){
  stop();mode='talk';message={name,pages,idx:0,after,portrait};sel=0;toastT=0;cue('talk')
}
function advanceTalk(){
  if(++message.idx>=message.pages.length){
    const done=message.after;
    message=null;mode='field';cue('ok');if(done)done()
  }else cue('talk')
}
function interact(e){
  stop();P.dir=facing(e.x,e.y);
  if(e.monster!==undefined){
    if(!P.quest){notify('先到南门找松老师，点击委托可前往');return}
    if(e.id==='boss'&&!cleared()){talk('萤火结界',['鹿王在荆棘中沉睡。再收集 '+(2-P.defeated.length)+' 簇萤火，就能唤醒它。']);return}
    startBattle(e);return
  }
  if(e.chest){
    if(P.chests.includes(e.id)){notify('宝箱已经空了');return}
    P.chests.push(e.id);
    if(e.id==='herb')P.herbs+=2;
    if(e.id==='west')P.gold+=18;
    if(e.id==='spring'){P.dew++;rest()}
    save();cue('get');
    talk(e.name,[{west:'找到 18 枚金币！体育馆可以换碳纤球拍。',herb:'获得高桥松饼 × 2。可在书包或战斗中使用。',band:'获得运动护腕！已自动装备，攻击力 +4。',spring:'找到了运动饮料 × 1！坐下歇了一会儿，体力和魔力都恢复了。'}[e.id]]);return
  }
  switch(e.id){
    case 'elder':
      if(P.quest===0)talk('班主任 · 松老师',[
        '洛伊，南门的风铃不见了！早读前，有同学看见一头缠着荆棘的鹿叼着风铃，往北边的操场去了。',
        '用你的球拍收集两簇萤火，就能唤醒鹿王。先去求是楼旁找芽豆兽，再往北过清溪桥找灯羽蜂。'
      ],()=>{P.quest=1;save();cue('get');notify('已接下委托 · 点击任务可以寻路')},1);
      else if(P.quest===1)talk('班主任 · 松老师',[cleared()?'操场上的结界解开了。鹿王蓄力时，记得防御！':'求是楼旁和清溪桥北都有魔物。点右上角的校园图看看，也可以点委托直接前往。'],null,1);
      else if(P.quest===2)talk('班主任 · 松老师',['原来荆棘困住了鹿群，鹿王才来借风铃求救。你听，香樟树上又有鸟叫了。','叮铃——叮铃——  风铃回到了校门下。谢谢你，洛伊！'],()=>{P.quest=3;P.gold+=50;rest();save();cue('win');mode='end';sel=0},1);
      else talk('班主任 · 松老师',['风里有铃声，树下有鹿鸣。再去高桥园走一圈吧。'],null,1);
      break;
    case 'captain':
      talk('篮球队 · 小宇同学',[P.quest>=2?'谢谢你救了小鹿！来投个三分球吧。':'刚才训练时，我看见鹿王就在操场中央。它会低头蓄力，记得提前防御！'],null,3);break;
    case 'coach':
      talk('体育老师 · 林老师',['打球前先热身。器材室有碳纤球拍，南大楼边上还放了一副运动护腕。'],null,4);break;
    case 'inn':
      rest();flash();talk('用餐处',['午餐有热腾腾的菜饭和豆腐汤。体力和魔力全恢复了！']);break;
    case 'host':case 'moon':
      rest();flash();talk('美食社 · 芙拉同学',['这是我们社团做的高桥松饼，趁热吃吧！体力和魔力全恢复了。'],null,2);break;
    case 'isle':talk('岛亭',['石桥边传来一阵琴声，水面上的落花也跟着绕起圈来。']);break;
    case 'shop':openMenu('shop');break;
    case 'well':
      if(!P.well){P.well=true;P.dew++;save();cue('get');talk(e.name,['永乐御碑旁有一处校运会补给点。值勤的同学递给你一瓶运动饮料！'])}
      else talk(e.name,['一碑、二苑、三亭、四桥。站在亭里，能看见水面上晃动的蓝瓦倒影。']);break;
    case 'cat':talk('橘子',['喵呜……  小猫蹭了蹭你的运动鞋，又睡着了。']);break;

  }
}
const playerPoint=()=>{
  const t=motion?1-motion.t/motion.dur:0;
  const x=P.x-(motion?.dx||0)*t,y=P.y-(motion?.dy||0)*t;
  return {x:round(mx(x,y)),y:round(my(x,y))}
};
function onScreen(x,y,pad=50){return x>=camX-pad&&y>=camY-pad&&x<=camX+W+pad&&y<=camY+H+pad}
function sceneryFx(){
  for(let [x,y,b] of ripples){
    if(!onScreen(x,y))continue;
    const a=(b+time*1.1)%4;
    if(a<2){
      box(x-1,y+a*2,2+3*sin(a*PI/2),1,'#99eff4');box(x+4,y-2+a*2,2,1,'#92eafa');
      if(a>.5&&a<1.4)spark(x,y+a*2,2,'#e7fff6')
    }
  }
  for(let [x,y] of smoke)if(onScreen(x,y,50)){
    for(let i=0;i<4;i++){
      let t=(time*.41+i/4)%1;
      c.globalAlpha=.67*(1-t);oval(x+sin(t*5)*4+9*t,y-t*31,round(3+5*t),round(2+3*t),'#fffce7')
    }c.globalAlpha=1
  }
}
function pollen(){
  for(const [x,y] of flutters){
    if(!onScreen(x,y,78))continue;
    for(let k=0;k<13;k++){
      const t=(time*.21+hash(k,x))%1;
      let a=x+sin(t*5+k)*9+hash(k,y)*57-32+t*29,b=y-58+t*66;
      box(a,b,2,1,'#ff99a8');d(a+cos(k+time*4),b-1,'#ffefd1')
    }
  }
  for(let i=0;i<37;i++){
    const x=round(((i*151+time*(4+i%5))%670)+cos(time*.9+i)*3)-camX%60-15;
    const y=round((i*49+time*3)%490+sin(time*1.5+i)*6)-camY%41-6;
    let a=sin(i*18+time*2);
    if(a>.35){c.globalAlpha=a*.85;if(i%3===0)spark(camX+x,camY+y,2,'#fffcc1');else box(camX+x,camY+y,2,1,'#fffab1')}
  }c.globalAlpha=1;
  for(let [i,j,k] of [[-1,8,0],[1,-2,2],[5,-6,4],[-4,2,3],[2,-15,0],[-3,-21,1],[4,-27,4],[14,-32,1],[39,-39,2],[23,-9,1],[26,-22,4]]){
    let x=mx(i,j)+sin(time*.7+k)*11,y=my(i,j)+cos(time*1.5+k)*4-6;
    if(!onScreen(x,y))continue;
    let a=abs(sin(time*7+k))>.38?2:1;
    box(x-1,y,3,1,'#4a4344');box(x-a,y-a,a,2,'#ffdf77');box(x+1,y-a,a,2,'#fff7b1');d(x-a,y,'#ee8d46');d(x+a,y,'#ffaf3d')
  }
}
function drawActor(e,u,v){
  if(e.type!==undefined||e.id==='me'){
    const me=e.id==='me';
    let j=me?0:e.type,dir=me?P.dir:0,b=me&&motion&&motion.t<motion.dur*.72?1+(P.steps%2):0;
    shadow(u,v+6,10,3);
    c.drawImage(humans[j][dir][b],u-16,v-25+(me?0:round(.54*sin(time*2+j))));
    if(e.id==='elder'&&(P.quest===0||P.quest===2))actionPin(u,v-37);
  }else if(e.id==='cat'){shadow(u,v+6,9,2);catArt(u,v+6)}
  else if(e.chest){
    const open=P.chests.includes(e.id);chestArt(u,v+5,open);
    if(!open&&sin(3*time)>.2)spark(u+7,v-8);
  }else if(e.monster!==undefined){
    const boss=e.monster===2;
    shadow(u,v+6,boss?21:12,boss?5:3);
    const h=boss?48:28;
    if(boss&&!cleared())for(let i=0;i<16;i++)spark(u+cos(i*PI/8+time)*28,v-9+sin(i*PI/8+time)*15,2,'#d9fe8f');
    if(typeof enemiesArt!=='undefined')c.drawImage(enemiesArt[e.monster],u-h/2,round(v+7-h+sin(time*3+u)*1.5),h,h);
    else oval(u,v-4,10,10,'#665490')
  }
}
function drawField(){
  on(world);
  const a=playerPoint();
  // Include the south gate and its inscription in the opening camera.
  const pad=clamp(157-H/2,0,50)*max(0,1-abs(a.y-gy(START.y))/140);
  camX=clamp(round(a.x-W/2),0,mapWidth-W);camY=clamp(round(a.y-H/2+pad),0,mapHeight-H);
  c.save();c.translate(-camX,-camY);c.drawImage(fixed,0,0);
  sceneryFx();
  if(lastGoal&&route.length){
    let x=P.x,y=P.y;
    for(let i=0;i<min(9,route.length);i++){
      const dir=dirs[route[i]];x+=dir[0];y+=dir[1];
      if(i===route.length-1)break;
      const v=my(x,y)+2+round(sin(time*6-i*.5));
      diamond(mx(x,y),v, '#ce8941',2);diamond(mx(x,y),v-1,'#fffad0',1)
    }
    const u=mx(lastGoal.x,lastGoal.y),v=my(lastGoal.x,lastGoal.y);
    for(let k=0;k<4;k++){let dx=k%2?1:-1,dy=k<2?1:-1;box(u+dx*7-1,v+dy*6,4,2,'#fff9e2');box(u+dx*8,v+dy*5-1,2,4,'#fff9e2')}
  }
  const actors=entities.filter(e=>alive(e)&&onScreen(mx(e.x,e.y),my(e.x,e.y),65)).map(e=>({e,x:mx(e.x,e.y),y:my(e.x,e.y)}));
  actors.push({e:{id:'me'},x:a.x,y:a.y});actors.sort((a,b)=>a.y-b.y);
  for(let item of scenery){
    if(!onScreen(item.x+item.p.width/2,item.y+item.p.height/2,max(item.p.width,item.p.height)/2+5))continue;
    const z=item.depth?item.depth[a.x-item.x]:item.z;
    if(a.y+5<z&&a.y>(item.roofTop?.[a.x-item.x]??item.y+6)&&a.x>=item.x+3&&a.x<item.x+item.p.width-3)c.globalAlpha=.38;
    c.drawImage(item.p,item.x,item.y);c.globalAlpha=1
  }
  for(const r of actors)drawActor(r.e,r.x,r.y)
  pollen();c.restore();
}
