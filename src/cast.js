// 32×34 sprites. All students share the same tracksuit, including side and rear views.
const schoolInk={
  K:'#13192e',h:'#262438',H:'#383045',b:'#564151',r:'#7a5653',s:'#ae7870',
  t:'#b35d49',p:'#ee9969',f:'#ffce93',w:'#ffe5b2',c:'#ed8561',
  D:'#122344',N:'#193260',B:'#23437d',a:'#325798',u:'#5088c2',
  W:'#fffdf2',g:'#d4edf4',G:'#93b6cb',i:'#67899e',
  Y:'#ffcd54',L:'#fff4a0',R:'#96384a',C:'#eb5751',o:'#75422f'
};
const studentFront=[
 '........K....KK.......',
 '......KKbKKKKbHKK.....',
 '....KKHbbbbbHbbHHK....',
 '...KHbbrrrrbbbbbHHK...',
 '..KHbrbbrbrbbbbHHHHK..',
 '..KHbbHHbbbbbHHHHHHK..',
 '.KHHHHHHHHHHHHHHHHhhK.',
 '.KHHHHHHhhHHHHhHHHhhK.',
 '.KhhHHhHtphhHHthHHhhK.',
 '.KhhhHtppthhHtpptHhhK.',
 '.KhhhtffffhhpffffphhK.',
 '..KhpfKKfffhfffKKfphK.',
 '..KppwKKwffffffKKfptK.',
 '..KtpwDDfffffffDDfpK..',
 '...KtpccfffffffccpK...',
 '....KKpffffffffppK....',
 '......KtppppppptK.....'
];
const studentBack=[
 '........K....KK.......',
 '......KKbKKKKbHKK.....',
 '....KKHbbbbbHbbHHK....',
 '...KHbbrrrrbbbbbHHK...',
 '..KHbrbbrbrbbbbHHHHK..',
 '..KHbbHHbbbbbHHHHHHK..',
 '.KHHHHHHHHHHHHHHHHhhK.',
 '.KHHHHHHHHHHHHHHHHhhK.',
 '.KhhHHHHHHHHHHHHHHhhK.',
 '.KhhhHHHHHHHHHHHHhhhK.',
 '.KhhhhhHHHHHHHHHhhhhK.',
 '..KhhhhhHHHHHHhhhhhK..',
 '..KpphhhhhhhhhhhhhpK..',
 '..KtthhhhhhhhhhhhhtK..',
 '...KKhhKhhhhhhKhhKK...',
 '.....KKhhKhhKhhKK.....',
 '.......KKtppKKK.......'
];
const studentSide=[
 '.........KK...K.......',
 '......KKKbHKKKbK......',
 '....KKHbbbHbbbbKK.....',
 '...KHbbrrbbbbbbbHK....',
 '..KHbrbbrbbrbbbbHHKK..',
 '..KHbbHbbbbbbHHHHHHK..',
 '.KHHHHHHHHHHHHHHHHhK..',
 '.KHHHHHHHHHHHHhHHhhK..',
 '.KhhHHHHHHHHHtthHhhK..',
 '.KhhhHHHHHHHtppphhhK..',
 '..KhhHHHhhhHffffphK...',
 '..KhhhhptthfffKKfK....',
 '..KhhhpfppffffKKfpK...',
 '..KhhhtpppffffDDfpK...',
 '...KhhhtpppfffccpK....',
 '....KhhhhpfffffpK.....',
 '.....KKhhhtppptK......'
];
const ponytail=[
 '.....KKK..............',
 '...KKbrbKKKKKKKK......',
 '..KHbrbHCCbbrrbbKK....',
 '..KHbbhCRbbrrbbbbHK...',
 '.KHhhhhRHrbbbrbbbbHK..',
 '.KhhhKKHHHHbHHbbHHHK..',
 '.KhhKKHHHHHHHHHHHHhhK.',
 '.KhKKHHHHHHhHHhHHHhhK.',
 '.KhKhhHHhhHtHhthHHhhK.',
 '.KhKhhhhtptppptpthhhK.',
 '.KhKhhhpffffffffffhhK.',
 '.KhKhhpfKKffffffKKfhK.',
 '.KhhhtpfKKwfffffKKpfK.',
 'KhhhhppfDDffffffDDptK.',
 'KhhhhhptccffffffccpK..',
 '.KhhhKKpffffffffpphK..',
 '..KKK..KtpppppptKKK...'
];
const teacherFront=[
 '........KKKKKKK.......',
 '......KKbbrrbHbKK.....',
 '....KKbrrbHHHbhHHK....',
 '...KbbbbHHHHhHbbHHK...',
 '..KHbHHHHHHhthHHHHHK..',
 '..KHHHHhhhtppptthHHK..',
 '..KhHhttppfffffpptHK..',
 '..KihpffffffffffffhiK.',
 '..KihpHHHHffffHHHHhiK.',
 '..KhtpffffffffffffthK.',
 '..KhKKKKKKKffKKKKKKKK.',
 '..KpKgWKKfKhhKfKKWgKpK',
 '..KpKGfKKpKffKpKKfGKpK',
 '..KtpfKKKKffffKKKKfptK',
 '...KppffffffpfffffpK..',
 '....KpffffppppfffpK...',
 '.....KtppffffffpptK...',
 '......KKtpppppptKK....'
];
// Navy jacket with blue-grey raglan sleeves, red seams and paired elbow bands.
// The front and back use the same sleeve pattern in every walking frame.
const kitInk={
  D:'#10192f',N:'#192745',B:'#2b3b5b',A:'#354966',q:'#44526b',
  S:'#b1c8d4',M:'#8ca7bb',E:'#d4e7e9',F:'#7590a6',
  J:'#a6b8c8',Z:'#d1dee2',T:'#3193a8',V:'#18637c',
  R:'#bf424d',U:'#446899',L:'#79a3c7',P:'#24293b'
};
const trackFront=[
 '......KBBNDDNBBK......',
 '....KSEDNppppNDESK....',
 '...KEESDBNTTNBDSEEK...',
 '..KESSSMDNVVNDMSSSEK..',
 '.KESSMSRBNNZBNRSMSSEK.',
 '.KBNNBRABNNZBNARBNNBK.',
 '.KSSSMKABNNqNNAKMSSSK.',
 '.KNNNDKABNNqNNAKDNNNK.',
 '.KSSSMKBNNNqNNDKMSSSK.',
 '..KBNNKDNNNqNNDKNNBK..',
 '..KNDDKDDDDDDDDKDDNK..',
 '..KpfpKKKKKKKKKKpfpK..',
 '...KKK..........KKK...'
];
const trackBack=[
 '......KBBNDDNBBK......',
 '....KSEDNNNNNNDESK....',
 '...KEESDDBBBBDDSEEK...',
 '..KESSSMNDDDDNMSSSEK..',
 '.KESSMSRBBBBBBRSMSSEK.',
 '.KBNNBRBNNNNNNBRBNNBK.',
 '.KSSSMKBNNNNNNBKMSSSK.',
 '.KNNNDKBNNNNNNBKDNNNK.',
 '.KSSSMKBNNNNNNDKMSSSK.',
 '..KBNNKDNNNNNNDKNNBK..',
 '..KNDDKDDDDDDDDKDDNK..',
 '..KpfpKKKKKKKKKKpfpK..',
 '...KKK..........KKK...'
];
const trackSide=[
 '......KNNNBBBDK.......',
 '.....KDBNNNNDBBK......',
 '....KBNMEEESMNNDK.....',
 '....KNRSESSSSMBDK.....',
 '....KNRSSSSSSMBNK.....',
 '....KDRBNNNNNDBNK.....',
 '....KDRMSSSSSMBNK.....',
 '....KNKBNNNNNDNDK.....',
 '....KNKMSSSSMFNDK.....',
 '....KDNDBBNNDDDDK.....',
 '....KDDKNNNNDKDDK.....',
 '.....KKKKpfpKKKK......',
 '.........KKK..........'
];
// At portrait size the seams, metal zip and blue badge are only a pixel wide.
function jacketDetails(ink){
  for(const side of [-1,1]){
    const point=(offset,y,w,h,col)=>box(side<0?32-offset-w:32+offset,y,w,h,col);
    point(9,39,1,3,ink.R);
    point(10,42,1,2,ink.R);
    point(8,39,1,5,ink.F);
    point(9,44,1,7,ink.q);
    point(12,42,6,2,ink.S);
    point(12,44,6,6,ink.N);
    point(12,45,6,1,ink.E);
    point(12,48,6,1,ink.S);
    point(18,44,2,6,ink.D);
    point(18,45,2,1,ink.M);
    point(18,48,2,1,ink.M);
    point(13,51,3,1,ink.B);
    point(4,36,1,2,ink.B);
    point(3,38,1,2,ink.B);
    point(2,40,1,2,ink.B)
  }
  box(31,39,2,13,ink.D);box(32,42,1,10,ink.q);
  box(31,41,2,4,ink.J);box(31,41,1,3,ink.Z);
  oval(37,43,3,3,ink.D);oval(37,43,2,2,ink.U);
  box(36,42,2,1,ink.L);box(37,43,1,2,ink.L)
}
const teacherJacket=[
 '.....KKWWggggWWKK.....',
 '....KllmWWppWWmllK....',
 '...KvlvmgWWWWgmvlvK...',
 '..KvlvmllugguullmvvK..',
 '..KlvmKlmWuugWmlKmlK..',
 '..KlvmKmlWuugWlmKmlK..',
 '..KlvmKlmgggggmlKmlK..',
 '..KlvmKmlGWgWGllKmlK..',
 '..KmmmKlmGuguGmlKmmK..',
 '..KpfpKvmngggnmlKfpK..',
 '..KtptKvmnDDDnmvKptK..',
 '...KKKKmmnDDDnmmKKK...',
 '......KKKKKKKKKK......'
];
function personArt(type=0,dir=0,frame=0,portrait=false){
  const z=portrait?2:1;
  return paint(32*z,34*z,()=>{
    c.scale(z,z);
    const side=dir===1||dir===2,back=dir===3,teacher=type===1||type===4;
    if(dir===1){c.translate(32,0);c.scale(-1,1)}
    const y=frame?2:1;
    const ink=teacher?{...schoolInk}:{...schoolInk,...kitInk};
    if(type===1)Object.assign(ink,{l:'#dbb787',v:'#b18365',m:'#875f54',n:'#513e42',u:'#2777a0',h:'#353544',H:'#47475a',b:'#5e6270',r:'#8b91a1'});
    if(type===2)Object.assign(ink,{h:'#30202f',H:'#452d3a',b:'#70404a',r:'#9c5949'});
    if(type===3)Object.assign(ink,{h:'#142239',H:'#23314a',b:'#334767',r:'#4d6786'});
    if(type===4)Object.assign(ink,{l:'#369397',v:'#266777',m:'#225065',n:'#19384e',u:'#e26643'});
    for(let i of [-1,1]){
      const up=(frame===1&&i<0||frame===2&&i>0)?2:0;
      const a=16+i*(side?(frame?4:1):3)-3,b=27-up;
      cut(a,b-2,6,9,ink.K,1);box(a+1,b-2,4,6,teacher?ink.h:ink.P);
      if(!teacher)box(a+(i===1?4:1),b-1,1,4,ink.J);
      const shoe=a+(side?1:0);
      cut(shoe,b+3,side?7:6,4,ink.K,1);
      box(shoe+1,b+3,side?5:4,2,teacher?ink.o:ink.W);
      box(shoe+1,b+4,side?5:4,1,teacher?ink.h:ink.G);
      if(!teacher)d(shoe+2,b+3,ink.u)
    }
    const head=type===1?teacherFront:type===2?ponytail:side?studentSide:back?studentBack:studentFront;
    sprite(teacher?teacherJacket:side?trackSide:back?trackBack:trackFront,ink,5,15+y);
    sprite(head,ink,5,y-(type===1?1:0));
    if(!back){
      if(type===1){
        box(11,y+10,2,2,ink.K);box(20,y+10,2,2,ink.K);
        box(15,y+14,3,1,'#a95645')
      }else if(side){
        d(20,y+11,ink.W);d(21,y+14,'#c5684b')
      }else{
        d(type===2?13:11,y+11,ink.W);d(type===2?21:20,y+11,ink.W);
        box(type===2?16:15,y+14,2,1,'#b95c4a')
      }
    }
    if(!teacher&&!side&&!back){
      if(portrait){
        c.save();c.scale(.5,.5);jacketDetails(ink);c.restore()
      }else{
        diamond(18,y+20,ink.U,1);d(18,y+20,ink.L)
      }
    }
    if(teacher){
      // A staff pass and a hardback lesson planner under the left arm.
      cut(15,22,5,5,ink.K,1);box(16,23,3,3,ink.W);box(16,23,3,1,ink.u);d(17,25,ink.i);
      cut(6,19,8,10,ink.K,1);box(7,20,6,8,ink.R);box(8,20,5,1,ink.W);
      box(8,21,1,7,ink.C);box(9,23,3,1,ink.Y);box(7,25,3,2,ink.f);box(7,27,2,1,ink.t);
      if(type===4){
        // The PE teacher wears a peaked cap and a whistle.
        cut(6,0,20,8,ink.K,4);cut(7,1,18,7,ink.m,3);
        cut(9,1,13,5,ink.l,2);box(9,5,13,2,ink.v);diamond(16,4,ink.W,2);
        cut(5,6,23,4,ink.K,2);box(7,7,19,1,ink.v);box(8,8,17,1,ink.g);
        box(15,24,4,2,ink.G);box(18,24,2,1,ink.W)
      }
    }else if(type===3){
      oval(24,24,5,5,ink.K);oval(24,24,4,4,'#ec793a');
      box(20,23,9,1,ink.o);box(24,20,1,9,ink.o);box(21,21,2,1,'#ffcd74');
      for(let j of [-1,1]){box(24+j*2,22,1,4,ink.o);d(24+j*3,21,ink.o);d(24+j*3,26,ink.o)}
    }
  })
}
const humans=Array.from({length:5},(_,t)=>Array.from({length:t===0?4:1},(_,j)=>Array.from({length:t===0?3:1},(_,b)=>personArt(t,j,b))));
const portraits=humans.map((_,type)=>personArt(type,0,0,true));
function catArt(x,y){
  const ink={...schoolInk,r:'#d27941',s:'#ffb451',w:'#fff7d5'};
  sprite([
    '...K.....K.........',
    '..KrKKKKKrK........',
    '..KssrsrssK...KKK..',
    '..KsssssssKK.KssrK.',
    '..KsKwswKsrsK.KrsK.',
    '..KwwKbKwwssrKKsrK.',
    '...KwwwwwssrsrssK..',
    '...KsswwwwssssrK...',
    '...KwwKKwwKKwwK....',
    '....KK..KK..KK.....'
  ],ink,x-9,y-10);
  if(time%4<2){const k=y-13-round(time%4*2);box(x+3,k,4,1,'#fff');box(x+3,k-3,4,1,'#fff');line(x+6,k-3,x+3,k,'#fff')}
}
function actionPin(x,y){
  const h=y+round(1.3*sin(time*3.9));
  const ink='#4e2d31';
  cut(x-7,h-7,15,15,ink,4);
  cut(x-6,h-6,13,13,'#e88224',3);
  cut(x-6,h-6,12,11,'#ffcc36',3);
  for(let j=0;j<=3;j++)box(x-3+j,h+7+j,7-j*2,1,ink);
  for(let j=0;j<=2;j++)box(x-2+j,h+6+j,5-j*2,1,'#ec8a25');
  box(x-3,h-6,6,1,'#fff384');box(x-5,h-5,3,1,'#fff9ae');
  box(x-1,h-4,3,5,ink);d(x,h+1,ink);box(x-1,h+3,3,2,ink);
  if(sin(time*4)>.05)spark(x+8,h-6,2,'#fffbc3')
}
function chestArt(x,y,open){
  const p=timber;
  shadow(x,y,13);
  y-=14;
  cut(x-10,y,21,15,p[0],2);cut(x-9,y+1,19,13,'#a0442e',1);
  box(x-8,y+2,17,3,'#da622e');box(x-8,y+2,17,1,'#ff9f38');
  if(open){cut(x-9,y-5,19,11,p[0],2);cut(x-8,y-4,17,9,p[4],2);cut(x-7,y-3,15,6,'#592d33',1);box(x-8,y+4,17,4,p[0])}
  for(let j of [-8,5]){
    box(x+j,y+1,4,13,p[1]);box(x+j+1,y+1,2,13,'#faae32');box(x+j+1,y+2,1,10,'#fff368')
  }
  box(x-9,y+6,19,2,p[0]);box(x-9,y+7,19,1,'#ef9f2f');
  cut(x-3,y+5,7,6,p[0],1);box(x-2,y+6,5,4,'#ffcf3b');box(x,y+7,1,2,p[0])
}
