import { ink,light } from './street-art.js';
import { clamp } from './race.js';
import { local, limb, head, skin, navy } from './character.js';

const orange='#e67519', yellow='#ffc32a';

function boot(p,x,y){
  p.rect(ink,x-3,y-2,10,5);
  p.rect('#d44435',x-2,y-2,6,3);
  p.rect('#ff7050',x-2,y-2,4);
  p.rect(light,x+1,y-1,2);
  p.rect(light,x-2,y+1,8);
}

export function runner(p,x,y,t,pose='run') {
  local(p,x,y);
  const {rect:r,line:l,oval:o}=p;
  const walking=pose==='walk', jump=pose==='jump', slide=pose==='slide';
  const a=t*(walking?8:16),step=jump?1:Math.sin(a),swing=walking?6:11;
  const hip=slide?-6:-17-Math.round(Math.abs(step)*2);
  const chestX=slide?-9:walking?0:4;
  const chestY=hip-(slide?4:13);
  function leg(side){
    const stride=side*step;
    const knee=slide?[8,-6]:[3+stride*swing*.68,hip+8-Math.max(0,stride)*(jump?10:4)];
    const ankle=slide?[17,-3]:[stride*swing-2,-3-(jump?9:Math.max(0,side*Math.cos(a))* (walking?5:10))];
    limb(p,[0,hip],knee,side>0?navy:ink);
    limb(p,knee,ankle,side>0?navy:ink);
    if(side>0){
      l('#5276a4',knee[0]+1,knee[1]-1,ankle[0]+1,ankle[1]-1);
      r('#85b7d1',knee[0],knee[1]-2,3);
      r('#212747',ankle[0]-2,ankle[1]-3,5);
    }
    boot(p,...ankle);
  }
  function arm(side){
    const stride=-side*step;
    const elbow=[chestX+stride*9-1,chestY+7];
    const hand=slide?[3,-5]:[elbow[0]+7,elbow[1]-4-stride*5];
    limb(p,[chestX,chestY],elbow,side>0?yellow:orange);
    limb(p,elbow,hand,side>0?yellow:orange);
    if(side>0){
      l('#fff284',chestX+1,chestY,elbow[0]+1,elbow[1]);
      l('#c34b25',elbow[0]-1,elbow[1]+1,hand[0],hand[1]+1);
    }
    o(ink,...hand,3,3);
    o(skin,...hand,2,2);
    r('#fff0b0',hand[0],hand[1]-2,2);
  }
  leg(-1);
  arm(-1);
  leg(1);
  limb(p,[0,hip-1],[chestX,chestY],orange,12);
  limb(p,[2,hip-2],[chestX+1,chestY],yellow,9);
  if(!slide) {
    r(ink,chestX-12,chestY,8,13);
    r('#824636',chestX-11,chestY+1,6,10);
    r('#dd7745',chestX-11,chestY+6,5,2);
    r('#ffb45e',chestX-10,chestY+2,4);
    r('#4c2835',chestX-11,chestY+6,6,2);
    r('#ffd370',chestX-9,chestY+6,2,2);
    l('#c14a25',chestX-3,chestY,0,hip-1,2);
    l('#fff597',chestX+4,chestY+3,5,hip-1);
    r('#8f392d',-4,hip+3,11,2);
    r('#fff297',2,hip+3,3);
  }
  const flap=Math.sin(t*19)*2;
  const tip=chestY-5+flap;
  l(ink,chestX-15,tip,chestX-23,tip-1-flap*1.35,4);
  l('#cb2132',chestX-15,tip+1,chestX-22,tip-flap*1.35,2);
  l(ink,chestX-6,chestY-4,chestX-19,chestY-6+flap,4);
  l('#ff4931',chestX-6,chestY-3,chestX-19,chestY-5+flap,2);
  head(p,chestX+(slide?-7:-4),chestY-(slide?15:16),'#2d425e');
  r(ink,chestX-6,chestY-5,14,5);
  r('#ef3529',chestX-5,chestY-4,12,3);
  r('#ff6944',chestX-5,chestY-4,9);
  arm(1);
  p.ctx.restore();
}

