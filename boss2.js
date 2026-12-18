import { ink,light } from './street-art.js';
import { local,limb } from './character.js';

export function boss2(p,x,y,t,walk=0){
  local(p,x,y);
  const {oval:o,rect:r,line:l,poly:q,ctx}=p;
  const fur='#ef7320',gold='#ffbd48',black='#352136';
  const step=Math.sin(t*12)*walk;
  o('#6a334882',0,1,33,5);
  let a=[12,-26];
  for(let i=0;i<10;i++){
    const b=[15+i*3,-23+7*Math.sin(i*.55)-i*1.6+Math.sin(t*4+i*.3)*4];
    limb(p,a,b,i%3?fur:black,5);
    a=b;
  }
  for(const d of [-1,1]){
    const lift=Math.max(0,d*step)*11;
    limb(p,[d*10,-31],[d*14,-7-lift],black,14);
    o(ink,d*14,-6-lift,11,7);
    o(fur,d*14,-6-lift,9,5);
    r(light,d*14-7,-6-lift,14,4);
  }
  ctx.translate(0,Math.round(Math.sin(t*4)*2-Math.abs(step)*4));
  o(ink,0,-44,27,26);
  o(fur,0,-44,25,24);
  o(light,-2,-44,16,24);
  r(ink,-20,-30,41,9);
  r('#ffc038',-7,-30,12,8);
  r(black,-4,-28,6,4);
  for(const d of [-1,1]){
    const hand=d*32;
    const h=-35+d*step*10;
    limb(p,[d*21,-56],[hand,h],fur,17);
    for(let i=0;i<3;i++)l(black,d*(22+i*3)-6,-54+i*5,d*(23+i*3)+4,-53+i*5,3);
    o(ink,hand,h,11,12);
    o('#b82533',hand,h,9,10);
    r('#fa4934',hand-7,h-7,14,6);
    r('#ffb15e',hand-5,h-7,8,2);
    o(ink,d*21,-89,10,10);
    o(fur,d*21,-89,8,8);
    o(black,d*21,-89,5,5);
  }
  o(ink,0,-75,29,25);
  o(fur,0,-75,27,23);
  o(gold,-3,-81,22,15);
  for(const d of [-1,1]){
    for(let i=0;i<3;i++)q(black,[d*27,-85+7*i,d*15,-81+7*i,d*27,-79+7*i]);
    q(black,[d*15,-95,d*9,-82,d*8,-97]);
    o(light,d*11,-76,8,6);
    r(ink,d*9-3,-80,6,10);
    r('#f1c53c',d*9-1,-77,2,5);
    l(ink,d*3-2,-81,d*18-2,-86,4);
    o(light,d*8,-65,11,8);
    for(let i=0;i<3;i++)l(black,14*d,-67+i*3,29*d,-69+i*5);
  }
  q(black,[-5,-98,5,-98,0,-85]);
  o(ink,0,-69,7,5);
  r('#aa5450',-4,-72,8,2);
  r(ink,-11,-61,22,4);
  for(const d of [-1,1])q(light,[d*10,-61,d*5,-61,d*7,-54]);
  r(ink,-20,-55,40,5);
  r('#d12233',-19,-54,38,3);
  ctx.restore();
}
