import { ink,light } from './street-art.js';
import { local,limb } from './character.js';

export function prickly(p){
  const {rect:r,oval:o,line:l}=p;
  o('#713c4266',-6,1,29,6);
  for(const [x,y,z] of [[-21,-52,-27],[21,-62,-36],[0,-78,0]]){
    if(x){
      l(ink,x-8,z-9,-8,z-9,16);
      l('#206339',x-6,z-7,-6,z-7,12);
      l('#82cc3e',x,z-6,0,z-6,3);
    }
    const a=x?7:11;
    r(ink,x-a,y,2*a+1,z-y);
    o(ink,x,y,a,a);
    r('#126144',x-a+2,y,2*a-3,z-y);
    o('#358e3e',x,y,a-2,a-2);
    r('#42a840',x-2,y,a,z-y-2);
    r('#b6e04b',x+2,y-2,3,z-y-3);
    for(let i=0;i<(x?3:7);i++){
      const d=i%2?1:-1,b=y+3+i*10;
      l('#fff4ab',x+d*(a-2),b,x+d*(a+3),b-3,2);
      r('#ffc659',x-3,b,2,2);
    }
    o('#a52347',x,y-a,5,4);
    o('#ff4742',x+1,y-a-2,4,3);
    r('#ffec87',x+1,y-a-4,2,3);
  }
}

function drinker(p,t){
  const {rect:r,oval:o,ctx}=p;
  const skin='#eb9058';
  limb(p,[9,-7],[30,-5],skin,7);
  limb(p,[30,-5],[32,-10],'#743543',5);
  limb(p,[-15,-14],[4,-6],'#ffbc3d',14);
  for(let i=0;i<4;i++)r('#f3532c',-18+i*5,-18+i*2,3,7);
  limb(p,[4,-7],[13,-6],'#116299',11);
  o(ink,-23,-20,11,11);
  o(skin,-23,-20,9,9);
  o('#633438',-26,-26,8,6);
  r(ink,-32,-24,18,4);
  r(ink,-23,-23,8,5);
  r('#4fbbdb',-23,-23,5,2);
  r(light,-22,-23,3);
  r('#873431',-20,-16,5,2);
  const sip=Math.max(0,Math.sin(t*3));
  const x=4-15*sip,y=-17-3*sip;
  limb(p,[-16,-12],[-7,-8],skin,6);
  limb(p,[-7,-8],[x,y],skin,5);
  local(p,x,y);
  ctx.rotate(-sip*.6);
  r(ink,3,-8,8,9);
  r(light,4,-7,6,7);
  r('#664134',5,-6,4,5);
  r(ink,-6,-12,13,16);
  r('#ff9f15',-4,-10,9,12);
  r('#ffdf4a',-3,-8,6,8);
  r(light,-3,-9,2,9);
  for(let i=-1;i<=1;i++)o('#fffdea',i*4,-11-(i===0?2:0),3,3);
  r(light,2,-11,2,5);
  o(skin,-5,0,3,2);
  ctx.restore();
}

export function lounger(p,t){
  const {line:l,rect:r,oval:o}=p;
  o('#62323e77',-4,0,41,5);
  for(const d of [-1,1]){
    l(ink,d*26,-3,d*14,-15,4);
    l(light,d*26,-3,d*14,-15,2);
  }
  l(ink,-40,-35,-16,-11,6);
  l('#ff7c42',-39,-34,-15,-10,4);
  local(p,0,-5);
  drinker(p,t);
  p.ctx.restore();
  r(ink,-17,-13,56,8);
  r('#e53739',-16,-12,54,5);
  for(let i=0;i<6;i++)r(light,-15+i*9,-12,5,5);
}

export function hammock(p,t,wide){
  const {line:l,rect:r,oval:o}=p;
  const start=-174,end=wide?164:0,mid=(start+end)/2;
  local(p,end,0);
  prickly(p);
  p.ctx.restore();
  const y=-37+Math.round(Math.sin(t*4)*2);
  o('#72283555',mid,1,57,4);
  for(const x of [start,end]){
    const d=x===start?1:-1;
    for(let j=0;j<3;j++){
      l(ink,x,-62,mid-42*d,y-12+j*5,4);
      l('#ffda85',x,-62,mid-42*d,y-12+j*5,2);
    }
    for(let j=0;j<3;j++)r(light,x-10,-65+j*3,20,2);
  }
  local(p,mid,y);
  drinker(p,t);
  for(let x=-46;x<=46;x++){
    const v=Math.round(-13*(x/46)**2);
    r(ink,x,v-8,1,13);
    r('#bc2640',x,v-7,1,10);
    r('#ff7c29',x,v-5,1,4);
    r(light,x,v-3);
    if(x%6===0)r('#ffca44',x,v+3,2,3);
  }
  p.ctx.restore();
}