// Hip, shoulder, two knees and boots, then the elbows and hands.
// The far hand reaches for the bus. The near one braces the fall.
const lossPoses=[
  [.64, [0,-17, 1,-30, 7,-9, 6,-3, 0,-10,-6,-3, 8,-26,14,-30, -5,-23,1,-18]],
  [1.03,[0,-17, 3,-30, 5,-9, 5,-3, 0,-10,-5,-3, 12,-32,21,-36, -1,-22,3,-16]],
  [1.43,[0,-17, 3,-30, 5,-9, 5,-3, 0,-10,-5,-3, 12,-31,21,-32, 0,-22,4,-16]],
  [1.72,[-2,-14,4,-26, 6,-9, 5,-3, 3,-8, -6,-3, 12,-25,19,-22, 1,-18,6,-12]],
  [2.03,[-3,-10,5,-21, 7,-5, 0,-3, 4,-3, -7,-3, 12,-18,20,-13, 4,-13,10,-7]],
  [2.19,[-3,-8, 7,-16, 8,-3,-3,-3, 4,-3, -8,-3, 14,-13,20,-7, 8,-8,15,-2]],
  [2.36,[-4,-9, 6,-18, 8,-3,-3,-3, 4,-3, -8,-3, 13,-13,20,-9, 8,-9,15,-2]],
  [2.88,[-5,-8, 5,-16, 8,-3,-3,-3, 4,-3, -8,-3, 12,-11,11,-5, 7,-8,15,-2]],
  [3.65,[-6,-8, 5,-14, 8,-3,-3,-3, 4,-3, -8,-3, 12,-10,11,-5, 6,-6,15,-2]]
];

export function defeat(p,x,g,age){
  local(p,x,g);
  const next=lossPoses.findIndex(([time])=>time>=age);
  const i=next<0?lossPoses.length-1:Math.max(1,next);
  const [a,start]=lossPoses[i-1], [b,end]=lossPoses[i];
  const f=clamp((age-a)/(b-a));
  const pose=start.map((v,k)=>Math.round(v+(end[k]-v)*f*f*(3-2*f)));
  const [hx,hy,sx,sy]=pose;
  const hip=[hx,hy], shoulder=[sx,sy];
  const point=k=>pose.slice(k,k+2);
  const {rect:r,oval:o,line:l}=p;

  for(const k of [4,8]){
    const knee=point(k), ankle=point(k+2);
    const color=k===4?ink:navy;
    limb(p,hip,knee,color,5);
    limb(p,knee,ankle,color);
    if(age<1.88) boot(p,...ankle);
    else {
      r(ink,ankle[0]-5,ankle[1]-3,8,6);
      r('#cd3833',ankle[0]-4,ankle[1]-2,5,4);
      r(light,ankle[0]-4,ankle[1]+1,6);
    }
  }

  function arm(k,colour){
    const elbow=point(k),hand=point(k+2);
    limb(p,shoulder,elbow,colour);
    limb(p,elbow,hand,colour);
    o(colour,...elbow,2,2);
    const planted=k===16&&age>=2.16;
    o(ink,...hand,planted?4:3,planted?2:3);
    o(skin,...hand,planted?3:2,planted?1:2);
  }
  arm(12,orange);
  limb(p,hip,shoulder,orange,12);
  limb(p,[hx+1,hy-1],[sx+1,sy],yellow,9);
  const lean=clamp((age-1.45)/1.2);
  const packX=Math.round(sx-11-3*lean),packY=Math.round(sy-6*lean);
  r(ink,packX,packY,9,13);
  r('#974737',packX+1,packY+1,7,10);
  r('#ed8b48',packX+1,packY+6,6,2);
  l(ink,sx-5,sy-4,packX-5,sy-2+lean*5,4);
  l('#ff4931',sx-5,sy-3,packX-5,sy-1+lean*5,2);
  const bow=clamp((age-2.36)/1.14);
  if(bow<.57) head(p,Math.round(sx-4+lean*3+bow*3),Math.round(sy-15+lean*2+bow*4),'#2d425e');
  else p.sprite([
    '....#####......',
    '...#bbccc##....',
    '..#bbcccccc#...',
    '..#ccccccccc#..',
    '.####cccccccc#.',
    '.#hh####ccccc#.',
    '.#hhsssb#######',
    '..#hsssssss#...',
    '...#ssss##sw#..',
    '....#sssss##...',
    '.....#####.....'
  ],{'#':ink,b:'#6383a5',c:'#2d425e',h:'#602c37',s:skin,w:'#ffdda1'},sx+1,sy-12+Math.round(bow*3));
  r(ink,sx-6,sy-5,13,5);
  r('#ef3529',sx-5,sy-4,11,3);
  arm(16,yellow);
  p.ctx.restore();
}

