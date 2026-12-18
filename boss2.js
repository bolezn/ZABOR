import { ink,light } from './street-art.js';
import { local,limb } from './character.js';

export function boss2(p,x,y,t,walk=0,pose="idle"){
  local(p,x,y);
  const {oval:o,rect:r,line:l,poly:q,ctx}=p;
  const fur='#ef7320',gold='#ffbd48',black='#352136';
  const dance=pose==='dance',kick=pose==='kick',leap=pose==='pounce';
  const step=dance?Math.sin(t*11):Math.sin(t*12)*walk;
  if(pose==='idle')o('#6a334882',0,1,33,5);
  for(const d of [-1,1]){
    if(kick||leap){
      const x=kick?(d===1?68:-17):d*21,y=kick?(d===1?-10:-18):-17;
      limb(p,[d*9,-29],[x,y],black,15);
      l('#ffac29',d*9,-25,x,y+4,3);
      o(ink,x,y,10,12);
      o(fur,x,y,8,9);
      r(light,x+2,-7+y,6,14);
      continue;
    }
    const lift=Math.max(0,d*step)*(dance?19:11);
    const h=-6-lift;
    limb(p,[d*10,-31],[d*20,h],fur,14);
    o(ink,d*16,h-9,8,7);o('#483249',d*16,h-10,6,5);
    r(ink,d*20-7,h-8,14,9);
    o(ink,d*21,h+1,12,5);r('#73485a',d*21-8,h,16,2);
    r(gold,d*20-3,h-6,7,2);
  }
  ctx.translate(0,Math.round(Math.sin(t*4)*2-Math.abs(step)*4));
  if(dance||kick||leap){
    ctx.translate(0,-29);
    ctx.rotate(dance?step*.26:kick?-.48:.91);
    ctx.translate(0,29);
  }
  q(ink,[-29,-61,-20,-27,19,-27,30,-61,13,-69,-13,-69]);
  q(fur,[-27,-60,-18,-29,17,-29,27,-60,13,-66,-12,-66]);
  for(const d of [-1,1]){
    o('#ff9332',d*10,-52,12,8);
    for(let i=0;i<4;i++)q(black,[d*(26-i*2),-60+i*8,d*(2+i),-55+i*7,d*(25-i*2),-52+i*8]);
  }
  r(ink,-20,-32,41,10);
  o(ink,2,-27,10,8);o(gold,2,-27,8,6);
  q(ink,[-4,-30,2,-27,8,-30,2,-22]);r(light,1,-29,2,2);
  for(const d of [-1,1]){
    const hand=d*(dance?41:leap?36:34)+3;
    const h=dance?-64+d*step*28:leap?-91:kick?-56+d*12:-49+d*step*10;
    const elbow=[d*31,-35];
    limb(p,[d*20,-55],elbow,fur,16);
    limb(p,elbow,[hand,h],fur,14);
    for(let i=0;i<3;i++)q(black,[d*(22+i*3),-59+i*7,d*(33+i*2),-53+i*7,d*(23+i*3),-54+i*7]);
    o(ink,elbow[0],elbow[1],9,9);
    o('#c64926',elbow[0],elbow[1],7,7);
    o(fur,elbow[0]-d*2,elbow[1]-3,6,6);
    q(black,[d*39,-42,d*29,-37,d*39,-38]);
    q(black,[d*19,-59,d*25,-53,d*21,-44]);
    o(ink,hand,h,11,11);o('#51354a',hand,h,9,9);
    for(let j=0;j<3;j++){
      r('#ff9658',hand-4+j*4,h-7,3,7);
      r('#ffe396',hand-4+j*4,h-7,3,2);
    }
    o('#ed733a',hand+4,h+1,4,3);
    o(ink,d*16,-93,7,7);o(fur,d*16,-93,5,5);o('#fee4b1',d*16,-93,3,3);
  }
  o(ink,0,-78,23,22);o(fur,0,-78,21,20);
  o('#ffa531',2,-87,15,9);
  for(const d of [-1,1]){
    for(let i=0;i<3;i++)q(black,[d*21,-90+i*7,d*12,-86+i*7,d*22,-84+i*7]);
    q(black,[d*14,-94,d*7,-84,d*9,-96]);
  }
  q(black,[-4,-98,5,-98,1,-85]);
  o(light,5,-73,17,14);
  o('#ff9859',7,-68,12,11);
  r(ink,-22,-82,46,3);
  for(const a of [-3,15]){
    r(ink,a-8,-84,17,12);r(ink,a-6,-72,13,2);
    r('#97cad7',a-6,-82,13,9);r('#fef1cb',a-5,-81,11,7);r('#e48c57',a-5,-81,10,2);
    r(ink,a,-79,4,5);r('#fff',a+1,-79,2,2);
    l(ink,a-6,-84,a+5,-81,2);
    r('#fff',a-5,-80,2,4);
  }
  q('#c15022',[6,-76,12,-70,5,-69]);
  q(ink,[1,-64,4,-68,14,-67,16,-63,3,-63]);r(light,4,-66,10,2);
  l('#cb4929',5,-61,11,-61);
  for(const d of [-1,1]){
    q('#fff1cc',[5+14*d,-73,5+18*d,-75,5+13*d,-65]);
    l(ink,5+4*d,-82,5+13*d,-86,2);
  }
  if(pose==='laugh'){o(ink,7,-65,9,6);o('#ff5343',7,-62,6,2);}
  ctx.restore();
}
