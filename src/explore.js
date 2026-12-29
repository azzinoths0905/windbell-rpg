const entities=[
 {id:'elder',x:3,y:-1,name:'村长',type:1},
 {id:'host',x:-7,y:0,name:'旅店老板',type:2},
 {id:'cat',x:3,y:2,name:'橘子'},
 {id:'inn',x:-7,y:-2,name:'月牙旅店',door:true},
 {id:'moon',x:-9,y:-1,name:'旅店招牌',small:true},
 {id:'shop',x:4,y:-3,name:'蓝顶杂货铺',door:true},
 {id:'well',x:-4,y:4,name:'许愿井'},
 {id:'sign',x:6,y:-1,name:'路牌',small:true},
 {id:'west',x:-13,y:1,name:'旧木箱',chest:true},
 {id:'herb',x:22,y:6,name:'药草箱',chest:true},
 {id:'band',x:25,y:-6,name:'林间宝箱',chest:true},
 {id:'spring',x:39,y:5,name:'月光宝箱',chest:true},
 {id:'bud',x:18,y:0,name:'芽豆兽',monster:0},
 {id:'bee',x:25,y:1,name:'灯羽蜂',monster:1},
 {id:'bud2',x:27,y:-3,name:'芽豆兽',monster:0},
 {id:'bee2',x:37,y:2,name:'灯羽蜂',monster:1},
 {id:'seal',x:32,y:-2,name:'萤火之门'},
 {id:'boss',x:44,y:-3,name:'荆冠鹿王',monster:2}
];
const find=id=>entities.find(e=>e.id===id);
const SAVE='bell-woods:v1',START={x:0,y:0,dir:0,hp:38,mp:12,exp:0,gold:12,herbs:2,dew:1,quest:0,defeated:[],chests:[],steps:0,well:false,blade:false};
function fresh(){return {...START,defeated:[],chests:[]}}
function loadSave(){
  try{
    const s=JSON.parse(localStorage.getItem(SAVE));
    if(s&&Array.isArray(s.defeated)&&Array.isArray(s.chests)&&Number.isInteger(s.x)&&s.hp>0)return {...fresh(),...s}
  }catch{}
  return fresh()
}
let P=loadSave(),canSave=true,mode='field',menu='',sel=0,message=null,battle=null;
let motion=null,route=[],target=null,toast='',toastT=0,fx=0,fxTint='',locked=0;
let presses=[],nextStep='',touchDir=-1,interactWait=false,lastGoal=null;
const level=()=>1+(P.exp>=10)+(P.exp>=24)+(P.exp>=46);
const maxHP=()=>38+(level()-1)*8, maxMP=()=>12+(level()-1)*3;
const attack=()=>10+3*(level()-1)+(P.chests.includes('band')?4:0)+(P.blade?3:0);
const cleared=()=>P.defeated.length>=2;
const alive=e=>e.id==='seal'?!cleared():e.monster===undefined||!P.defeated.includes(e.id);
const between=(a,b)=>abs(a.x-b.x)+abs(a.y-b.y);
const reach=(x,y,e)=>(e.id==='well'?max(0,abs(x-e.x)-1)+max(0,abs(y-e.y)-1)<=1:abs(x-e.x)+abs(y-e.y)<=1);
const zone=()=>P.x<8?'风铃村':P.x<14?'风铃桥':P.x<32?'萤光林':'古树庭院';
function goal(){
  if(P.quest===3)return ['风铃再响','自由探索风铃村',null];
  if(P.quest===2)return ['带回风铃','把风铃交给村长','elder'];
  if(!P.quest)return ['消失的风铃','与村长交谈','elder'];
  if(!cleared())return ['点亮萤火之门','击败林中魔物  '+P.defeated.length+'/2',entities.filter(e=>e.x<32&&e.monster!==undefined&&alive(e)).sort((a,b)=>between(a,P)-between(b,P))[0]?.id];
  return ['古树的守卫','前往东边挑战鹿王','boss']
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
  if(y< -9||y>9||x< -15||x>49||blocked.has(grid(x,y)))return true;
  if(x===32&&!cleared())return true;
  return entities.some(e=>e.x===x&&e.y===y&&alive(e))
}
function routeTo(x,y,obj=null){
  let head={x:P.x,y:P.y},queue=[head],idx=0,seen=new Set([grid(head.x,head.y)]),best=head,bestD=Infinity;
  const pos={x,y};
  while(idx<queue.length){
    let a=queue[idx++],l=between(a,pos);
    if(l<bestD){best=a;bestD=l}
    if(obj?reach(a.x,a.y,obj):!l){best=a;bestD=0;break}
    for(let j of [2,1,3,0]){
      const u=a.x+dirs[j][0],v=a.y+dirs[j][1],k=grid(u,v);
      if(seen.has(k)||solid(u,v))continue;
      seen.add(k);queue.push({x:u,y:v,parent:a,dir:j})
    }
  }
  const path=[];
  for(let node=best;node.parent;node=node.parent)path.unshift(node.dir);
  return {path,best,bestD}
}
function go(x,y,e=null){
  stop();
  if(x>=32&&!cleared()&&P.x<32){
    e=find('seal');x=e.x;y=e.y;
  }
  if(x>7&&!P.quest){e=find('elder');x=e.x;y=e.y}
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
  if(x===8&&!P.quest){stop();go(3,-1,find('elder'));return}
  if(solid(x,y)){
    const e=entities.find(e=>e.x===x&&e.y===y&&alive(e));
    if(e?.monster!==undefined)interact(e);
    else if(x===32&&!cleared()){stop();interact(find('seal'))}
    else if(e)notify('交互  ·  '+e.name,.75);
    return
  }
  motion={dx,dy,t:0,dur:route.length?.126:.145};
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
    if(!P.quest){go(3,-1,find('elder'));return}
    startBattle(e);return
  }
  if(e.chest){
    if(P.chests.includes(e.id)){notify('宝箱已经空了');return}
    P.chests.push(e.id);
    if(e.id==='herb')P.herbs+=2;
    if(e.id==='west')P.gold+=18;
    if(e.id==='spring'){P.dew++;rest()}
    save();cue('get');
    talk(e.name,[{west:'找到了 18 枚金币！蓝顶杂货铺里有把好剑。',herb:'获得药草 × 2。可在背包或战斗中使用。',band:'获得赤铜护腕！已自动装备，攻击力 +4。',spring:'月光洒在你的肩头。体力和魔力已回满，获得月露 × 1。'}[e.id]]);return
  }
  switch(e.id){
    case 'elder':
      if(P.quest===0)talk('村长 · 松伯',[
        '洛伊，村口的风铃不见了！我看见一头缠着荆棘的鹿，叼着它跑过了东边的桥。',
        '打败林中两只魔物，收集萤火，就能打开通往鹿王的石门。拜托你把风铃带回来！'
      ],()=>{P.quest=1;save();cue('get');notify('已接下委托 · 沿木桥向东出发')},1);
      else if(P.quest===1)talk('村长 · 松伯',[cleared()?'萤火之门已经亮起。鹿王蓄力时，记得防御！':'过桥后沿小路向东走。点左下角的委托，就能跟着萤火找到魔物。'],null,1);
      else if(P.quest===2)talk('村长 · 松伯',['原来荆棘困住了鹿群，鹿王才来借风铃求救。你听，林子里又有鸟叫了。','叮铃——叮铃——  风铃回到了屋檐下。谢谢你，洛伊！'],()=>{P.quest=3;P.gold+=50;rest();save();cue('win');mode='end';sel=0},1);
      else talk('村长 · 松伯',['风里有铃声，林中有鹿鸣。今天也出门散散步吧。'],null,1);
      break;
    case 'host':case 'inn':
      rest();flash();talk('月牙旅店 · 芙拉',['热汤和软床，老样子！好好休息过后，体力和魔力已全部恢复。'],null,2);break;
    case 'moon':talk('月牙旅店',['旅人请进。今日空房，免费歇脚。']);break;
    case 'shop':openMenu('shop');break;
    case 'well':
      if(!P.well){P.well=true;P.dew++;save();cue('get');talk(e.name,['水桶里有一小瓶月露！可以恢复 10 点魔力。'])}
      else talk(e.name,['水中映着一张充满干劲的脸。']);break;
    case 'cat':talk('橘子',['喵呜……  小猫蹭了蹭你的靴子，又睡着了。']);break;
    case 'sign':talk('木桥路牌',['向东过桥是萤光林。林子北边的旧宝箱里，藏着一副赤铜护腕。']);break;
    case 'seal':talk('萤火之门',['两簇萤火可以唤醒石门。去林中击败魔物吧。  已收集 '+P.defeated.length+'/2']);break
  }
}
const playerPoint=()=>{
  const t=motion?1-motion.t/motion.dur:0;
  return {x:round(mx(P.x)-(motion?.dx||0)*16*t),y:round(my(P.y)-(motion?.dy||0)*16*t)}
};
function onScreen(x,y,pad=50){return x>=camX-pad&&y>=camY-pad&&x<=camX+W+pad&&y<=camY+H+pad}
function sceneryFx(){
  for(let [x,y,b] of ripples){
    if(!onScreen(x,y)||abs(y-OY)<27)continue;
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
  for(let i=0;i<37;i++){
    const x=round(((i*151+time*(4+i%5))%670)+cos(time*.9+i)*3)-camX%60-15;
    const y=round((i*49+time*3)%490+sin(time*1.5+i)*6)-camY%41-6;
    let a=sin(i*18+time*2);
    if(a>.35){c.globalAlpha=a*.85;if(i%3===0)spark(camX+x,camY+y,2,'#fffcc1');else box(camX+x,camY+y,2,1,'#fffab1')}
  }c.globalAlpha=1;
  for(let [i,j,k] of [[-10,-1,0],[-2,4,2],[5,5,4],[-3,-4,3],[15,3,0],[21,-3,1],[27,4,4],[36,1,1],[41,-4,2]]){
    let x=mx(i)+sin(time*.7+k)*11,y=my(j)+cos(time*1.5+k)*4-6;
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
  }else if(e.id==='seal'){
    for(let y=-23;y<=23;y++){let z=sin(time*3+y*.3);box(u+z*2-2,v+y,4,1,'#82fff879');box(u+z*2-1,v+y,1,1,'#eefff8')}
    actionPin(u,v-9)
  }else if(e.monster!==undefined){
    const boss=e.monster===2;
    shadow(u,v+6,boss?21:12,boss?5:3);
    const h=boss?48:28;
    if(typeof enemiesArt!=='undefined')c.drawImage(enemiesArt[e.monster],u-h/2,round(v+7-h+sin(time*3+u)*1.5),h,h);
    else oval(u,v-4,10,10,'#665490')
  }
}
function drawField(){
  on(world);
  const a=playerPoint();
  camX=clamp(round(a.x-W/2),0,mapWidth-W);camY=clamp(round(a.y-H/2-6),0,mapHeight-H);
  c.save();c.translate(-camX,-camY);c.drawImage(fixed,0,0);
  sceneryFx();
  if(lastGoal&&route.length){
    let x=P.x,y=P.y;
    for(let i=0;i<min(9,route.length);i++){
      const dir=dirs[route[i]];x+=dir[0];y+=dir[1];
      if(i===route.length-1)break;
      const v=my(y)+2+round(sin(time*6-i*.5));
      diamond(mx(x),v, '#ce8941',2);diamond(mx(x),v-1,'#fffad0',1)
    }
    const u=mx(lastGoal.x),v=my(lastGoal.y);
    for(let k=0;k<4;k++){let dx=k%2?1:-1,dy=k<2?1:-1;box(u+dx*7-1,v+dy*6,4,2,'#fff9e2');box(u+dx*8,v+dy*5-1,2,4,'#fff9e2')}
  }
  const actors=entities.filter(e=>alive(e)&&onScreen(mx(e.x),my(e.y),65)).map(e=>({e,x:mx(e.x),y:my(e.y)}));
  actors.push({e:{id:'me'},x:a.x,y:a.y});actors.sort((a,b)=>a.y-b.y);
  let k=0;
  for(let item of scenery){
    if(!onScreen(item.x,item.y,115))continue;
    while(k<actors.length&&actors[k].y+6<item.z){const r=actors[k++];drawActor(r.e,r.x,r.y)}
    if(a.y+6<item.z&&a.y>item.y-7&&a.x>=item.x-2&&a.x<=item.x+item.p.width+2)c.globalAlpha=.48;
    c.drawImage(item.p,item.x,item.y);c.globalAlpha=1
  }
  while(k<actors.length){const r=actors[k++];drawActor(r.e,r.x,r.y)}
  pollen();c.restore();
}