export function pistol(p,x,y){
  local(p,x,y);
  p.rect(ink,-6,-3,19,6);
  p.rect('#536681',-5,-2,17,2);
  p.rect('#c1d9e3',-4,-2,13);
  p.rect(ink,9,-4,2,2);
  p.rect(ink,-4,-4,2,2);
  p.line(ink,-4,1,-6,7,5);
  p.rect('#455263',-4,4,2,5);
  p.rect(ink,-1,5,5,2);
  p.rect(ink,4,2,2,4);
  p.ctx.restore();
}

export function armed(p,x,y,face,jumping,recoil,runTime=0){
  local(p,x,y);
  p.ctx.scale(face,1);
  runner(p,0,0,runTime,jumping?'jump':runTime?'run':'walk');
  const dx=16-Math.round(4*recoil);
  limb(p,[0,-31],[dx,-26],yellow,5);
  pistol(p,dx+2,-27);
  p.oval(ink,dx,-24,4,3);
  p.oval(skin,dx,-24,3,2);
  if(recoil>.25){
    p.poly('#ff9b24',[dx+14,-26,dx+26,-34,dx+23,-28,dx+31,-26,dx+20,-25,dx+22,-20]);
    p.rect(light,dx+14,-29,9,4);
  }
  p.ctx.restore();
}

export function kneeling(p,x,y,face,lean=0){
  local(p,x,y);
  p.ctx.scale(face,1);
  const sx=3+lean*6,sy=-23+lean*6;
  for(const d of [-1,1]){
    const knee=[d*4+5,-3],foot=[d*4-7,-3];
    limb(p,[0,-11],knee,navy,5);
    limb(p,knee,foot,navy,4);
    boot(p,...foot);
  }
  limb(p,[0,-11],[sx,sy],orange,12);
  limb(p,[1,-11],[sx+1,sy],yellow,9);
  p.rect(ink,sx-12,sy-2,7,12);
  p.rect('#a45136',sx-11,sy,5,8);
  head(p,sx-4,sy-14,'#2d425e');
  p.rect(ink,sx-7,sy-5,15,5);
  p.rect('#ef3529',sx-6,sy-4,13,3);
  limb(p,[sx,sy],[sx+5,-9],yellow);
  limb(p,[sx+5,-9],[sx+8+lean*6,-5],yellow);
  p.oval(skin,sx+8+lean*6,-5,2,2);
  p.ctx.restore();
}

export function grip(p,x,y){
  for(const d of [-1,1]){
    const a=x+d*8;
    p.oval(ink,a,y,4,3);
    p.oval(skin,a,y,3,2);
    p.rect(light,a-2,y-2,4);
    p.rect('#bf6244',a,y,1,2);
  }
}

