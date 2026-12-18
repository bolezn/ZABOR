import { local,limb } from './character.js';
import { glow,glint } from './light.js';
import { ink } from './street-art.js';
import { clamp } from './race.js';

function worker(p,t,walk,weld){
  const {rect:r,oval:o,ctx}=p;
  const stride=walk?Math.sin(t*18)*6:0;
  o('#3f223880',0,1,20,4);
  for(const d of [-1,1]){
    const x=d*(6+stride);
    limb(p,[4*d,-22],[x,-6],'#325476',8);
    r(ink,x-6,-6,12,7);
    r('#915035',x-5,-5,9,3);
  }
  local(p,0,Math.abs(stride)*.35);
  r(ink,-12,-44,24,26);
  r('#ea5b22',-10,-42,20,21);
  for(const x of [-7,4])r('#ffee83',x,-42,3,18);
  r('#ffee83',-10,-29,20,3);
  r(ink,-11,-22,22,4);
  r(ink,-11,-62,24,21);
  r('#495069',-9,-60,20,17);
  r('#19243e',-1,-57,15,10);
  r('#53deea',1,-55,11,5);
  r('#ddffff',2,-55,4,3);
  r(ink,-12,-67,22,9);
  r('#ffa01d',-10,-65,18,6);
  r('#ffe059',-14,-61,30,4);
  r('#fff2a1',-5,-66,4,7);
  const y=-32+Math.max(-15,weld);
  limb(p,[-6,-38],[7,y+6],'#426581',7);
  limb(p,[7,y+6],[15,y],'#315073',6);
  r(ink,12,y-5,10,9);
  r('#ffb537',13,y-4,7,6);
  p.line(ink,21,y,28,-37+weld,3);
  ctx.restore();
}

export function repair(p,t,w){
  if(t<0)return;
  const {rect:r,ctx}=p;
  const f=clamp(t/1.35),progress=clamp((t-1.42)/2.1);
  const active=progress>0&&progress<1;
  local(p,50,-42);
  for(const d of [-1,1]){
    local(p,d*(1-f)**2*(w/2+130),0);
    ctx.scale(d,1);
    r(ink,0,-103,57,101);
    r('#59617b',2,-100,52,95);
    r('#8498a9',2,-100,52,3);
    for(let i=0;i<4;i++){
      r('#41415c',6+i*12,-96,5,90);
      r('#7886a0',6+i*12,-96,2,90);
    }
    for(const y of [-86,-22]){
      r(ink,0,y,56,8);
      r('#8995aa',1,y+1,54,4);
      for(let x=6;x<54;x+=14)r('#e1e2ce',x,y+1,2,2);
    }
    const y=-85+63*progress;
    r('#ff984b',54,-85,3,63*progress);
    local(p,83,0);
    ctx.scale(-1,1);
    worker(p,t,f<1,active?y+37:0);
    ctx.restore();
    if(active){
      glow(p,55,y,35+5*Math.sin(t*43),'#71efffff');
      glint(p,55,y,6,'#ebffff');
      for(let i=0;i<15;i++){
        const a=(i*.217+t*2.7)%1;
        const x=55+Math.sin(i*37)*26*a;
        const v=y-23*a*(i%4)+87*a*a;
        p.line(i%3?'#ffc135':'#fffddf',x,v,x+Math.sin(i*37)*2,v+4,2);
      }
    }
    ctx.restore();
  }
  ctx.restore();
}
