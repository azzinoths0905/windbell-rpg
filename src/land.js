function generate(){
  seed=7245;on(fixed);terrain();
  const trees=greens.map((p,i)=>Array.from({length:5},(_,j)=>growTree(i,j%2)));
  const bushes=greens.map(p=>[bushArt(p,false),bushArt(p,true)]);
  function tree(x,y,t){
    const u=mx(x),v=my(y)+7;
    const img=pick(trees[t??pick([0,0,1,2,1])]);
    shadow(u+3,v-2,22,7);
    prop(u,v,img,v-5);block(round(x)-1,round(y)-1,3,2)
  }
  function bush(x,y,t=0,berries=0){
    const u=mx(x),v=my(y)+7;
    shadow(u,v-2,12,4);prop(u,v,bushes[t][berries],v-4);block(round(x),round(y))
  }
  for(let j=-22;j<27;j+=2){
    for(let i=-28;i<=72;i+=2){
      const x=i+n(-3,3)/10,y=j+n(-2,2)/10;
      if(abs(x-river(y*16)[0]/16)<3.2)continue;
      if(j<=-12||j>=12||i<=-18||i>=52)tree(x,y,pick([0,1,1,2,2,4]))
    }
  }
  for(let [x,y,t] of [[-14,-1],[-12.5,-3],[-14,-5],[-12,-7],[-9,-8],[-5,-8],[-3,-7], [1,-8],[3,-9],[7.5,-6],[12,-7],[14,-5],[15,-3],[15,5],[14,7],[12,9],[7,7],[5.5,9],[3.5,9],[-4,10],[-6,9],[-8,8],[-10,6],[-12,7],[-14,6],[-15,9],[-16,-3],[-16,5],[-4,-3,0],[1.2,-5]])tree(x,y,t)
  for(let [x,y,p,b] of [[-11,-1,0,1],[-10,-1],[-4,-1],[-3,-1.4,3],[-2,-5],[2,-3,3],[7,-3],[6.8,3],[7.8,4,1,1],[3,6],[-9,4,3],[-13,3,1,1],[-8,5],[-6,5.5]])bush(x,y,p,b)
  for(let [x,y,a,b,w=36,h=18] of [[-11,0,0,2],[-9,.1,1,2],[-3.6,-.5,0,1],[-3,-2,2,1],[-2,-6,0,3],[2,-1.5,2,1,17,11],[6,-1.5,0,2],[7,2,1,2],[4.5,4,2,1],[3,5,0,1],[5.8,6,0,3],[-8,4,0,2],[-10,3,0,1],[-4,6,1,2],[-3,7,2,3],[-14,0,1,2],[14,-2,0,1],[14,3,2,0]])bed(mx(x),my(y),w,h,a,b)
  if(typeof village==='function')village(tree,bush);
  forest(tree,bush);scenery.sort((a,b)=>a.z-b.z)
}
// A grove cut through by a ruined gate. No transitions between the maps.
function forest(tree,bush){
  function column(x,y,h=43){
    const u=mx(x),v=my(y)+6;
    shadow(u,v,16,4);
    prop(u,v,paint(28,h,()=>{
      const p=['#213c46','#485669','#72817b','#a4b2a0','#d3d3a0','#f0edb9'];
      for(let [k,l,w,g] of [[6,4,16,h-8],[2,h-9,24,9],[3,0,22,8],[4,h-13,20,5]]){
        cut(k,l,w,g,p[0],1);box(k+1,l+1,w-2,g-2,p[1]);box(k+1,l+1,w-6,g-3,p[2]);box(k+2,l+1,3,g-3,p[3]);box(k+2,l+1,w-4,1,p[4]);
      }
      for(let i=14;i<h-15;i+=7){box(7,i,14,1,p[1]);box(n(8,13),i+1,4,1,p[3])}
      oval(14,15,5,6,p[0]);oval(14,15,4,5,'#255260');spark(14,15,3,'#90ebc7');
      for(let i=0;i<8;i++)sprig(n(4,19),n(0,5),greens[1],n(2,5),n(0,2));
      for(let i=0;i<7;i++)sprig(18+i%2,i+5,greens[2],n(2,4),n(0,1));
      tuft(4,h-1);tuft(22,h-2)
    }));
    block(x-1,y,3)
  }
  for(let i=14;i<52;i+=2){
    for(let y of [-10,10])tree(i+rand()-.5,y+rand(),pick([1,2,2,4]));
  }
  for(let [x,y] of [[16,-6],[18,-7],[20,-6],[22,-7],[25,-8],[28,-7],[30,-9],[16,6],[18,7],[20,8],[25,9],[27,8],[30,7],
    [16,-4],[18,-4],[21,-4],[22,-3],[23,-5],[15,4],[17,4],[22,3],[23,4],[24,4],[26,5],[29,3],[29,-5],[30,-4],
    [34,-7],[36,-6],[38,-6],[40,-8],[42,-8],[44,-8],[46,-8],[48,-8],[49,-6],[50,-4],[49,-1],
    [34,2],[35,4],[37,6],[39,9.5],[41,7],[44,6],[46,4],[48,4],[49,2],[42,2],[43,2],[44,2],[45,2]]){
    tree(x,y,pick([0,1,2,4,2,4]))
  }
  for(let y=-10;y<=10;y+=2)if(y<=-6||y>=2){tree(32,y,4);tree(33.2,y-.5,2)}
  for(let [x,y] of [[15,-2],[17,-3],[17,2],[16,3],[22,-2],[23,-2],[21,2],[24,3],[26,4],[28,-5],[29,-2],[29,4],[30,6],
    [30,-5],[35,-4],[40,1],[38,4],[41,2],[40,6],[48,-5],[49,0],[45,1],[31,2],[28,7],[22,8]])bush(x,y,pick([1,2,3]),rand()<.3?1:0);
  for(let [x,y] of [[15,2],[18,-2],[20,2],[21,-3],[22,6],[25,5],[26,-5],[28,4],[26,-2],[30,1],[35,-3],[36,1],[37,-4],[38,3],[39,-4],[41,4],[41,-6],[45,0],[47,-5],[46,-2]]){
    bed(mx(x),my(y),32,22,pick([1,2,3]),4)
  }
  column(32,-4);column(32,0);column(42,-6,34);column(46,-6);column(42,0,26);column(46,0,34);
  for(let a=0;a<16;a++){
    const x=mx(44)+round(cos(a*PI/8)*39),y=my(-3)+round(sin(a*PI/8)*27);
    cut(x-5,y-3,11,8,'#867961');cut(x-5,y-4,11,7,'#d3c893');box(x-4,y-3,7,1,'#eee0a9');d(x+1,y-1,'#ae9969')
  }
  for(let [x,y] of [[17,-2],[19,3],[21,-2],[23,7],[26,-6],[29,-4],[27,4],[34,1],[41,-4],[36,-5],[43,1],[47,1],[39,6],[41,5],[39,-6]]){
    stone(mx(x),my(y)+4,8);stone(mx(x)-8,my(y)+6,4);tuft(mx(x)+7,my(y)+5);block(x,y)
  }
  for(let j=-11;j<=11;j++){
    let [u,r]=river(j*16);
    for(let i=6;i<=15;i++)if(j!==0&&(abs(i*16-u)<=r+3||(abs(j)===1&&i>=8&&i<=13)))block(i,j);
    if(j!==-1&&j!==-2&&j!==-3)block(32,j);
  }
  // Keep the planks, landings, and paths into town clear.
  for(let i=7;i<=20;i++)blocked.delete(grid(i,0));
  for(let x=-16;x<=50;x++)for(let y=-10;y<=10;y++)if((x>7&&x<14&&y===0)||(x===32&&y>=-3&&y<=-1))blocked.delete(grid(x,y))
}
