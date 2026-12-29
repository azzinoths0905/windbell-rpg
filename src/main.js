let soundOn=true;
try{soundOn=localStorage.getItem(SAVE+':sound')!=='off'}catch{}
const music=musicURLs.map(url=>{const m=new Audio(url);m.preload='auto';m.loop=true;m.volume=.3;return m});
let currentSong=-1,interacted=false;
function soundtrack(){
  const want=soundOn&&interacted&&!document.hidden?(mode==='battle'?1:0):-1;
  if(want===currentSong)return;
  if(currentSong!==-1)music[currentSong].pause();
  currentSong=want;
  if(want!==-1){
    const m=music[want];if(want===1)m.currentTime=0;
    m.play().catch(()=>{if(currentSong===want){currentSong=-1;interacted=false}})
  }
}

function toggleSound(){
  soundOn=!soundOn;try{localStorage.setItem(SAVE+':sound',soundOn?'on':'off')}catch{}
  if(soundOn){enableEffects();cue('ok')}soundtrack();notify(soundOn?'声音已开启':'已静音',1)
}
function tick(dt){
  time+=dt;toastT=max(0,toastT-dt);fx=max(0,fx-dt);locked=max(0,locked-dt);
  if(mode==='field')updateField(dt);
  if(mode==='battle')updateBattle(dt)
}
function draw(){
  if(mode==='battle')drawBattle();else drawField();
  hud();
  out.drawImage(world,0,0,screen.width,screen.height);
  out.drawImage(overlay,0,0,screen.width,screen.height);
  if(fx>0){out.globalAlpha=Math.min(.76,fx*1.55);out.fillStyle=fxTint;out.fillRect(0,0,screen.width,screen.height);out.globalAlpha=1}
  soundtrack();
}
function activate(){interacted=true;enableEffects();soundtrack()}
function moveKey(j){
  if(mode==='field'){route=[];target=null;lastGoal=null;presses=presses.filter(k=>k!==j);presses.push(j);nextStep=j}
  else if(mode==='map')mapKey(j);else if(mode==='battle')battleKey(j);
  else if(mode!=='talk')menuKey(j)
}
function accept(){
  if(locked>0)return;
  if(mode==='map')mapSelect();else if(mode==='field')action();else if(mode==='talk')advanceTalk();else if(mode==='battle')battleAccept();else menuAccept()
}
function back(){
  toastT=0;
  if(mode==='map')closeMenu();else if(mode==='field')openMenu('main');else if(mode==='talk')advanceTalk();else if(mode==='battle')battleBack();else menuBack()
}
const controlsMap={KeyW:3,ArrowUp:3,KeyA:1,ArrowLeft:1,KeyS:0,ArrowDown:0,KeyD:2,ArrowRight:2};
function fullscreen(){
  const r=document.documentElement;
  if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});
  else if(r.requestFullscreen)r.requestFullscreen().catch(()=>notify('请使用浏览器全屏'));
  else notify('请使用浏览器全屏')
}
window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return;
  let code=e.code;
  if(e.repeat){
    if(controlsMap[code]!==undefined||code==='Space')e.preventDefault();
    if(mode==='map'&&controlsMap[code]!==undefined)mapKey(controlsMap[code]);
    return
  }
  activate();
  if(controlsMap[code]!==undefined)moveKey(controlsMap[code]);
  else if(['Space','KeyZ','Enter','KeyE'].includes(code))accept();
  else if(['Escape','KeyX'].includes(code))back();
  else if(code==='KeyG'&&['field','map'].includes(mode))mode==='map'?closeMenu():openMap();
  else if(code==='KeyF')fullscreen();
  else if(code==='KeyM')toggleSound();
  else if(code==='KeyB'||code==='KeyI'){
    if(mode==='field')openMenu('bag');else if(mode==='menu'&&menu==='bag')menuBack()
  }else if(code==='KeyQ'&&mode==='field')track();
  else return;e.preventDefault();draw()
});
window.addEventListener('keyup',e=>{const j=controlsMap[e.code];presses=presses.filter(k=>k!==j)});
window.addEventListener('blur',()=>{presses=[];nextStep='';touchDir=-1});
document.addEventListener('visibilitychange',soundtrack);
window.addEventListener('resize',()=>{resize();draw()});
function point(e){const a=screen.getBoundingClientRect();return {x:(e.clientX-a.x)/a.width*U,y:(e.clientY-a.y)/a.height*V}}
function worldPoint(pt){
  const x=pt.x*W/U+camX,y=pt.y*H/V+camY;
  const objs=entities.filter(a=>{
    if(!alive(a))return false;
    const dx=abs(mx(a.x,a.y)-x),dy=y-my(a.x,a.y),tall=a.type!==undefined||a.door||a.monster!==undefined;
    if(a.id==='well'||a.id==='isle')return dx<41&&dy>=-67&&dy<9;
    if(a.id==='moon')return dx<=32&&dy>-44&&dy<9;
    return dx<(a.door?45:a.monster===2?24:12)&&dy>=-(a.id==='elder'||a.monster===2?46:a.door?90:tall?26:18)&&dy<=9
  });
  const obj=objs.find(a=>!a.door)||objs[0];
  return {...toTile(x-OX,y-OY),obj}
}
screen.addEventListener('pointerdown',e=>{
  if(e.button>0)return;
  e.preventDefault();screen.setPointerCapture?.(e.pointerId);activate();
  const pt=point(e),h=hits.find(r=>within(pt,r));
  if(h){
    if(/^dir/.test(h.id)){const j=Number(h.id.slice(-1));stop();touchDir=j;nextStep=j}
    else h.fn(pt)
  }else if(mode==='field'){
    const {x,y,obj}=worldPoint(pt);if(obj)go(obj.x,obj.y,obj);else go(x,y)
  }else if(mode==='talk')accept();
  else if(mode==='battle'&&battle.phase==='done')accept();
  draw()
});
screen.addEventListener('pointermove',e=>{
  const pt=point(e),h=hits.find(r=>within(pt,r));
  if(touchDir!==-1&&h?.id.startsWith('dir'))touchDir=Number(h.id.slice(-1));
  hover=h?.id||null;
  screen.style.cursor=h||mode==='talk'||(mode==='field'&&worldPoint(pt).obj)?'pointer':'default';
  if(h?.id.startsWith('opt')&&e.pointerType==='mouse')sel=Number(h.id.slice(3))
});
for(const k of ['pointerup','pointercancel','lostpointercapture'])screen.addEventListener(k,()=>{touchDir=-1;if(compact)hover=null});
window.render_game_to_text=()=>JSON.stringify({
  mode,area:zone(),coordinates:'16 px per tile, +x east, -y north. South gate (0,9), field (24,-45)',player:{...P,equipment:equipment(),maxHP:maxHP(),maxMP:maxMP(),level:level(),attack:attack(),moving:!!motion,route:route.length},
  goal:goal(),atlas:mode==='map'?{cursor:mapCursor,landmarks:mapLabels}:undefined,adjacent:nearby()?.id,entities:entities.filter(e=>alive(e)&&onScreen(mx(e.x,e.y),my(e.x,e.y),8)).map(e=>[e.id,e.x,e.y]),
  blockedDirections:dirs.map(([x,y])=>solid(x+P.x,y+P.y)),speaker:message?.name,dialog:message?.pages[message.idx],
  menu,selected:sel,choices:mode==='menu'||mode==='end'?menuData().options.map(a=>a[0]):mode==='battle'&&battle.phase==='pick'?moves().map(a=>a[0]):undefined,
  battle:battle?{...battle,enemy:battle.enemy.name,heavy:heavy(),maxHP:stats[battle.enemy.monster].hp}:undefined,soundOn,toast:toastT>0?toast:undefined
});
let last=performance.now(),lastPaint=0;
window.advanceTime=(ms)=>{
  const frames=ceil(ms/16.667);
  for(let i=0;i<frames;i++)tick(ms/frames/1000);
  last=performance.now();draw()
};
function loop(now){
  let dt=min(.065,max(0,(now-last)/1000));last=now;tick(dt);
  if(now-lastPaint>31||motion||fx>0||mode==='battle'&&battle.timer>0){draw();lastPaint=now}
  requestAnimationFrame(loop)
}
const enemiesArt=[budSprite(),beeSprite(),stagSprite()];
resize();generate();draw();
document.fonts.load('12px Bell','高桥园 HP').then(draw);
requestAnimationFrame(loop);
