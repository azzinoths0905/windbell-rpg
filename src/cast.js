const heroInk={
 K:'#211f34',D:'#343050',h:'#443443',H:'#713e35',b:'#a65437',r:'#d27941',s:'#ffb451',
 A:'#ffda45',G:'#e68c26',L:'#fff89c',R:'#b22432',C:'#ee3e32',P:'#ff7644',
 t:'#bd673f',p:'#f6a965',f:'#ffda91',w:'#ffedbd',W:'#fffbee',i:'#56669a',
 B:'#25437d',a:'#2775b3',u:'#4ebae3',Y:'#f4c661',S:'#af6040',o:'#75422f'
};
const heroHead=[
'..........KK....K.....',
'......KKKKrHKKKKbK....',
'...KKKbrbrrrbHbrbK.K..',
'..KHbrrsrrssrrrbbKKbK.',
'...KbrbbrrrrrbbrrbbHK.',
'..KbbbHbbbbbHbbbbbHHK.',
'.KHHHHHHHbHHHHbHHHHK..',
'..KGAALLLLAAAAAAGGKK..',
'.KHGGAAGGAAAAGAGGHHHK.',
'KHHbHbHtHHHttKHtHbHHK.',
'KHHHHPppKHHpppKtHHHHK.',
'.KHHpfffwHfffffpHKHK..',
'.KtpffKKfffffKKffptK..',
'.KppfwKKfffffKKfftpK..',
'..KtpfDDfffffDDfptK...',
'...KHtpfwfffffppHK....',
'.....KRtpppppptKK.....',
'....KPRCCRRRCCCPK.....',
'...KCRRPPCCCCRRRK.....'
];
const heroBack=[
'..........KK....K.....',
'......KKKKrHKKKKbK....',
'...KKKbrbrrrbHbrbK.K..',
'..KHbrrsrrssrrrbbKKbK.',
'...KbrbbrrrrrbbrrbbHK.',
'..KbbbHbbbbbHbbbbbHHK.',
'.KHHHHHHHbHHHHbHHHHK..',
'..KGAALLLAGGAALLAGK...',
'.KHGGAAGAGGAAGAGGHHHK.',
'KHHbHHHHGHHGAHHHbHHHK.',
'KHHHbbHHAGKHAGHHHHHHK.',
'.KHHHHHAGHHHGAGHHHHK..',
'.KHhHHAGHHHHHGAGHhhK..',
'.KthhAGHHHHHHhGAGhtK..',
'..KtHGhhhHHhhhhGGtK...',
'...KHhhhhhhhhhGhHK....',
'.....KRhRhRhRhhKK.....',
'....KPRCCRRRCCCPK.....',
'...KCRRPPCCCCRRRK.....'
];
const heroSide=[
'.........KK...K.......',
'....K..KKbHKKKrK......',
'..KKbKKbrrrHbrbKK.....',
'..KHbrrsrrssrrrbHK....',
'...KbrbbrrrrrbbbrbKK..',
'..KbbbHbbbbbHbbbbbHK..',
'..KHHHHHHHHHHHHHHHHK..',
'..KGAALLLLAAAAAAGGK...',
'.KHGGAAGGAAAAGAGGHKK..',
'.KHHbHHHHHbbHttHHbHK..',
'..KHHbbHHHHHppppKHHK..',
'..KHHHHHppHffwffpK.K..',
'..KhhHHfttpfffKKfK....',
'..KhhHHptppfffKKfpK...',
'...KhhHtpppfffDDfpK...',
'...KhhhhhtpfffffptK...',
'....KKRhhhHtppptKK....',
'...KPRCCRRRCCCPRK.....',
'...KCRRPPCCCCRRRK.....'
];
const elderInk={...heroInk,m:'#615465',v:'#9e92a0',l:'#ced2d4',g:'#efe5cf',e:'#fffbe1',q:'#35615d',a:'#379986',u:'#6cd4a6'};
const elderHead=[
'........KKKKKK........',
'......KKlgggglKK......',
'....KKggeeeeeeggKK....',
'...KlgeeggggggeeglK...',
'..KlgegppffffppggglK..',
'..KlgpffffffffffpglK..',
'..KggpfppffffppfpggK..',
'.KlgpppffffffwfpppglK.',
'.KlgpggggpffpggggpglK.',
'.KglggleegppgeelgglgK.',
'..KglKfKKpfppKKfKlgK..',
'..KplpfDDpffpDDfplpK..',
'..KtllppftpptfppllPK..',
'...KlggeegttgeegglK...',
'...KlgggglKKlgggglK...',
'..KglvvllggggllvvlqK..',
'...KqulggeeeegggluqK..',
'...KqalggggggggllaqK..',
'....KqulllllllvvaqK...',
'......KqvvvvvvqqK.....'
];
const innHead=[
'.........KKK..........',
'.......KKrrrKK........',
'.....KKbrrsrrbKK......',
'....KbrbrrrrrbrbK.....',
'...KrbPPPPPPPPPrbK....',
'..KbbPLLeeeeellPPbK...',
'..KHPLeeeeeeeeellHK...',
'..KbLgglgggglggggbK...',
'..KHbbbrrHbrbbrrbbK...',
'.KHbrrbbHbbHHbbbrrHK..',
'.KbrbHHfffHHfffHHrbK..',
'.KbbHpffffffffffpHbK..',
'.KHHpfKKffffffKKfpHK..',
'.KHHpfKKffffffKKfpHK..',
'.KbbtpCCffffffCCptbK..',
'..KHbtppffffffpptbHK..',
'..KbrbKCppppppCKbrbK..',
'...KHKeegCRRCgeeKHK...',
'....KClgggeeggglCK....'
];
function personArt(type=0,dir=0,frame=0){
  return paint(32,34,()=>{
    const side=dir===1||dir===2,facingLeft=dir===1,back=dir===3;
    if(facingLeft){c.translate(32,0);c.scale(-1,1)}
    const x=16,y=frame?2:1,colors=type===2?{...elderInk,q:'#a22e46',a:'#d84748',u:'#ff9175',C:'#e75b53'}:type===1?elderInk:heroInk;
    for(let i of [-1,1]){
      let up=(frame===1&&i<0||frame===2&&i>0)?2:0;
      let a=x+i*(side?(frame===0?1:4):3)-3,b=24-up;
      cut(a,b,6,8,colors.K,1);box(a+1,b,4,3,colors.D);box(a+1,b+3,4,3,colors.o);box(a+1,b+3,2,1,colors.S);
      if(side){box(a+3,b+4,4,3,colors.K);box(a+3,b+4,3,2,colors.o)}
    }
    if(type===0&&!back&&dir!==1){
      let k=frame===2?-1:0;
      sprite(['......KKKK..','....KKPCCCKK','KKKKPCCRRRK.','.KPRRRKKKK..','..KKKK......'],colors,side?0:1,17+y+k)
    }
    const body=type===1?[
      '.....KKKKKKKKKKK......',
      '...KKYqaaaaaaaYqKK....',
      '..KuaaYggggggYqauqK...',
      '..KaaqYlgllglYqqaqK...',
      '..KqqqYaallaaYqaaKK...',
      '..KppKYaqYqaaYqKfpK...',
      '..KtpKYaqYqaaYqKptK...',
      '...KKYaqqYqqaYYqKK....',
      '....KYaqaYqaaYqaK.....',
      '....KqqqYYqqqqqqK.....',
      '.....KKKKKKKKKKK......'
    ]:type===2?[
      '....KKKKKKKKKKKKK.....','...KueeePRRRPPegeK....','..KaeelgleeeelgellK...','..KqllqgleeeeglqllK...','..KpqKqaYAAAAYaqKpK...','..KtpKallggggllqKpK...','...KKqalggggggllqK....','....KRallggggllaRK....','....KRqaaaqqaaaqRK....','.....KKKKKKKKKKKK.....'
    ]:side?[
      '.......KKKKKKKK.......','.....KKaaaaaauuK......','....KSSoKuuuuuaK......','....KSoKBaauuuaK......','....KooKBBaaaBaK......','....KooKYBBBBYYK......','.....KKKpfpKoYYK......','.......KpptKBBaK......','.......KKKKBDDDK......','........KKKKKKK.......'
    ]:back?[
      '.....KKKKKKKKKKKK.....','....KuKKKKKKKKKauK....','...KuaKSYYYYYSoKauK...','...KaaKSoSSSSooKaaK...','...KBaKooSGGSSoKaBK...','...KpfKoooooooSKfpK...','...KtpKSSSSSSSoKptK...','....KKDKKKKKKKBDKK....','......KBBBBBBBBK......','.......KKKKKKKK.......'
    ]:[
      '.....KKKKKKKKKKKK.....','....KuaCaRRRaaaauK....','...KuuKCaBwwBaKauuK...','...KaaKCaaBBaaKaaaK...','...KBBKRaauuaaKBBBK...','...KYYKoooYYooKYYKK...','...KpfKoooGAooKfpK....','...KptKaaBBBBaKptK....','....KKKBBBDDBBKKK.....','.......KKKKKKK........'
    ];
    sprite(body,colors,5,17+y);
    sprite(type===1?elderHead:type===2?innHead:side?heroSide:back?heroBack:heroHead,colors,5,y);
    if(type===1){
      line(26,18,26,31,colors.K,3);box(27,19,1,13,colors.S);oval(27,17,3,3,colors.K);
      oval(27,17,2,2,colors.G);box(26,15,2,2,colors.L);box(25,24,3,3,colors.t);box(25,24,3,2,colors.f)
    }
  })
}
const humans=Array.from({length:3},(_,t)=>Array.from({length:t===0?4:1},(_,j)=>Array.from({length:t===0?3:1},(_,b)=>personArt(t,j,b))));
function catArt(x,y){
  const ink={...heroInk,w:'#fff7d5'};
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
