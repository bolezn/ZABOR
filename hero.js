import { ink,light } from './street-art.js';
import { clamp } from './race.js';
import { local, limb, head, skin, navy } from './character.js';

const orange='#e67519', yellow='#ffc32a';

function boot(p,x,y){
  p.rect(ink,x-3,y-2,10,5);
  p.rect('#d44435',x-2,y-2,6,3);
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
    boot(p,...ankle);
  }
  function arm(side){
    const stride=-side*step;
    const elbow=[chestX+stride*9-1,chestY+7];
    const hand=slide?[3,-5]:[elbow[0]+7,elbow[1]-4-stride*5];
    limb(p,[chestX,chestY],elbow,side>0?yellow:orange);
    limb(p,elbow,hand,side>0?yellow:orange);
    o(ink,...hand,3,3);
    o(skin,...hand,2,2);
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
    l('#fff597',chestX+4,chestY+3,5,hip-1);
  }
  const flap=Math.sin(t*19)*2;
  l(ink,chestX-6,chestY-4,chestX-19,chestY-6+flap,4);
  l('#ff4931',chestX-6,chestY-3,chestX-19,chestY-5+flap,2);
  head(p,chestX+(slide?-7:-4),chestY-(slide?13:15),'#2d425e');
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
