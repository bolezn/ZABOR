import { ink,light } from './street-art.js';
import { clamp } from './race.js';
import { pixelCanvas } from './pixel.js';
import { local, limb, head, skin, navy } from './character.js';

const coats={
  ginger:['#b25522','#ffab52','#ffdec1','#ef3841'],
  black:['#39344a','#665c75','#d19560','#ffca24'],
  snow:['#f5e6ca','#fff8ee','#fff5df','#008aed'],
  gold:['#d28424','#ffda7d','#fff3bf','#147b65'],
  patched:['#f2dfb6','#fffcdb','#fff5e3','#e52838'],
  slate:['#687d95','#a1b7c9','#f8f6df','#992e4c']
};

export function dog(p,x,y,type,t,air,look,until){

  local(p,x,y-air);
  const {oval:o,rect:r,line:l}=p;
  const sit=type==='sit';
  const [fur,shine,muzzle,collar]=coats[look];
  const crouch=type==='leap' && until>.78 && until<1.09;
  const bob=sit?0:Math.round(Math.sin(t*21));
  const tail=Math.sin(t*11)*2;
  const h=sit?-13:crouch?-7:-11+bob;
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
    r(shine,-6,h-4,12,2);
  }
  r('#4e203f66',-3,h+2,10,2);
  r(shine,4,h-4,5);
  if(look==='patched'||look==='slate'){
    o('#353141',4,h-1,4,4);
    r('#353141',9,h,3,3);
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
  ],{'#':ink,f:fur,h:shine,w:muzzle,b:'#582633',t:'#ff8270',r:collar},sit?-17:-21,sit?-29:h-15);
  const u=sit?-17:-21,v=sit?-29:h-15;
  r('#ffffff',u+7,v+5);
  r('#ffdb48',u+9,v+12,2,2);
  r('#fff9dc',u+1,v+7,2);
  p.ctx.restore();
}

const rides={
  cap:   {frame:'#45f2a4',coat:'#087d88',sleeve:'#22cdb0',pants:navy},
  braid: {frame:'#ffe039',coat:'#c93277',sleeve:'#fc77a1',pants:'#512f65'},
  beard: {frame:'#ff4d34',coat:'#414b99',sleeve:'#788be8',pants:'#47566e'},
  tiger: {frame:'#54d4ff',coat:'#ef6b13',sleeve:'#ff9727',pants:'#f77a20'},
  deer:  {frame:'#e788ff',coat:'#9c4931',sleeve:'#ce7438',pants:'#b25a2c'}
};

function mascot(p,tiger,t){
  const {oval:o,rect:r,line:l}=p;
  const fur=tiger?'#ff8b16':'#bf642f',shade=tiger?'#d64915':'#803929';
  const tail=Math.round(Math.sin(t*9)*3);
  if(tiger){
    l(ink,4,-21,14,-17,5);
    l(ink,14,-17,18,-23+tail,5);
    l(fur,5,-20,15,-16,3);
    l(fur,15,-16,19,-22+tail,3);
    for(const [x,y] of [[11,-18],[16,-17],[19,-22+tail]]) r(ink,x,y,3,3);
    for(const y of [-33,-28,-23]) r(ink,3,y,5,2);
    r(ink,-2,-15,6,2);
    for(const x of [-10,2]) {
      o(ink,x,-50,5,5);
      o(fur,x,-50,4,4);
      o('#ffb097',x,-50,2,2);
    }
  } else {
    o(ink,9,-21,5,4);
    o(light,10,-22,3,3);
    for(const x of [-9,1]){
      const d=x<0?-1:1;
      for(const [c,w] of [[ink,4],['#ffcc7c',2]]){
        const inset=(4-w)/2;
        l(c,x+inset,-50+inset,x+4*d+inset,-59+inset,w);
        l(c,x+3*d+inset,-55+inset,x+7*d+inset,-57+inset,w);
      }
      o(ink,x+5*d,-49,5,3);
      o('#ffac6e',x+5*d,-49,4,2);
    }
    for(const [x,y] of [[4,-33],[2,-29],[6,-26]]) r(light,x,y,2,2);
  }
  o(ink,-4,-43,12,10);
  o(shade,-4,-43,11,9);
  o(fur,-6,-45,9,7);
  o(light,-11,-40,6,4);
  o(light,-4,-40,4,4);
  r(ink,-12,-39,6);
  o(tiger?ink:'#e62526',-14,-42,3,2);
  r(light,-15,-43,2);
  o(ink,-9,-46,2,2);
  r(light,-10,-47);
  if(tiger){
    r(ink,-6,-52,3,5);
    r(ink,-1,-51,2,3);
    r(ink,1,-46,6,2);
    r(ink,3,-42,4,2);
    r(ink,-7,-40);
    r(ink,-5,-41);
  } else {
    r(light,-10,-50,4,1);
    r(light,0,-48,2,2);
    r(light,3,-45,2,2);
    r('#e62d33',-7,-36,14,3);
    r('#ffcb40',-6,-34,3,3);
  }
}

