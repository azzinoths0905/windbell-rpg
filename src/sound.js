// Short, non-melodic interface and combat cues.
let ac=null,air=null;
function enableEffects(){
  if(!soundOn)return;
  try{
    if(!ac){
      const Ctx=window.AudioContext||window.webkitAudioContext;
      if(!Ctx)return;
      ac=new Ctx();
      air=ac.createBuffer(1,Math.floor(ac.sampleRate*.6),ac.sampleRate);
      let data=air.getChannelData(0);
      for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
    }
    if(ac.state==='suspended')ac.resume().catch(()=>{})
  }catch{ac=null}
}
function cue(k){
  if(!ac||!soundOn||document.hidden)return;
  const now=ac.currentTime;
  function glide(f,t,d,v,type='sine',delay=0){
    const begin=now+delay,end=begin+d,g=ac.createGain();
    let src;
    if(type==='noise'){
      src=ac.createBufferSource();src.buffer=air;
      const band=ac.createBiquadFilter();band.type='bandpass';band.Q.value=1.7;band.frequency.setValueAtTime(f,begin);
      band.frequency.exponentialRampToValueAtTime(t,end);src.connect(band);band.connect(g)
    }else{
      src=ac.createOscillator();src.type=type;src.frequency.setValueAtTime(f,begin);src.frequency.exponentialRampToValueAtTime(t,end);
      src.connect(g)
    }
    g.gain.setValueAtTime(.0001,begin);
    g.gain.linearRampToValueAtTime(v,begin+min(d/5,.027));
    g.gain.exponentialRampToValueAtTime(.0001,end);
    g.connect(ac.destination);src.start(begin);src.stop(end+.005)
  }
  switch(k){
    case 'talk':glide(440,730,.093,.037,'triangle');break;
    case 'tap':glide(660,410,.06,.025,'triangle');break;
    case 'ok':glide(530,940,.098,.035,'triangle');break;
    case 'start':glide(350,2800,.34,.08,'noise');glide(84,51,.25,.078,'triangle');break;
    case 'slash':glide(5600,470,.28,.18,'noise');glide(210,64,.17,.09,'triangle',.085);break;
    case 'fire':glide(800,3400,.2,.09,'noise');glide(2300,90,.38,.24,'noise',.12);glide(170,38,.4,.09,'triangle',.12);break;
    case 'block':case 'shield':glide(1860,1300,.135,.042);glide(770,440,.23,.1,'noise');break;
    case 'hurt':glide(156,38,.27,.13,'triangle');glide(1700,170,.2,.11,'noise');break;
    case 'heal':glide(430,1640,.36,.05);break;
    case 'win':case 'get':
      glide(1250,1220,.58,.05);glide(2610,2605,.38,.021);glide(3792,3751,.18,.01);break
  }
}