export function fromBehind(p,x,y,t,pose,lean){
  local(p,x,y);
  const {rect:r,oval:o,line:l,ctx}=p;
  const slide=pose==='slide',jump=pose==='jump',stride=Math.sin(t*16);
  ctx.rotate(lean*.22);
  if(slide)ctx.scale(1,.44);
  for(const d of [-1,1]){
    const foot=d*(slide?12:6),lift=jump?(d===1?10:4):Math.max(0,d*stride)*12;
    limb(p,[4*d,-21],[foot,-5-lift],navy,7);
    o(ink,foot,-4-lift,5,4);
    r('#e13a36',foot-4,-6-lift,9,5);
    r(light,foot-4,-3-lift,9,2);
    r('#923449',foot-3,-5-lift,6);
  }
  ctx.translate(0,jump?0:-Math.round(Math.abs(stride)*3));
  for(const d of [-1,1]){
    const dy=jump?-42:slide?-16:-24+d*stride*8;
    limb(p,[d*8,-33],[d*15,dy],yellow,6);
    o(ink,d*16,dy,4,4);
    o(skin,d*16,dy,3,3);
  }
  r(ink,-11,-38,23,21);
  r(orange,-9,-37,19,18);
  r(yellow,-8,-36,17,15);
  o(ink,0,-46,11,11);
  r('#6c3534',-8,-48,17,10);
  for(const d of [-1,1])o(skin,d*10,-43,2,3);
  o(ink,0,-52,11,7);
  o('#385584',0,-52,10,6);
  r('#7797cf',-6,-57,11,2);
  r('#273555',-9,-52,19,5);
  r(ink,-4,-51,9,4);
  r('#ffc950',-4,-48,9,2);
  r(ink,-9,-41,19,6);
  r('#f23c33',-8,-40,17,4);
  for(let i=0;i<19;i++){
    const u=-4-i*.8+Math.sin(i*.22+t*10)*3;
    r('#7b2234',u-1,-40+i,6,2);
    r('#ff4931',u,-40+i,4,2);
  }
  r(ink,-7,-35,15,16);
  r('#874033',-5,-34,11,14);
  r('#d36628',-5,-33,11,6);
  r('#ffc351',-4,-33,9,2);
  l(ink,-6,-27,6,-27,2);
  r('#ffdc80',-1,-28,3,4);
  ctx.restore();
}

export function onBench(p,x,y,t){
  local(p,x,y);
  const {rect:r,oval:o,ctx}=p;
  const sip=clamp((t-.35)*2)-clamp((t-1.6)*2);
  const phone=clamp((t-2.42)*2.5);
  const shout=t>3.2;
  for(const d of [-1,1]){
    const k=5*d;
    limb(p,[0,-17],[k+5,-15],navy,6);
    limb(p,[k+5,-15],[k+7,-4],navy,5);
    boot(p,k+8,-3);
  }
  const bob=shout?Math.round(Math.sin(t*21)*1.6):0;
  ctx.translate(0,bob);
  limb(p,[0,-20],[1,-31],yellow,12);
  r(ink,-7,-37,16,5);
  r('#ff392c',-6,-36,14,3);
  r('#c8202d',-8,-34,3,13);
  head(p,-5,-47,'#304775');
  if(shout)o(ink,6,-36,2,2);
  const a=14+7*phone,b=-19-16*phone;
  const elbow=[10+4*phone,-20-5*phone];
  limb(p,[4,-29],elbow,yellow,5);
  limb(p,elbow,[a,b+3],orange,4);
  local(p,a,b);
  ctx.rotate(.2+phone*.97);
  r(ink,-4,-8,9,17);
  r('#4ebbea',-3,-6,7,13);
  r('#153456',-2,-5,5,11);
  r(light,-1,7,3);
  if(phone===1){
    o('#ff3651',0,4,1+Number(Math.sin(t*14)>0),1);
    for(let i=0;i<4;i++){
      const n=shout?Math.round(1+Math.sin(t*19+i*2)):0;
      r('#92ffdb',-n,-5+2*i,1+2*n);
    }
  }
  ctx.restore();
  o(skin,a,b+4,3,3);
  r('#ffdc97',a-2,b+2,4,2);
  const dx=-9+25*sip,dy=-17-13*sip;
  limb(p,[-4,-30],[-10+15*sip,-22],yellow,5);
  limb(p,[-10+15*sip,-22],[dx,dy],orange,4);
  local(p,dx,dy);
  ctx.rotate(-.16-.87*sip);
  r(ink,-2,-10,5,7);
  r(ink,-5,-5,11,14);
  r('#93dedf',-1,-9,3,6);
  r('#62a8be',-4,-4,9,12);
  r('#e8ffff',-3,-4,2,11);
  r(light,-4,-1,9,7);
  r('#da3a38',-4,-1,9,2);
  r('#175a9a',-3,3,7,2);
  r('#cc2629',-1,-10,3,2);
  ctx.restore();
  o(skin,dx,dy,3,3);
  ctx.restore();
}