function rider(p,look,t) {
  const {rect:r,oval:o,line:l}=p;
  const {coat,sleeve,pants}=rides[look];
  const animal=look==='tiger'||look==='deer';
  limb(p,[4,-22],[8,-9],animal?coat:ink,animal?6:4);
  limb(p,[1,-22],[0,-8],pants,animal?7:5);
  r(ink,-6,-10,10,5);
  r(animal?light:sleeve,-5,-9,8,2);
  limb(p,[2,-23],[-1,-35],coat,animal?14:11);
  r(animal?light:sleeve,-6,-37,6,10);
  if(animal) mascot(p,look==='tiger',t);
  else if(look==='cap'){
    p.ctx.scale(-1,1);
    head(p,-6,-49,'#8456bd');
    p.ctx.scale(-1,1);
  } else if(look==='braid'){
    o(ink,0,-43,8,8);
    o('#762f25',0,-43,7,7);
    r('#ffb681',-8,-46,9,8);
    r(ink,-6,-44,2,2);
    r('#f58431',-6,-49,10,5);
    r('#ffb64d',-5,-49,6,2);
    o('#ffd633',6,-43,3,3);
    for(let i=0;i<5;i++){
      const y=-44+i+Math.sin(t*12+i*.4)*i*.6;
      o(ink,9+2*i,y,3,3);
      o(i%2?'#ee762c':'#ffaf3d',9+2*i,y,2,2);
    }
  } else {
    o(ink,-1,-43,8,9);
    r('#d8895e',-9,-46,12,8);
    r('#52293a',-10,-41,12,7);
    r('#713a37',-10,-41,10,3);
    r(ink,-7,-44,2,2);
    r('#ed4128',-7,-51,12,6);
    r('#ff7945',-9,-48,15,4);
    r('#c2b9b2',0,-44,2,5);
    r('#e1ded1',-5,-41,3,1);
  }
  limb(p,[0,-33],[-6,-28],sleeve,animal?6:4);
  limb(p,[-6,-28],[-12,-29],animal?coat:sleeve,4);
  o(ink,-12,-29,3,3);
  o(animal?light:skin,-12,-29,2,2);
}

// Rotate pre-rasterized layers to keep outlines sharp during a trick or a fall.
const riderLayer=pixelCanvas(64,72);
const scooterLayer=pixelCanvas(64,72);

function scooterFrame(p,color){
  const {rect:r,oval:o}=p;
  r(ink,-12,-6,24,5);
  r(color,-11,-5,23,3);
  limb(p,[-12,-5],[-10,-29],color,3);
  r(ink,-15,-30,10,3);
  r('#ffda4c',-15,-27,3,4);
  for(const a of [-12,12]){
    o(ink,a,-4,5,5);
    o(color,a,-4,3,3);
    o(ink,a,-4,1,1);
    r(light,a-1,-6,2);
  }
}

export function scooter(p,x,y,t,fall,look){
  const tilt=clamp(fall*3.4);
  for(const layer of [riderLayer,scooterLayer]) {
    layer.ctx.clearRect(0,0,64,72);
    local(layer,32,66);
    const human=layer===riderLayer;
    if(human) rider(layer,look,t);
    else scooterFrame(layer,rides[look].frame);
    layer.ctx.restore();
    local(p,x+tilt*(human?-7:14),y-(human?tilt*4:0));
    p.ctx.rotate(tilt*(human?-1.52:1.1));
    p.ctx.drawImage(layer.canvas,-32,-66);
    p.ctx.restore();
  }
}

export function puddle(p,x,y,t,width=24) {
  local(p,x,y);
  p.ctx.scale(width/24,1);
  x=y=0;
  p.oval('#41324d',x,y+1,24,6);
  p.oval('#276294',x,y,23,6);
  p.rect('#e88c83',x-19,y+3,23);
  p.rect('#604771',x-12,y+4,18);
  p.oval('#4db5dc',x,y,21,4);
  for(let i=0;i<5;i++){
    p.rect('#17437888',x-14+i*6,y-3,2+i%3,6-i%4);
    p.rect('#ffefad',x-12+i*6,y+Math.sin(t*4+i)*3,4);
  }
  p.rect(light,x-16,y-3,15);
  p.rect('#b0e8ef',x+4,y+2,14);
  p.rect('#f5a450',x+11,y-1,4,2);
  p.rect('#f4fbfb',x-7+Math.sin(t*5)*5,y+1,8);
  p.rect('#ffedc9',x-20,y,4);
  p.ctx.restore();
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
