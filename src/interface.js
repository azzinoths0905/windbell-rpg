// The HUD is painted on its own pixel grid. Every button is also a touch target.
const navy='#111e30',night='#203046',edge='#503b32',cream='#fff1c7',gold='#ffcf62',muted='#b5c9cd',white='#fffaf0';
const iconInk={k:'#141b2c',o:'#783f2a',s:'#b66836',l:'#eb9c47',y:'#ffd36a',w:'#fff1bd',b:'#7c4e39',a:'#8ddde5',c:'#49a7c1',h:'#2a779c',g:'#fff6d9',r:'#ff5a54',p:'#ffa170',m:'#a02b46',v:'#efbf62',d:'#ced6ba',n:'#9b995e',q:'#abd94d',f:'#4ba15d'};
const icons={
 heart:['.mm.mm..','mrrmrrm.','rprrrrrm','rrrrrrrm','.rrrrrm.','..rrrm..','...rm...','...m....'],
 mp:['...a....','..aac...','..aac...','.aaacc..','.agacch.','aagacchh','haaccchh','.hccchh.','..hhhh..'],
 coin:['..oooo..','.oyyvlo.','oywyyvlo','oyvllylo','oyvllylo','ovyylvlo','.olvvlo.','..oooo..'],
 bag:['......kkkkk......','.....kwvvvwk.....','....kkkaaakkk....','...kaawwwwwaak...','..kacchhhhhccak..','..kcahhhyyhhack..','..kachhhywhhcak..','.kkahhhhhhhhhakk.','kahhwwwwwwwwwhhak','kachkccccccckhcak','kchhkaaaayyakhhck','kchhkchhhyyckhhck','khhhkchhhhhckhhhk','.kkhkccccccckhkk.','...khhhhhhhhhk...','....kkkkkkkkk....'],
 sound:['.......g.......','......gg...g...','.....ggg....g..','....gggg..g..g.','.ggggggg...g.g.','.ggggggg...g.g.','.ggggggg...g.g.','.ggggggg...g.g.','.ggggggg...g.g.','....gggg..g..g.','.....ggg....g..','......gg...g...','.......g.......'],
 mute:['.......g.......','......gg.......','.....ggg.......','....gggg.......','.ggggggg..r...r','.ggggggg...r.r.','.ggggggg....r..','.ggggggg...r.r.','.ggggggg..r...r','....gggg.......','.....ggg.......','......gg.......','.......g.......'],
 menu:['.gggggggggggg.','gggggggggggggg','..............','..............','..............','gggggggggggggg','gggggggggggggg','..............','..............','..............','gggggggggggggg','.gggggggggggg.'],
 pin:['...yyyyy...','..ywwyyyy..','.ywwyyyyyy.','.ywyyooyyy.','.yyyo..oyy.','.yyyo..oyy.','.yyyyoooyy.','..yyyyyyy..','..yyyyyyy..','...yyyyy...','....yyy....','.....y.....'],
 scroll:['..kkkkkkkkkkkk...','.kyrrrrrrrrrrrk..','.kyggggggggggsk..','kkkggggggggggsk..','.kygghhhhhgggsk..','.kyggggggggggsk..','kkkgghhhhhgggsk..','.kyggggggggggsk..','.kygghhhgggrgsk..','kkkgggggggrrgsk..','.kyggggggrrggsk..','.kygggggrrgggsk..','.kyggggbyggggsk..','.kygggkggggggsk..','.kysssssssssssk..','..kkkkkkkkkkkk...'],
 racket:['.......kkkkk..','......kwwywwk.','.....kwababawk','.....kwbababwk','.....kyababawk','.....kwbababwk','.....kwababawk','.....kkwwywwk.','....kykkkkkk..','...kyk........','..krk.........','.krk..........','krk...........','kk............'],
 magic:['......w.......','......w....y..','.....wgw......','....wagaw.....','...wagggaw....','.wwagggggaww..','...wagggaw....','....wagaw..w..','.....wgw..www.','..y...w....w..','......w.......','....a.........','...c..........'],
 cake:['..............','....kkkkkk....','..kkwwwwwwkk..','.kwyywywywywk.','klywylyylywylk','kyylyywylyyyyk','klyywlyyywyylk','kslyyyyyyyylsk','koslllllllsook','ksswooooowsssk','.kslllllllsok.','..kksssssokk..','....kkkkkk....','..............'],
 bottle:['.....kkkkk....','.....krrrk....','.....kgggk....','....kgwwwgk...','...kgwaaaagk..','...kggaaaahk..','...kgggggggk..','...khawwabhk..','...khwwwwahk..','...khawwaahk..','...kgggggggk..','...kgwaaaahk..','...kgaaccchk..','....kkkkkk....'],
 run:['.......ww....','......wwww...','.......ww....','...wwwww.....','..wwwww.ww...','.ww.www..ww..','....ww....ww.','...wwww......','..ww..ww.....','..w....ww....','.ww.....ww...','ww......ww...'],
 close:['gg......gg','ggg....ggg','.ggg..ggg.','..gggggg..','...gggg...','...gggg...','..gggggg..','.ggg..ggg.','ggg....ggg','gg......gg']
};
let hits=[],hover=null,cursorPos=null;
function ico(name,x,y,z=1){
  let ar=icons[name];sprite(ar,iconInk,round(x-ar[0].length*z/2),round(y-ar.length*z/2),false,z)
}
function text(t,x,y,col=white,align='left',z=1,shade=true){
  t=String(t);c.font='12px Bell, monospace';c.textAlign=align;c.textBaseline='middle';
  c.save();c.translate(round(x),round(y));c.scale(z,z);
  if(shade){c.fillStyle='#101728';c.fillText(t,0,1)}
  c.fillStyle=col;c.fillText(t,0,0);c.restore()
}
function tw(t){c.font='12px Bell, monospace';return ceil(c.measureText(String(t)).width)}
function frame(x,y,w,h,bg=night,lit=false){
  x=round(x);y=round(y);w=round(w);h=round(h);
  cut(x+1,y+2,w,h,'#151a265e',4);cut(x,y+1,w,h,'#201a29',4);
  cut(x,y,w,h,'#172033',4);cut(x+1,y+1,w-2,h-2,lit?'#ffeeb1':'#daaa66',3);
  cut(x+1,y+1,w-2,h-4,lit?'#fffabe':'#fff1c6',3);
  cut(x+2,y+2,w-4,h-4,'#744936',3);cut(x+3,y+3,w-6,h-6,'#121d30',2);
  cut(x+4,y+4,w-8,h-8,bg,2);
  box(x+6,y+4,w-12,1,lit?'#637375':'#3a4758')
}
function hit(x,y,w,h,fn,id){
  hits.push({x,y,w,h,fn,id})
}
const within=(pt,r)=>pt&&pt.x>=r.x&&pt.x<r.x+r.w&&pt.y>=r.y&&pt.y<r.y+r.h;
function buttonIcon(name,x,y,size,fn){
  frame(x,y,size,size,hover===name?'#435269':night,hover===name);
  ico(name,x+size/2,y+size/2);
  hit(x-1,y-2,size+2,size+4,fn,name)
}
function bar(x,y,w,val,total,hp=true){
  const a=hp?['#a6384b','#f85b52','#ff9a76']:['#2760a5','#3aaaf2','#8de4ff'];
  let l=ceil((w-2)*clamp(val/total,0,1));
  cut(x,y,w,6,'#101828',1);box(x+1,y+1,w-2,4,'#435165');
  box(x+1,y+1,l,4,a[0]);box(x+1,y+1,l,3,a[1]);box(x+1,y+1,l,1,a[2]);
}
function status(x=11,y=10){
  let w=compact?105:133;
  frame(x,y,w,46);
  let xx=x+7;
  if(!compact){
    cut(x+6,y+6,34,34,'#111a2b',2);cut(x+7,y+7,32,32,'#547585',2);
    cut(x+8,y+8,30,30,'#385060',1);
    for(let j=0;j<6;j++)box(x+8,y+14+4*j,30,4,'hsl('+(185+j*3)+' 26% '+(34+j*4)+'%)');
    c.drawImage(humans[0][0][0],0,0,32,29,x+7,y+9,32,29);
    xx=x+44;
  }
  let r=x+w-8,ww=r-xx;
  text('洛伊',xx,y+12,cream);text('Lv.'+level(),r,y+12,gold,'right');
  for(let j=0;j<2;j++){
    const v=j?P.mp:P.hp,total=j?maxMP():maxHP(),yy=y+24+j*11;
    ico(j?'mp':'heart',xx+4,yy);bar(xx+10,yy-3,ww-42,v,total,!j);
    text(v+'/'+total,r+1,yy,white,'right')
  }
}
function hint(txt,label,x,y){
  let w=tw(txt)+9;
  cut(x,y-8,w,16,'#141928',2);cut(x+1,y-7,w-2,14,'#b89b70',2);cut(x+1,y-7,w-2,12,'#ffefc6',2);
  text(txt,x+w/2,y-1,'#272538','center',1,false);text(label,x+w+4,y);
  return x+w+tw(label)+13
}
function diamond(x,y,col=gold,s=2){for(let j=-s;j<=s;j++)box(x-s+abs(j),y+j,(s-abs(j))*2+1,1,col)}
function fieldHUD(){
  const p=compact?6:11;
  status(p,p);
  let k=compact?26:29;
  let x=U-p-k;
  buttonIcon('menu',x,p,k,()=>openMenu('main'));
  buttonIcon(soundOn?'sound':'mute',x-k-4,p,k,toggleSound);
  buttonIcon('bag',x-2*k-8,p,k,()=>openMenu('bag'));
  buttonIcon('map',x-3*k-12,p,k,openMap);
  const loc=zone(),w=tw(loc)+45;
  if(midX-w/2>p+(compact?105:133)+5){
    const a=round(midX-w/2),b=p+1;
    cut(a,b+1,w,21,'#14253166',6);cut(a,b,w,21,'#132337d9',6);
    box(a+7,b,w-14,1,'#fde3a1');box(a+7,b+20,w-14,1,'#f5c77e');
    diamond(a,b+10);diamond(a+w-1,b+10);ico('pin',a+15,b+10);text(loc,a+26,b+10,cream)
  }
  const [a,b,t]=goal(),qw=compact?max(108,tw(b)+21):max(128,tw(b)+43);
  const qy=compact?59:V-53,qh=compact?34:42;
  const near=nearby();
  if(!compact){
    frame(p,qy,qw,qh,hover==='goal'?'#334757':night);
    ico('scroll',p+17,qy+20);
    text(a,p+32,qy+13,gold);text(b,p+32,qy+28);
    box(p+qw-16,qy+10,3,1,gold);box(p+qw-14,qy+11,3,1,gold);box(p+qw-12,qy+12,3,2,gold);box(p+qw-14,qy+14,3,1,gold);box(p+qw-16,qy+15,3,1,gold)
  }else{
    cut(p,qy-3,qw,22,'#142339db',3);diamond(p+8,qy+7);text(b,p+15,qy+7,cream)
  }
  hit(p,qy-3,qw,qh+4,track,'goal');
  if(compact){
    controls()
  }else{
    const l=tw('WASD移动空格交互Esc菜单')+13*3+9*2,x=U-p-l-18,y=V-p-24;
    cut(x,y,l+18,24,'#102334cf',4);
    let m=hint('WASD','移动',x+9,y+12);
    let h=hint('空格','交互',m,y+12);hint('Esc','菜单',h,y+12);
    hit(x,y,m-x,24,()=>openMenu('help'),'movehint');
    hit(m,y,h-m,24,action,'actionhint');hit(h,y,U-p-h,24,()=>openMenu('main'),'menuhint')
  }
  if(near&&!motion&&!route.length&&!toastT){
    const label=near.name,w=tw(label)+25,y=round((playerPoint().y-camY+18)*V/H);
    cut(midX-w/2,y,w,21,'#142332e8',4);diamond(midX-w/2+8,y+10);
    text(label,midX-w/2+15,y+10,cream);
    hit(midX-w/2,y,w,21,action,'act')
  }
}
function controls(){
  let x=47,y=V-51;
  c.globalAlpha=.8;
  for(let i=0;i<4;i++){
    let [dx,dy]=dirs[i],u=x+dx*25,v=y+dy*25;
    cut(u-13,v-13,26,26,'#12263b',4);cut(u-12,v-12,24,24,'#ffeac6',3);cut(u-11,v-11,22,22,touchDir===i?'#628482':'#20334a',3);
    for(let j=-4;j<=4;j++)for(let k=0;k<3;k++)d(u+(4-abs(j)-k)*dx+j*dy,v+(4-abs(j)-k)*dy+j*dx,cream);
    hit(u-14,v-14,28,28,()=>{},'dir'+i)
  }
  const u=U-39,v=V-48;
  oval(u,v,21,21,navy);oval(u,v,19,19,cream);oval(u,v,18,18,'#873630');oval(u,v-2,16,16,'#cb553c');
  text('A',u,v-1,cream,'center',2);hit(u-24,v-24,48,48,action,'act');c.globalAlpha=1
}
function writeLines(t,w){
  const rows=[];let cur='';
  for(let a of t){
    if(a==='\n'||tw(cur+a)>w){rows.push(cur);cur=''}
    if(a!=='\n')cur+=a
  }if(cur)rows.push(cur);return rows
}
function dialog(){
  const w=min(U-20,440),x=midX-floor(w/2),msg=message.pages[message.idx],pic=message.portrait!==undefined&&!compact;
  const offset=pic?83:16,rows=writeLines(msg,w-offset-19),h=max(pic?84:69,50+rows.length*16),y=V-h-14;
  frame(x,y,w,h);
  if(pic){
    cut(x+10,y+10,62,62,'#43596a',3);
    c.drawImage(humans[message.portrait][0][0],0,0,32,31,x+9,y+10,64,62)
  }
  text(message.name,x+offset,y+17,gold);
  if(message.pages.length>1)text(message.idx+1+' / '+message.pages.length,x+w-17,y+17,muted,'right');
  rows.forEach((t,i)=>text(t,x+offset,y+37+i*16,white));
  const a=x+w-20,b=y+h-16+round(sin(time*5)*1.5);
  for(let i=0;i<4;i++)box(a+i,b+i,7-i*2,1,gold)
}
function hud(){
  on(overlay);c.clearRect(0,0,U,V);hits=[];
  if(mode==='field')fieldHUD();
  else if(mode==='map')mapHUD();
  else if(mode==='talk')dialog();
  else if(mode==='battle')battleHUD();
  else menuHUD();
  if(toastT>0){
    const w=tw(toast)+24,y=mode==='field'?V- (compact?117:89):max(6,midY-114);
    cut(midX-w/2,y,w,24,'#142332f5',4);text(toast,midX,y+12,cream,'center')
  }
}
function openMenu(k,s=0){
  stop();menu=k;mode='menu';sel=s;toastT=0;cue('ok')
}
function closeMenu(){const atlas=mode==='map';mode='field';if(atlas)resize();menu='';sel=0;toastT=0;cue('tap')}
function menuBack(){
  if(mode==='end'||menu==='main'||menu==='bag'){closeMenu();return}
  if(menu==='reset'){openMenu('main',5);return}
  openMenu('main',menu==='help'?2:menu==='quest'?1:0)
}
function purchase(i){
  if(i===3){closeMenu();return}
  let cost=[5,8,25][i];
  if(i===2&&P.racket){notify('已经装备碳纤球拍了');return}
  if(P.gold<cost){notify('金币不够');return}
  if(i===2)P.racket=true;
  if(i===1)P.dew++;
  if(i===0)P.herbs++;
  P.gold-=cost;cue('get');save();
  notify(['松饼 +1','运动饮料 +1','已装备碳纤球拍，攻击力 +3'][i])
}
function equipment(){
  const list=['深蓝运动校服','运动鞋',P.racket?'碳纤球拍':'训练球拍'];
  if(P.chests.includes('band'))list.push('运动护腕');
  if(P.quest===2)list.push('风铃');
  return list
}
function menuData(){
  if(mode==='end')return {title:'风铃再响',lines:['完成高桥园的委托，获得 50 枚金币！','行走 '+P.steps+' 步    战胜 '+P.defeated.length+' 只魔物    宝箱 '+P.chests.length+'/4'],options:[
    ['继续探索',closeMenu],['重新冒险',()=>openMenu('reset')]
  ]};
  if(menu==='main')return {title:'风铃物语',lines:[zone()+'    ·    '+(canSave?'进度自动保存':'本次无法保存进度')],options:[
    ['书包与装备',()=>openMenu('bag'),'bag'],['当前委托',()=>openMenu('quest'),'scroll'],['操作说明',()=>openMenu('help'),'map'],
    [document.fullscreenElement?'退出全屏':'切换全屏',fullscreen],['回到南门',()=>{closeMenu();warp(START.x,START.y);notify('回到了高桥园')}],['重新开始',()=>openMenu('reset')]
  ]};
  if(menu==='bag')return {title:'书包与装备',lines:[
    '洛伊  Lv.'+level()+'    攻击 '+attack(),
    '经验 '+P.exp+(level()===4?'':'/'+[0,10,24,46][level()])+'    金币 '+P.gold,
    '体力 '+P.hp+'/'+maxHP()+'    魔力 '+P.mp+'/'+maxMP(),
    equipment().slice(0,2).join('  ·  '),equipment().slice(2).join('  ·  ')
  ],options:[['松饼 ×'+P.herbs+'    体力 +30',()=>useFromBag(0),'cake'],['运动饮料 ×'+P.dew+'    魔力 +10',()=>useFromBag(1),'bottle'],['关闭',closeMenu]]};
  if(menu==='quest')return {title:goal()[0],lines:[['南门旁的松老师正在等你。',cleared()?'前往北边的操场，击败荆冠鹿王。':'打败两只魔物，收集萤火。求是楼旁、清溪桥北都能遇到魔物。','回到南门，把风铃交给松老师。','鹿群重获自由，铃声回到了高桥园。'][P.quest],P.quest===1?'萤火   '+min(P.defeated.length,2)+' / 2      宝箱   '+P.chests.length+' / 4':'宝箱   '+P.chests.length+' / 4'],options:[
    [P.quest===3?'继续探索':'前往目标',()=>{closeMenu();if(P.quest!==3)track()},'scroll'],['返回',menuBack]
  ]};
  if(menu==='shop')return {title:'体育馆 · 器材室',lines:['金币 '+P.gold+'    松饼 ×'+P.herbs+'    运动饮料 ×'+P.dew],options:[
    ['松饼   5 金币    体力 +30',()=>purchase(0),'cake'],
    ['运动饮料   8 金币    魔力 +10',()=>purchase(1),'bottle'],
    [P.racket?'碳纤球拍   已装备':'碳纤球拍 25 金币   攻击 +3',()=>purchase(2),'racket'],
    ['离开',closeMenu]
  ]};
  if(menu==='reset')return {title:'重新开始',lines:['重新开始会覆盖当前存档。'],options:[
    ['保留进度',menuBack],['确认重新开始',()=>{P=fresh();closeMenu();warp(START.x,START.y)}]
  ]};
  return {title:'操作说明',lines:[
    '点击地面移动，点击人物对话。点击委托可自动前往目标。',
    '方向键 / WASD 移动和选择，空格 / Z 确认，Esc / X 返回。',
    'G 地图  B 书包  Q 追踪  M 静音  F 全屏',
    '敌人蓄力时选择防御，下回合再反击。体力不足可以去点心摊休息。'
  ],options:[['知道了',menuBack]]}
}
function useFromBag(i){
  const k=useItem(i);
  if(typeof k==='number'){save();cue('heal');notify((i?'魔力 +':'体力 +')+k)}
  else notify(k)
}
function menuKey(j){
  const l=menuData().options.length;
  sel=(sel+(j===3||j===1?-1:1)+l)%l;cue('tap')
}
function menuAccept(){menuData().options[sel]?.[1]()}
function menuHUD(){
  const {title,lines,options}=menuData(),end=mode==='end';
  box(0,0,U,V,'#09142980');
  const w=min(U-18,menu==='help'?347:menu==='bag'?329:279);
  const portrait=menu==='bag'&&w>=250&&V>=295;
  const words=lines.flatMap(t=>writeLines(t,w-(portrait?100:33))),space=words.length*16;
  const step=min(29,floor((V-70-space)/options.length)),head=end?49:32;
  const h=head+space+options.length*step+25,x=midX-floor(w/2),y=midY-floor(h/2);
  frame(x,y,w,h);
  text(title,midX,y+(end?26:17),gold,'center',end?2:1);
  diamond(midX-(end?64:tw(title)/2+12),y+(end?26:17));diamond(midX+(end?64:tw(title)/2+12),y+(end?26:17));
  ico('close',x+w-17,y+16);
  hit(x+w-33,y,33,31,menuBack,'back');
  box(x+12,y+head-2,w-24,1,'#516372');
  if(portrait){
    const u=x+12,v=y+head+floor((space-75)/2)+3;
    cut(u,v,63,75,'#0e1d31',3);cut(u+1,v+1,61,73,'#709294',2);
    cut(u+2,v+2,59,71,'#415d71',2);
    for(let j=0;j<6;j++)box(u+2,v+41+5*j,59,5,'hsl('+(192-j*3)+' 27% '+(40+j*4)+'%)');
    shadow(u+31,v+68,15,3);
    c.drawImage(humans[0][0][0],0,0,32,34,u-1,v+3,64,68)
  }
  words.forEach((l,i)=>{
    const xx=portrait?x+85:menu==='help'?x+15:midX;
    text(l,xx,y+head+11+i*16,portrait&&(i===0||i>=3)?cream:muted,portrait||menu==='help'?'left':'center')
  });
  const y0=y+head+space+9;
  for(let i=0;i<options.length;i++){
    let yy=y0+i*step,a=x+12,b=w-24,active=i===sel;
    cut(a,yy,b,step-3,active?gold:'#425267',2);
    cut(a+1,yy+1,b-2,step-5,active?'#604836':'#293b51',2);
    if(options[i][2])ico(options[i][2],a+19,yy+(step-3)/2);
    text(options[i][0],midX+3,yy+(step-3)/2,active?gold:white,'center');
    if(active)diamond(a+b-13,yy+(step-3)/2,gold);
    hit(a,yy,b,step-1,()=>{sel=i;menuAccept()},'opt'+i)
  }
}
icons.map=[
  '.....kkk.......kk','...kkwgwkk...kkwk','.kkwwqwwwwkkkwgwk','kwggqqgwwwwwwggwk',
  'kggqqqgaawwgqgwwk','kgqqggaaaggrrrwwk','kqgggaawgwgrwrgwk','kwggaaggqwgrrrgqk',
  'kwgaagqqqgwgrggqk','kaaggggqggwggggwk','kaaggwggggwggwwwk','kggwwwkkggwgwkkwk',
  'kwwkkk..kkwkk..kk','kk........k......'
];
