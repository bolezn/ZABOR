import { ink,light } from './street-art.js';
import { clamp } from './race.js';

const orange='#e67519', yellow='#ffc32a', skin='#ffb176', navy='#324366';

function local(p,x,y) {
  p.ctx.save();
  p.ctx.translate(Math.round(x),Math.round(y));
}

function limb(p,from,to,color,width=4) {
  const d=Math.floor(width/2);
  p.line(ink,from[0]-d-1,from[1]-d-1,to[0]-d-1,to[1]-d-1,width+2);
  p.line(color,from[0]-d,from[1]-d,to[0]-d,to[1]-d,width);
}

function boot(p,x,y){
  p.rect(ink,x-3,y-2,10,5);
  p.rect('#d44435',x-2,y-2,6,3);
  p.rect(light,x-2,y+1,8);
}

function head(p,x,y,cap) {
  p.sprite([
    '...#######....',
    '..#hhccccc#...',
    '.#hcccccccc#..',
    '.#cccccccccc#.',
    '##############',
    '#bbbbbbbddddd#',
    '.###b#sssss#..',
    '..#bs#sss#s#..',
    '..#bsssssssw#.',
    '...#bssssss#..',
    '....#sssss#...',
    '.....#####....'
  ],{'#':ink,s:skin,b:'#602c37',d:'#416080',c:cap,h:'#6b85a1',w:'#ffde9e'},x,y);
}

export function runner(p,x,y,t,pose='run') {
  local(p,x,y);
  const {rect:r,line:l,oval:o}=p;
  const walking=pose==='walk', jump=pose==='jump', slide=pose==='slide', kneel=pose==='kneel';
  const a=t*(walking?8:16),step=jump?1:Math.sin(a),swing=walking?6:11;
  const hip=kneel?-9:slide?-6:-17-Math.round(Math.abs(step)*2);
  const chestX=slide?-9:kneel?4:walking?0:4;
  const chestY=hip-(slide?4:13);
  function leg(side){
    const stride=side*step;
    const knee=kneel?[7,-4]:slide?[8,-6]:[3+stride*swing*.68,hip+8-Math.max(0,stride)*(jump?10:4)];
    const ankle=kneel?[-6,-3]:slide?[17,-3]:[stride*swing-2,-3-(jump?9:Math.max(0,side*Math.cos(a))* (walking?5:10))];
    limb(p,[0,hip],knee,side>0?navy:ink);
    limb(p,knee,ankle,side>0?navy:ink);
    boot(p,...ankle);
  }
  function arm(side){
    const stride=-side*step;
    const elbow=[chestX+stride*9-1,chestY+7];
    const hand=slide?[3,-5]:kneel?[12,0]:[elbow[0]+7,elbow[1]-4-stride*5];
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
  head(p,chestX+(kneel?1:slide?-7:-4),chestY-(slide?13:kneel?11:15),'#2d425e');
  r(ink,chestX-6,chestY-5,14,5);
  r('#ef3529',chestX-5,chestY-4,12,3);
  r('#ff6944',chestX-5,chestY-4,9);
  arm(1);
  p.ctx.restore();
}

export function dog(p,x,y,type,t,air){
  local(p,x,y-air);
  const {oval:o,rect:r,line:l}=p;
  const sit=type==='sit',fur=type==='leap'?'#79413a':'#ae5628';
  const bob=sit?0:Math.round(Math.sin(t*21));
  const tail=Math.sin(t*11)*2;
  const h=sit?-13:-11+bob;
  l(ink,7,h,14,h-3,4);
  l(ink,14,h-3,16,h-8+tail,3);
  l(fur,8,h+1,15,h-2,2);
  l(fur,15,h-2,17,h-7+tail);
  if(sit){
    o(ink,4,-6,9,7);
    o(fur,4,-6,8,6);
    o(ink,-3,-12,7,10);
    o(fur,-3,-12,6,9);
  } else {
    o(ink,1,h,13,6);
    o(fur,1,h,12,5);
    r('#e08a46',-6,h-4,12,2);
  }
  for(const s of [-1,1]){
    const dx=sit?-4+s*2:s*(7+Math.sin(t*23)*5);
    const foot=air>0?-6:-2;
    limb(p,[s*5,h+2],[dx,foot],fur,3);
    r(ink,dx-3,foot,6,3);
    r('#ffd3a0',dx-2,foot,4,2);
  }
  p.sprite([
    '.......##....##..',
    '......#ff#..#f#..',
    '.....#ffff##ff#..',
    '....#fhhhhffbf#..',
    '....#fffffffbb#..',
    '...#ffw##fffff#..',
    '.###ffw##fffff#..',
    '#bb#wwwwwwfff#...',
    '###wwwwwfwfff#...',
    '.#bbbbwwwwww#....',
    '..##tt#wwwww##...',
    '...#tt#rrrrrr#...',
    '....##.##rrr##...',
    '.........###.....'
  ],{'#':ink,f:fur,h:'#ffad58',w:'#ffdeb0',b:'#582633',t:'#ff8270',r:'#ff3020'},sit?-17:-21,sit?-29:h-15);
  p.ctx.restore();
}

export function scooter(p,x,y,t,fall=-1){
  local(p,x,y);
  const {rect:r,oval:o}=p;
  const tilt=clamp(fall*3.4);
  p.ctx.translate(-tilt*7,-tilt*4);
  p.ctx.rotate(-tilt*1.52);
  limb(p,[1,-22],[0,-8],navy,5);
  limb(p,[4,-22],[8,-9],ink);
  limb(p,[2,-23],[-1,-35],'#139b98',11);
  r('#53d9be',-6,-37,6,9);
  p.ctx.scale(-1,1);
  head(p,-6,-49,'#8456bd');
  p.ctx.scale(-1,1);
  limb(p,[0,-34],[-6,-29],'#21bfae');
  limb(p,[-6,-29],[-12,-29],skin,3);
  p.ctx.restore();
  local(p,x+tilt*14,y);
  p.ctx.rotate(tilt*1.1);
  r(ink,-12,-6,24,4);
  r('#69eb82',-11,-6,23);
  limb(p,[-12,-5],[-10,-29],'#50707c',2);
  r(ink,-15,-30,10,3);
  r('#ffda4c',-15,-27,3,4);
  for(const a of [-12,12]){
    o(ink,a,-4,5,5);
    o('#ccd6d1',a,-4,2,2);
    r('#23bfad',a,-4);
  }
  p.ctx.restore();
}

export function puddle(p,x,y,t) {
  p.oval('#41324d',x,y+1,24,6);
  p.oval('#276294',x,y,23,6);
  p.oval('#4db5dc',x,y,21,4);
  p.rect(light,x-16,y-3,15);
  p.rect('#b0e8ef',x+4,y+2,14);
  p.rect('#f5a450',x+11,y-1,4,2);
  p.rect('#f4fbfb',x-7+Math.sin(t*5)*5,y+1,8);
  p.rect('#ffedc9',x-20,y,4);
}

export function splash(p,x,g,age) {
  if(age<0||age>.66) return;
  const f=age/.66;
  for(let i=0;i<18;i++){
    const dx=(i%2?1:-1)*(6+f*(18+i));
    const dy=(f*f-f)*(40+13*(i%9));
    p.rect('#176e9e',x+dx,g+dy,3,4);
    p.rect('#9df5ff',x+dx,g+dy,2,2);
  }
}
