// Battle sprites use a separate front-facing pose.
function poly(pts,f){
  const ys=pts.map(a=>a[1]);
  for(let y=min(...ys);y<=max(...ys);y++){
    let xs=[];
    for(let j=0;j<pts.length;j++){
      const [x1,y1]=pts[j],[x2,y2]=pts[(j+1)%pts.length];
      if(y>=min(y1,y2)&&y<max(y1,y2))xs.push(round(x1+(y-y1)*(x2-x1)/(y2-y1)))
    }
    xs.sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i+=2)box(xs[i],y,xs[i+1]-xs[i]+1,1,f)
  }
}
function bothSides(w,fn){for(let k=0;k<2;k++){c.save();if(k){c.translate(w,0);c.scale(-1,1)}fn(k);c.restore()}}
function budSprite(){
  const K='#382135',A='#8a3835',B='#c64923',C='#fa812d',D='#ffb432',E='#ffdb59',F='#fff29a',G='#11433a',H='#2c8e40',J='#83cb39',L='#c4ef55';
  return paint(64,64,()=>{
    bothSides(64,()=>{
      oval(19,57,8,5,K);oval(19,56,6,4,A);oval(17,56,4,3,C);
      oval(15,56,2,1,E);
      oval(11,43,7,7,K);oval(11,43,6,5,B);oval(10,42,5,4,D);oval(8,41,2,2,E);
    });
    oval(31,39,22,20,K);oval(31,38,21,19,A);oval(31,38,20,18,B);oval(31,36,20,17,C);
    oval(29,35,18,15,D);oval(27,33,14,13,E);oval(31,49,11,7,'#ffcc71');oval(31,48,10,6,F);
    bothSides(64,()=>{
      oval(22,39,3,5,K);oval(22,41,2,2,'#904235');box(20,36,2,3,'#fffeeb');d(23,39,'#ffe4a0');
      oval(17,44,3,1,'#fa6241');box(16,44,2,1,'#ff9c53');
      cut(14,33,4,2,F,1);d(17,34,F);
    });
    box(28,44,8,3,K);box(29,46,6,2,K);box(30,48,4,1,K);box(30,46,4,2,'#ef6852');box(28,43,2,1,K);box(34,43,2,1,K);
    bothSides(64,()=>{
      poly([[32,19],[27,18],[23,20],[15,20],[10,18],[13,24],[19,28],[26,27],[32,23]],G);
      poly([[31,21],[23,22],[14,21],[19,25],[25,25]],J);
      poly([[32,20],[28,18],[22,21],[20,24],[19,32],[27,30],[33,23]],G);
      poly([[32,20],[24,22],[21,29],[27,27]],H);line(23,26,29,21,J,2)
    });
    line(31,22,34,8,G,4);line(32,21,35,8,J,2);
    poly([[33,16],[36,9],[41,5],[48,3],[58,5],[51,14],[45,18],[38,19]],G);
    poly([[35,15],[39,9],[45,6],[55,6],[48,14],[41,17]],H);
    poly([[35,15],[39,9],[45,6],[55,6],[47,11],[41,11]],L);box(44,6,8,1,F);line(37,15,48,9,J);
    poly([[32,16],[25,9],[16,7],[7,10],[4,12],[14,18],[21,20],[33,18]],G);
    poly([[31,16],[22,10],[16,9],[7,12],[16,17],[24,18]],J);poly([[31,16],[22,10],[16,9],[7,12],[18,12]],L);
    line(30,17,14,12,H);box(14,10,5,1,F);
    oval(32,20,4,3,G);oval(32,19,3,2,J);box(30,18,3,1,L)
  })
}
function beeSprite(){
  const K='#242039',M='#493664',U='#765685',g='#e18a2c',Y='#ffce3e',L='#fff49c';
  return paint(64,64,()=>{
    bothSides(64,()=>{
      poly([[22,36],[12,31],[6,24],[2,11],[4,6],[10,5],[16,9],[24,18],[27,32]],K);
      poly([[22,34],[12,29],[7,22],[4,12],[6,8],[11,8],[19,16],[24,24]],'#6ab8d8');
      poly([[21,30],[10,23],[5,11],[8,7],[13,9],[21,20]],'#b7f4ff');
      box(7,10,3,5,'#ffffff');line(11,11,15,14,'#ffffff',2);
      line(11,18,22,30,'#73cbe2');
      oval(14,35,9,6,K);oval(14,35,7,4,'#66c0e3');oval(13,34,6,3,'#cffafb');box(9,33,4,1,'#ffffff');
      line(26,21,22,10,K,2);oval(21,9,3,3,K);oval(21,9,2,2,'#8b649e');d(20,8,L)
    });
    poly([[27,51],[31,63],[37,51]],K);
    oval(31,42,14,15,K);oval(31,42,12,13,g);
    for(let y=37;y<=54;y+=8){oval(31,y,y===53?8:12,3,K);box(25,y,11,2,M)}
    oval(31,47,10,3,g);oval(30,47,9,2,Y);box(26,46,6,1,L);
    bothSides(64,()=>{
      line(22,33,13,45,K,3);oval(14,45,5,5,K);oval(14,44,3,3,M);box(13,42,2,2,U);
      line(25,42,19,49,K,2);oval(19,50,3,3,K)
    });
    oval(31,29,17,14,K);oval(31,28,16,13,g);oval(30,27,14,12,Y);oval(30,23,11,6,L);
    bothSides(64,()=>{
      oval(23,28,7,8,K);oval(23,27,6,6,M);oval(24,27,4,5,K);
      box(24,27,2,4,'#ff563c');d(25,26,L);line(18,22,26,26,K,2);box(19,26,2,1,U)
    });
    box(29,34,6,2,K);box(29,36,1,2,'#fff6d9');box(34,36,1,2,'#fff6d9');
    cut(29,16,6,8,K,2);diamond(32,19,'#fc614d',2);d(32,18,L)
  })
}
function stagSprite(){
  const K='#1a1b39',D='#30264f',V='#57366f',X='#9e4a94',B='#214662',T='#267785',A='#3eb0a3',H='#8cdbc3',S='#ffecbc',C='#cacdb2',M='#949ab0',G='#d27132',Y='#fec14f',L='#ffef94';
  return paint(112,112,()=>{
    bothSides(112,()=>{
      poly([[51,66],[26,56],[16,57],[23,64],[18,76],[24,73],[27,85],[26,98],[20,104],[34,104],[38,86],[45,77]],K);
      poly([[48,67],[25,59],[26,68],[30,82],[29,95],[33,95],[37,80]],T);
      poly([[46,66],[25,59],[31,78],[40,74]],A);box(28,94,6,2,Y);box(25,101,5,1,V);
      poly([[50,57],[38,59],[31,73],[38,70],[36,80],[40,94],[36,107],[50,107],[51,96],[49,91],[53,74]],K);
      poly([[43,74],[39,80],[42,94],[40,99],[48,100],[47,90],[50,77]],M);
      poly([[42,76],[40,81],[43,94],[41,97],[46,97],[45,87],[49,78]],S);
      box(40,97,9,3,G);box(40,97,9,2,Y);box(41,97,2,2,L);box(39,104,5,1,V);
      poly([[56,38],[40,38],[28,45],[30,52],[17,60],[29,60],[23,68],[35,66],[32,79],[43,74],[48,84],[57,92]],K);
      poly([[56,42],[40,41],[32,47],[34,51],[23,58],[34,57],[27,65],[39,61],[35,75],[44,71],[51,81],[56,87]],B);
      poly([[56,42],[40,42],[33,47],[35,51],[26,56],[37,52],[31,61],[43,57],[37,72],[46,66],[52,78],[56,82]],T);
      poly([[56,44],[35,47],[41,49],[33,57],[42,55],[39,65],[48,61],[45,72],[56,78]],A);
      poly([[36,49],[21,46],[27,41],[12,40],[5,33],[16,35],[11,30],[21,30],[32,35],[41,35]],K);
      poly([[34,44],[24,39],[13,38],[9,35],[19,37],[15,32],[29,36],[39,36]],V);
      line(20,34,31,38,X,2);
      // Dark thorn garland wrapping around the shoulders.
      poly([[47,58],[26,59],[17,53],[18,44],[23,54],[28,55],[25,49],[35,55],[44,51]],D);line(20,51,27,57,X,2);line(29,57,41,55,V,2);
      // Racks of branching gold antlers.
      let branches=[[43,37,33,23,7],[34,24,15,20,6],[17,20,8,12,5],[8,12,5,4,4],[24,21,18,12,5],[18,12,19,5,4],[34,24,30,12,6],[30,12,31,2,4],[34,24,41,15,5],[41,15,42,8,3]];
      for(let [f,h] of [[K,3],[G,1],[Y,-1]]){
        for(let [x,y,u,v,z] of branches){
          let r=floor((z+h)*.5);line(x-r,y-r,u-r,v-r,f,z+h)
        }
      }
      for(let [x,y,u,v] of branches)line(x-1,y-1,u-1,v-1,L);
      line(21,25,29,19,V,3);line(22,25,30,19,X);
      line(31,28,36,24,D,3);line(32,28,37,24,X);
      diamond(14,21,X,3);diamond(14,21,'#ff86bd',1)
    });
    poly([[55,21],[62,27],[71,24],[70,31],[77,31],[73,45],[69,54],[63,62],[60,67],[51,67],[46,58],[39,48],[35,31],[42,31],[40,24],[50,28]],K);
    poly([[55,24],[62,30],[69,27],[68,33],[74,33],[69,50],[61,60],[59,64],[52,64],[48,57],[40,47],[37,33],[44,33],[43,28],[50,31]],M);
    poly([[55,25],[62,31],[68,29],[65,35],[71,35],[68,45],[58,57],[59,62],[52,63],[53,57],[41,45],[39,35],[46,35],[44,30],[51,32]],S);
    bothSides(112,()=>{
      poly([[40,38],[51,43],[52,51],[44,48]],K);
      line(44,43,49,46,'#ff5059',2);d(47,45,'#fff387');
      poly([[44,48],[50,51],[51,56],[47,53]],T);
      line(47,34,51,39,G,2);
      line(41,60,54,70,G,2);line(41,60,54,69,L);
    });
    for(let [s,f] of [[6,D],[5,G],[4,Y],[3,'#e73460'],[1,'#fff8b3']])diamond(56,36,f,s);
    cut(50,57,12,6,K,2);box(52,58,6,2,V);d(52,58,M);
    oval(56,72,6,6,K);oval(56,72,5,5,G);oval(55,71,4,4,Y);box(53,69,3,2,L);box(51,73,11,1,G);box(55,73,2,3,K)
  })
}
// Distant blue eaves, rows of windows and a clock tower seen across the campus.
function campusHorizon(h,boss){
  const light=boss?'#f2ac77':'#e9edda',dark=boss?'#3d3a65':'#417798';
  const bg=boss?'#ad7882':'#afcbd0',glass=boss?'#ffcb7c':'#8ed3df';
  const count=max(5,round(W/21)),w=count*11;
  const drawWing=(x,y)=>{
    box(x,y,w,h-y,bg);
    for(let i=0;i<3;i++){
      const r=y+4+i*10;
      box(x,r-1,w,9,light);
      for(let j=0;j<count;j++){
        const xx=x+j*11+2;
        box(xx,r,8,7,dark);
        box(xx+1,r+2,3,4,glass);box(xx+5,r+2,2,4,glass)
      }
    }
    roof(x-4,y-7,w+8,6,2);
    const mid=x+floor(w/2);
    box(mid-11,y-3,23,h-y+3,dark);box(mid-10,y-3,21,h-y+3,bg);
    for(let i=-1;i<=1;i++)box(mid+i*6-2,y+10,5,25,dark);
    roof(mid-15,y-14,32,7,2);
    oval(mid,y+2,7,7,dark);oval(mid,y+2,6,6,'#ffeec6');
    line(mid,y+2,mid,y-2,navy);line(mid,y+2,mid+3,y+4,navy)
  };
  drawWing(round(W*.25-w/2),h-38);
  drawWing(round(W*.77-w/2),h-34);
  if(boss)box(0,h-60,W,60,'#682b6236');
}
let arena=null;
function makeArena(boss){
  const saveSeed=seed;seed=342;
  const sky=boss?['#42417a','#665291','#926a99','#c97d8c','#f69f80','#ffc670','#ffde8e']:['#319cdc','#40ade7','#56bfef','#6cd4f1','#8ee4ee','#b0eff2','#defada'];
  const far=boss?['#ac7191','#885987','#674877','#4a3f72','#283960']:['#83c9ca','#6bbdb5','#4caaa1','#338f84','#246b68'];
  const a=paint(W,H,()=>{
    let h=round(H*.48),cx=floor(W/2);
    for(let y=0;y<H;y++)box(0,y,W,1,sky[min(6,floor(y*7/h))]);
    for(let j=0;j<14;j++){
      let x=n(0,W-1),y=n(9,round(h*.66)),r=n(9,24);
      for(let k=0;k<5;k++){
        let tx=x+n(-r*2,r*2),ty=y-n(0,6),rx=n(5,r);
        oval(tx,ty,rx,ceil(rx*.53),boss?'#f29183':'#c7f2f6');oval(tx,ty-4,rx,ceil(rx*.46),boss?'#ffbd89':'#fffae8')
      }
      box(x-r*2,y+1,r*4,3,boss?'#f29183':'#c7f2f6')
    }
    if(boss)oval(round(W*.61),round(h*.48),18,18,'#ffe999');
    for(let k=0;k<4;k++){
      for(let i=0;i<W;i++){
        let y=round(h*(.60+k*.092)+sin(i*.04+3*k)*6+cos(i*.082+2*k)*4+sin(i*.12+2)*1.8+cos(i*.022+k*4)*7+hash(i>>1,k)*2);
        box(i,y,1,H-y,far[k]);
        if(k>0&&i%4===0){
          let ht=n(4,7+k*3);
          poly([[i-4,y+2],[i,y-ht],[i+4,y+2]],far[k]);
        }
      }
    }
    campusHorizon(h,boss);
    for(let i=0;i<W;i+=5){
      let y=h-n(0,8);
      oval(i,y+4,n(7,11),n(4,8),far[4]);oval(i,y,n(4,8),5,boss?'#4d416d':'#309756')
    }
    const lane=boss?['#459589','#448378','#497470','#3a5c64','#364562','#30355a']:['#a9df55','#93d449','#7ac644','#56b753','#389755','#266d52'];
    for(let y=h;y<H;y++){
      let k=clamp(floor((y-h)/(H-h)*6),0,5);
      box(0,y,W,1,lane[k]);
      for(let j=0;j<W/14;j++)box(n(-4,W),y,n(2,16),1,lane[clamp(k+n(-1,1),0,5)])
    }
    const ty=round(H*.655),rx=round(min(W*.39,H*.66)),ry=floor(H*.132);
    for(let k=0;k<3;k++){
      let l=[['#89ca44','#c7dd66','#e5e783'],['#5b9176','#9da664','#cebe78']][boss?1:0][k];
      oval(cx,ty,rx-k*5,ry-k*2,l);
      for(let i=0;i<255;i++){
        let t=rand()*PI*2;
        box(cx+cos(t)*(rx-k*5+n(-5,5)),ty+sin(t)*(ry-k*2)+n(-1,2),n(2,13),1,l)
      }
    }
    for(let j=0;j<240;j++){
      let t=rand()*PI*2,k=rand();
      box(cx+cos(t)*rx*k,ty+sin(t)*ry*k,n(1,6),1,boss?pick(['#d8ca81','#bdb970']):pick(['#dfdc72','#f7ef9a','#e6d56e']))
    }
    if(boss){
      box(0,h+2,W,14,'#cd6156');
      for(let i=0;i<5;i++)box(0,h+2+i*3,W,1,'#f6ae87');
      for(let i=-6;i<=6;i++)line(cx+i*35,h+2,cx+i*40,h+15,'#f6ae87');
      box(0,h+16,W,2,'#5d5054')
    }
    // Trees frame the view without hiding the clock towers.
    bothSides(W,side=>{
      for(let i=0;i<4;i++){
        let x=round(W*.10-i*W*.04)+n(-6,5),w=5+i*3,y=h+n(-7,7)+i*3;
        let lean=n(5,19);
        let col=boss?['#222347','#363056','#5a4160','#92596a']:['#214544','#473d3b','#735038','#a97140'];
        for(let j=0;j<4;j++){
          let g=w-j*(w/5),z=x+j*2;
          poly([[round(z-g),0],[round(z+g),0],[round(z+lean+g*.6),y-12],[round(z+lean+g*1.65),y],[round(z+lean-g*1.5),y],[round(z+lean-g*.75),y-8]],col[j])
        }
        line(x+4,round(y*.52),x+round(w*1.6)+20,round(y*.3),col[0],w/2+2);
        for(let j=0;j<18;j++){
          let u=x+n(2,w),v=n(12,y);
          line(u+lean*v/y,v,u+lean*v/y+1,v+n(2,15),pick(col.slice(0,3)),n(1,2))
        }
        crown(x+8,y+1,n(8,15),greens[boss?4:1],0);
        if(i<4)crown(x+17,y-6,12,greens[boss?2:0],0)
      }
      for(let i=0;i<W*.28;i+=15){
        let y=round((1-i/(W*.47))*h*.65);
        if(i>W*.25)y=round(y*.62);
        let p=boss?greens[4]:sakura;
        for(let j=0;j<y;j+=16)crown(i,j,n(17,24),p,-1);
        crown(i,y,n(11,20),boss?greens[2]:sakura,0);
        if(rand()<.65){for(let j=0;j<n(12,36);j+=2)sprig(i+sin(j*.2)*2,y+j,p,n(2,4),1)}
      }
      for(let j=0;j<60;j++){
        let x=n(0,round(W*.31)),y=h+n(16,65)-round(x*.19);
        if(x>W*.17&&y<ty+ry)continue;
        tuft(x,y,greens[1],n(1,4));
        if(rand()<.4)flower(x,y-5,pick([1,2,2,3]))
      }
      for(let i=0;i<W*.205;i+=11){
        let v=round(H*.73+i*.52);
        crown(i,v,n(14,23),greens[2],-1);
        if(i%3===0)flower(i,v-11,3)
      }
    })
    if(boss)box(0,0,W,H,'#4b257423');
    c.globalAlpha=.08;
    for(let k of [0,1,2]){
      let x=round(W*(.43+.11*k));poly([[x,0],[x+(k===0?30:17),0],[x-44,ty],[x-77,ty]],'#fffbc6')
    }
    c.globalAlpha=1
  });
  seed=saveSeed;arena={a,W,H,boss}
}
const stats=[
  {hp:31,power:6,xp:10,gold:7,move:'飞叶撞击'},
  {hp:43,power:8,xp:14,gold:11,move:'闪光毒刺'},
  {hp:128,power:11,xp:25,gold:32,move:'荆棘践踏'}
];
function startBattle(e){
  stop();mode='battle';sel=0;toastT=0;save();cue('start');
  const statsNow=stats[e.monster];
  battle={enemy:e,hp:statsNow.hp,turn:1,boost:false,phase:'pick',sub:'base',msg:e.name+' 出现了！',timer:0,anim:'',value:0,result:'',defend:false};
  flash('#fffce7',.32)
}
function heavy(){return battle.turn%3===(battle.enemy.monster===2?2:0)}
function moves(){
  if(battle.sub==='base')return [['攻击','racket'],['咒术','magic'],['防御','bag'],['道具','cake'],['逃跑','run']];
  if(battle.sub==='magic')return [['星火术 5MP','magic'],['回春术 4MP','mp'],['返回','close']];
  return [['松饼 ×'+P.herbs,'cake'],['饮料 ×'+P.dew,'bottle'],['返回','close']]
}
function battleKey(j){
  if(battle.phase!=='pick')return;
  const count=moves().length;sel=(sel+count+(j===1||j===3?-1:1))%count;cue('tap')
}
function battleBack(){
  if(battle.phase==='done'){finishFight();return}
  if(battle.phase!=='pick')return;
  if(battle.sub==='base')sel=4;
  else {sel=battle.sub==='magic'?1:3;battle.sub='base'}
  cue('tap')
}
function useItem(j){
  if(j===0){
    if(P.herbs<1)return '没有松饼了';
    if(P.hp>=maxHP())return '体力已经满了';
    const k=min(maxHP()-P.hp,30);
    P.herbs--;P.hp+=k;return k
  }
  if(P.dew<1)return '没有运动饮料了';
  if(P.mp>=maxMP())return '魔力已经满了';
  const k=min(maxMP()-P.mp,10);
  P.dew--;P.mp+=k;return k
}
function battleAccept(){
  let b=battle;
  if(b.phase==='done'){finishFight();return}
  if(b.phase!=='pick')return;
  const m=b.sub,i=sel;
  if(m==='base'&&(i===1||i===3)){b.sub=i===1?'magic':'item';sel=0;cue('ok');return}
  if(m!=='base'&&i===2){battleBack();return}
  if(m==='base'&&i===4){b.result='flee';b.phase='done';b.msg='成功脱身，先调整一下再来吧。';cue('tap');return}
  const boost=b.boost?1.72:1;
  let dmg=0;b.defend=false;
  if(m==='item'){
    let k=useItem(i);
    if(typeof k==='string'){notify(k);return}
    b.value=k;b.msg='恢复了 '+k+(i?' 点魔力。':' 点体力。');b.anim='heal'
  }else if(m==='magic'){
    const cost=i===0?5:4;
    if(P.mp<cost){notify('魔力不足，可以使用运动饮料');return}
    if(i===1){
      if(P.hp===maxHP()){notify('体力已经满了');return}
      const k=min(maxHP()-P.hp,25);P.hp+=k;b.value=k;b.msg='回春术恢复了 '+k+' 点体力。';b.anim='heal'
    }else{
      dmg=round((22+3*level()+n(0,3))*boost);b.anim='fire'
    }
    P.mp-=cost
  }else if(i===2){
    b.msg='举起书包格挡，下回合攻击增强。';b.anim='shield';b.defend=true
  }else{
    dmg=round((attack()+n(0,3))*boost);b.anim='slash'
  }
  if(dmg){
    b.value=dmg;b.hp=max(0,b.hp-dmg);
    b.msg=(boost>1?'反击！':'')+(b.anim==='fire'?'星火术':'挥拍')+'造成了 '+dmg+' 点伤害！'
  }
  b.timer=.57;b.phase='player';b.boost=false;b.sub='base';sel=0;toastT=0;cue(b.anim)
}
function updateBattle(dt){
  const b=battle;if(b.phase==='pick'||b.phase==='done')return;
  b.timer-=dt;if(b.timer>0)return;
  let e=b.enemy,stat=stats[e.monster];
  if(b.phase==='player'){
    if(b.hp===0){
      b.result='win';b.phase='done';b.anim='';const lv=level();
      P.gold+=stat.gold;P.exp+=stat.xp;P.defeated.push(e.id);
      b.msg='经验 +'+stat.xp+'    金币 +'+stat.gold;
      if(level()>lv){P.hp=maxHP();P.mp=maxMP();b.msg+='    升至 Lv.'+level()+'！'}
      if(e.id==='boss')P.quest=2;
      cue('win');save();return
    }
    let val=round((stat.power+n(0,2))*(heavy()?2.8:1)*(b.defend?.18:1));
    P.hp=max(0,P.hp-val);b.value=val;
    b.msg=(b.defend?'防御成功！':heavy()?stat.move+'！':e.name+' 反击！')+'体力 -'+val;
    b.phase='enemy';b.anim=b.defend?'block':'hurt';b.timer=.63;cue(b.anim);
    if(!b.defend)flash('#df4160',.17)
  }else{
    if(!P.hp){b.result='lost';b.phase='done';b.msg='同学们把你送回了点心摊。';cue('hurt');return}
    b.turn++;b.phase='pick';b.anim='';b.boost=b.defend;
    if(heavy())b.msg=e.name+' 正在蓄力，建议防御！'
    else if(b.boost)b.msg='防御成功！本回合攻击或咒术威力提升。'
  }
}
function finishFight(){
  let b=battle;battle=null;mode='field';sel=0;stop();toastT=0;
  if(b.result==='win'){
    if(b.enemy.id==='boss'){
      talk('荆冠鹿王',['最后一根荆棘落地，鹿王低下头。它把风铃送到你手心，身后探出几只小鹿的脑袋。','风铃轻响，萤火越过石桥，照亮了回校门的路。'],()=>{const teacher=find('elder');warp(teacher.x-1,teacher.y,2);interact(teacher)})
    }else if(P.defeated.length===2)talk('风铃的回声',['两簇萤火在操场上空汇合，荆棘结界消散了。去跑道中央找鹿王吧！'])
    else notify('战斗胜利！'+(P.defeated.length===1?'获得一簇萤火。':''))
  }else if(b.result==='lost'){
    rest();const stall=find('moon');warp(stall.x,stall.y+1,0);notify('你在点心摊旁醒来，体力和魔力已回满。')
  }else notify('离开了战斗');
  save()
}
function battleLayout(){
  const narrow=U<426,w=min(U-16,490),h=narrow?81:80;
  return {narrow,w,h,x:midX-floor(w/2),y:V-h-(narrow?7:13)}
}
function drawBattle(){
  on(world);
  let b=battle,idx=b.enemy.monster,boss=idx===2;
  if(!arena||arena.boss!==boss||arena.H!==H||arena.W!==W)makeArena(boss);
  let t=b.timer,hit=b.anim==='hurt'&&t>.38,shake=hit?round(sin(t*80)*3):0;
  c.drawImage(arena.a,0,shake,W,H+abs(shake));c.save();c.translate(0,shake);
  const {y}=battleLayout();
  const floorY=round(min(H*.67,y*H/V-7)),cx=round(W/2),ab=min(W*.76,floorY-round(H/V*(U<426?61:49)));
  let h=round(min(boss?H*.49:H*.365,ab)),a=idx===1?7:0;
  if(b.anim==='hurt'||b.anim==='block')h+=round(max(0,sin(t*8))*10);
  let x=cx+(b.phase==='player'&&['slash','fire'].includes(b.anim)?round(sin(t*81)*t*7):0),v=floorY-a-round(sin(time*(a?4:2.5))*(a?4:2))-3;
  let gone=b.result==='win';
  if(!gone){
    shadow(cx,floorY-2,round(h*.36),round(h*.065));
    if(heavy()){
      for(let j=0;j<8;j++){
        let t=(time*1.8+j*.45)%1;
        box(x+cos(j*11)*h*.45,v-t*h,2,5,'#ffb229');box(x+cos(j*11)*h*.45,v-t*h,1,3,'#fff6a2')
      }
    }
    c.drawImage(enemiesArt[idx],x-floor(h/2),v-h,h,h)
  }
  if(b.phase==='player'&&t>.12){
    if(b.anim==='slash'){
      const travel=clamp((.57-t)/.27,0,1);
      const x0=x+h*.76,y0=v+h*.38,impactY=v-h*.48;
      const px=q=>x0+(x-x0)*q,py=q=>y0+(impactY-y0)*q-h*.09*sin(q*PI);
      if(travel<1){
        // The shuttlecock travels cork first, with a tapered trail.
        let q=max(0,travel-.25);
        line(px(q),py(q),px(travel),py(travel),'#ffc362',4);
        line(px(q),py(q),px(travel),py(travel),'#fff7d2',2);
        const u=px(travel),z=py(travel);
        for(let j=-1;j<=1;j++)line(u,z,u+8+j*4,z+8-j*4,'#f9ffff',3);
        line(u+2,z+4,u+4,z+2,'#4d91cc',2);oval(u,z,3,3,'#ffd264');oval(u,z-1,2,2,white)
      }else{
        for(let j=0;j<8;j++){
          const a=j*PI/4,r=h*(.30-t);
          line(x+cos(a)*r,impactY+sin(a)*r,x+cos(a)*(r+9),impactY+sin(a)*(r+9),'#ffb348',3)
        }
        spark(x,impactY,round(5+h*t*.42),'#fffbcf')
      }
    }else if(b.anim==='fire'){
      for(let j=0;j<23;j++){
        let q=(hash(j,11)+(.57-t)*2)%1,u=cx+(hash(j,42)-.5)*h*.87+sin(q*5+j)*4,y=v-q*h;
        let r=1+floor((1-q)*4);
        for(let i=0;i<r*3;i++){
          let s=max(0,r-floor(i*.39)),dx=u+sin(i*.4+q*6)*i*.23;
          box(dx-s,y-i,2*s+1,1,'#e43534');
          if(s>0)box(dx-s+1,y-i,2*s-1,1,'#ff8820');
          if(s>1)box(dx-s+2,y-i,2*s-3,1,'#ffed6b')
        }
        if(j%3===0)spark(u+3,y+4,2,'#fff9a0')
      }
    }else if(b.anim==='heal'){
      for(let j=0;j<18;j++)spark(noflicker(j)*W,H*(.6+t)-j*3,3,'#bcff97')
    }
  }
  for(let j=0;j<34;j++){
    let u=(j*157+time*5)%W,yy=(j*101+time*4)%H;
    if(abs(u-cx)<h*.34&&yy>v-h&&yy<v)continue;
    if(sin(j*71+time*3)>.33)spark(u,yy,j%2?2:1,boss?'#ffe590':'#fff9b4')
  }
  c.restore()
}
const noflicker=j=>hash(j,23);
function battleHUD(){
  const {x,y,w,h,narrow}=battleLayout(),b=battle,stat=stats[b.enemy.monster];
  const pad=compact?6:11;
  status(pad,pad);
  const en=U<426?U-79:midX,ew=U<426?134:155,yy=pad;
  frame(en-floor(ew/2),yy,ew,38);
  text(b.enemy.name,en,yy+12,cream,'center');
  bar(en-floor(ew/2)+10,yy+23,ew-20,b.hp,stat.hp);
  if(!narrow){
    const x=U-pad-119;
    frame(x,pad,85,28);text('第 '+b.turn+' 回合',x+42,pad+14,cream,'center');
    buttonIcon(soundOn?'sound':'mute',U-pad-28,pad,28,toggleSound)
  }
  if(b.anim==='shield'||b.anim==='block'){
    c.globalAlpha=clamp(b.timer*4,0,1);ico('bag',midX,round(y-33),3);
    for(let j=0;j<6;j++)spark(midX+cos(time*4+j)*29,y-33+sin(time*4+j)*24,2,'#edffff');c.globalAlpha=1
  }
  if(b.phase==='done'){
    let a=min(U-16,315),k=midX-floor(a/2),l=midY-49;
    frame(k,l,a,111);
    const label={flee:'撤离战斗',win:'战斗胜利',lost:'暂时倒下了'}[b.result];
    if(b.result==='win')for(let j=0;j<8;j++){
      let dx=(j%2?1:-1)*(66+floor(j/2)*10),dy=12+floor(j/2)*8+sin(time*5+j)*3;
      spark(midX+dx,l+dy,j%3+1,gold)
    }
    text(label,midX,l+26,gold,'center',2);
    text(b.msg,midX,l+56,white,'center');
    cut(midX-51,l+74,102,25,'#81512d',3);cut(midX-51,l+73,102,24,gold,3);
    text('继 续',midX,l+85,navy,'center',1,false);
    hit(k,l,a,111,accept,'continue');return
  }
  if(b.anim==='slash'||b.anim==='fire'||b.phase==='enemy'||b.anim==='heal'){
    const me=b.phase==='enemy'||b.anim==='heal',a=me?pad+55:midX,yy=round((me?65:V*.42)-10*(.6-b.timer));
    const txt=(b.anim==='heal'?'+':'-')+b.value;
    for(let [dx,dy] of dirs)text(txt,a+dx*2,yy+dy*2,navy,'center',2,false);
    text(txt,a,yy,me?(b.anim==='heal'?'#bcff93':'#ff9277'):'#ffeb83','center',2)
  }
  frame(x,y,w,h);
  let txt=b.msg;
  if(b.phase==='pick'){
    if(b.sub==='magic')txt=sel===0?'星火术 · 造成火焰伤害':sel===1?'回春术 · 恢复 25 点体力':'返回战斗指令';
    else if(b.sub==='item')txt=sel===0?'松饼 · 恢复 30 点体力':sel===1?'运动饮料 · 恢复 10 点魔力':'返回战斗指令';
    else if(!heavy()&&sel===2)txt='防御减伤，强化下一回合的攻击。'
  }
  if(narrow&&tw(txt)>w-20)txt=txt.replace('下一回合','下回合').replace('本回合','');
  text(txt,midX,y+16,heavy()&&b.phase==='pick'&&b.sub==='base'?'#ffb16c':cream,'center');
  box(x+10,y+27,w-20,1,'#4e5b64');
  const opts=moves(),len=opts.length;
  for(let i=0;i<len;i++){
    const [label,icon]=opts[i];
    let x0=round(x+8+(w-16)*i/len),cw=floor((w-16)/len)-2,u=x0+floor(cw/2),v=y+32,active=i===sel&&b.phase==='pick';
    cut(x0,v,cw,39,active?'#fcd477':'#18283b',3);cut(x0+1,v+1,cw-2,37,active?'#664934':'#2e4157',2);
    if(active)box(x0+4,v+1,cw-8,1,'#996533');
    if(narrow){ico(icon,u,v+11);text(label,u,v+29,active?gold:white,'center')}
    else{
      const a=u-floor((tw(label)+20)/2);ico(icon,a+7,v+19);text(label,a+20,v+19,active?gold:white)
    }
    if(b.phase==='pick')hit(x0,v-2,cw+1,43,()=>{sel=i;battleAccept()},'opt'+i)
  }
}
