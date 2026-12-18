import {face as slet,shirt} from './slet.js';
import { ink,light } from './street-art.js';
import { clamp } from './race.js';
import { local, limb, skin } from './character.js';

const violet='#a54bcb', plum='#702e93', denim='#3966a7';

function boot(p,x,y){
  p.rect(ink,x-3,y-2,10,5);
  p.rect('#874332',x-2,y-2,8,3);
  p.rect('#d37839',x-2,y-2,4);
  p.rect('#ffce56',x+1,y-1,3);
  p.rect(ink,x-2,y+1,8);
}

export function runner(p,x,y,t,pose='run',aiming=false) {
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
    const ankle=aiming&&walking?[side*5-1,-3]:slide?[17,-3]:[stride*swing-2+side*2,-3-(jump?9:Math.max(0,side*Math.cos(a))* (walking?5:10))];
    limb(p,[0,hip],knee,side>0?denim:'#283a68');
    limb(p,knee,ankle,side>0?denim:'#283a68');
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
    limb(p,[chestX-3,chestY],elbow,side>0?'#933cc4':'#552872',6);
    limb(p,elbow,hand,skin,4);
    l('#ef8cb0',chestX-4,chestY-1,elbow[0]-1,elbow[1]-2,2);
    r('#421449',chestX-4,chestY,3,2);
    o(ink,...hand,3,3);
    o(skin,...hand,2,2);
    r('#fff0b0',hand[0],hand[1]-2,2);
  }
  leg(-1);
  arm(-1);
  leg(1);
  shirt(p,chestX,chestY,hip);
  if(slide){
    local(p,chestX-5,chestY);
    p.ctx.rotate(-.53);
    slet(p,0,0);
    p.ctx.restore();
  }else slet(p,chestX+1,chestY-4);
  if(!aiming)arm(1);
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
    const color=k===4?ink:denim;
    limb(p,hip,knee,color,5);
    limb(p,knee,ankle,color);
    if(age<1.88) boot(p,...ankle);
    else {
      r(ink,ankle[0]-5,ankle[1]-3,8,6);
      r('#914a2d',ankle[0]-4,ankle[1]-2,5,4);
      r(light,ankle[0]-4,ankle[1]+1,6);
    }
  }

  function arm(k,colour){
    const elbow=point(k),hand=point(k+2);
    limb(p,shoulder,elbow,colour);
    limb(p,elbow,hand,skin);
    o(colour,...elbow,2,2);
    const planted=k===16&&age>=2.16;
    o(ink,...hand,planted?4:3,planted?2:3);
    o(skin,...hand,planted?3:2,planted?1:2);
  }
  arm(12,plum);
  local(p,hx,hy);
  p.ctx.rotate(Math.atan2(sx-hx,hy-sy));
  shirt(p,0,-Math.hypot(sx-hx,hy-sy),0);
  p.ctx.restore();
  const lean=clamp((age-1.45)/1.2);
  const bow=clamp((age-2.36)/1.14);
  local(p,sx+1+lean*5,sy-4+bow*4);
  p.ctx.rotate(lean*.36+bow*.62);
  slet(p,0,0);
  p.ctx.restore();
  arm(16,violet);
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
  runner(p,0,0,runTime,jumping?'jump':runTime?'run':'walk',true);
  const dx=16-Math.round(4*recoil);
  limb(p,[0,-31],[dx,-26],skin,4);
  limb(p,[-3,-31],[4,-29],violet,6);
  p.rect('#ff97b1',-4,-32,7,2);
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
    limb(p,[0,-11],knee,denim,5);
    limb(p,knee,foot,denim,4);
    boot(p,...foot);
  }
  shirt(p,sx,sy,-11);
  slet(p,sx+2,sy-4);
  limb(p,[sx,sy],[sx+4,sy+6],violet,5);
  limb(p,[sx+4,sy+6],[sx+8+lean*6,-5],skin);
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
    limb(p,[4*d,-21],[foot,-5-lift],denim,7);
    o(ink,foot,-4-lift,5,4);
    r('#91442e',foot-4,-6-lift,9,5);
    r(ink,foot-4,-3-lift,9,2);
    r('#dda34a',foot-3,-5-lift,6);
  }
  ctx.translate(0,jump?0:-Math.round(Math.abs(stride)*3));
  for(const d of [-1,1]){
    const dy=jump?-42:slide?-16:-24+d*stride*8;
    limb(p,[d*8,-33],[d*15,dy],skin,5);
    limb(p,[d*8,-33],[d*12,(dy-33)/2],violet,7);
    r('#ffada7',d*12-2,(dy-33)/2,5,2);
    o(ink,d*16,dy,4,4);
    o(skin,d*16,dy,3,3);
  }
  r(ink,-11,-38,23,21);
  r(plum,-9,-37,19,18);
  r(violet,-8,-36,17,15);
  r('#dd74cf',-9,-30,19,4);
  r('#ffad9c',-9,-26,19,5);
  o('#fff29a',4,-25,3,3);
  r('#df77ae',-9,-23,19,2);
  for(const [a,b] of [[-4,-30],[6,-27]]){
    l('#34143e',a,b,a-2,-20,2);
    for(const d of [-1,1]){
      l('#34143e',a,b,a+d*3,b-3,2);
      l('#34143e',a,b,a+d*4,b+1,2);
    }
  }
  o(ink,0,-46,11,11);
  r('#6c3534',-8,-48,17,10);
  for(const d of [-1,1])o(skin,d*10,-43,2,3);
  o(ink,0,-52,11,7);
  o('#11111b',0,-52,10,6);
  r('#383347',-6,-57,10,1);
  r('#211e32',-9,-52,19,5);
  r('#8d4932',-4,-50,9,4);
  r('#0c0b17',-8,-48,17,2);
  r('#ffc950',2,-48,3,2);
  r('#612b85',-9,-39,19,3);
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
    limb(p,[0,-17],[k+5,-15],denim,6);
    limb(p,[k+5,-15],[k+7,-4],denim,5);
    boot(p,k+8,-3);
  }
  const bob=shout?Math.round(Math.sin(t*21)*1.6):0;
  ctx.translate(0,bob);
  shirt(p,1,-31,-20);
  slet(p,1,-35);
  if(shout)o(ink,6,-38,3,3);
  const a=14+7*phone,b=-19-16*phone;
  const elbow=[10+4*phone,-20-5*phone];
  limb(p,[4,-29],elbow,violet,5);
  limb(p,elbow,[a,b+3],skin,4);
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
  limb(p,[-4,-30],[-10+15*sip,-22],violet,5);
  limb(p,[-10+15*sip,-22],[dx,dy],skin,4);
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
