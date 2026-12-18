import { local,limb } from './character.js';
import { ink,light } from './street-art.js';

export function boss1(p,x,y,t,pose={}){
  local(p,x,y);
  const {rect:r,oval:o,line:l,ctx}=p;
  const fur='#be592e',dark='#743538',tan='#ffb753';
  const step=Math.sin(t*10),kneel=pose.kneel||0;
  const cry=pose.cry||0;
  const sob=cry?Math.sin(cry*14)*2+Math.sin(cry*7):0;
  o('#69314b55',0,1,24,4);
  for(const d of [-1,1]){
    const foot=d*(8+step*6)+kneel*8,lift=(1-kneel)*Math.max(0,d*Math.cos(t*10)*5);
    const knee=[d*7-7*kneel,-14+9*kneel];
    if(kneel){
      limb(p,[6*d,-25+16*kneel],knee,dark,10);
      limb(p,knee,[foot,-5],dark,9);
    } else limb(p,[6*d,-25],[foot,-5-lift],dark,10);
    l('#b05731',6*d,-21,foot,-6-lift,4);
    o(ink,foot-2,-4-lift,8,4);
    r('#50334a',foot-8,-5-lift,11,2);
  }
  if(kneel){
    ctx.translate(-4*kneel,Math.round(10*kneel+sob));
    ctx.scale(1,1-.16*kneel);
  } else ctx.translate(0,-Math.round(Math.abs(step)*3));
  o(ink,0,-36,17,22);
  o(fur,0,-36,15,20);
  o('#8f3f2a',3,-34,11,15);
  o(light,-5,-34,9,16);
  for(let i=0;i<3;i++)r(tan,6+i*2,-41+i*5,3,2);
  l(dark,-5,-47,-5,-19);
  ctx.save();
  if(cry){
    ctx.translate(-3,-48+sob);
    ctx.rotate(-.16);
    ctx.translate(0,48);
  }
  for(const d of [-1,1]){
    o(ink,21*d,-71,9,6);
    o(tan,21*d,-71,7,4);
    for(const [color,w] of [[ink,7],['#be642e',5],['#ffe391',3]]){
      const a=Math.floor(w/2);
      for(const [x,y,u,v] of [[10,-72,17,-92],[14,-82,26,-88],[26,-88,28,-96],[16,-87,11,-94]]){
        l(color,x*d-a,y-a,u*d-a,v-a,w);
      }
    }
  }
  o(ink,0,-63,21,19);
  o('#80312b',0,-64,19,16);
  o(fur,-2,-66,17,14);
  o('#e28c42',-2,-72,14,7);
  for(const d of [-1,1])o(ink,d*8-4,-74,2,2);
  o(ink,-5,-60,15,14);
  o('#ae542e',-5,-60,14,13);
  o('#ffae70',-6,-59,13,11);
  r('#ffce87',-17,-62,21,7);
  for(let i=0;i<5;i++)l('#763421',-14+i*4,-70,-12+i*4,-68+i%3,2);
  r(ink,-21,-65,38,3);
  for(const d of [-1,1]){
    const a=-6+d*8;
    o(ink,a,-63,7,6);
    r('#090912',a-6,-67,13,7);
    r('#171322',a-4,-60,9,2);
    l('#484459',a-5,-66,a-3,-63,2);
    r('#fff',a-4,-66,2,2);
    if(cry)r('#90efff',a-2,-57,3,9);
  }
  l(ink,-13,-51,-9,-53,2);l(ink,-9,-53,-3,-51,2);
  o(ink,-9,-57,6,5);o('#bd1032',-9,-57,5,4);o('#ff292c',-10,-58,4,3);
  r(light,-12,-60,3,2);
  ctx.restore();
  r(ink,-14,-30,12,10);
  r('#974332',-13,-28,10,7);
  r(light,-12,-32,8,3);
  for(const d of [-1,1]){
    const wipe=cry?Math.max(0,Math.sin(cry*4*d)):0;
    const [hx,hy]=cry?[d*(19-7*wipe)-4,-37-19*wipe]:pose.hands?.[d===1?1:0] || [d*24-4,-42+d*step*3];
    const elbow=pose.hands?[(hx+d*17)/2,(hy-42)/2+4]:[d*22,-29];
    limb(p,[d*12,-42],elbow,fur,13);
    limb(p,elbow,[hx,hy],fur,11);
    l('#ef8a36',d*13,-43,elbow[0],elbow[1]-1,2);
    o(ink,elbow[0],elbow[1],7,7);
    o(fur,elbow[0],elbow[1]-1,6,6);
    o('#f48d4a',elbow[0]-2,elbow[1]-2,3,3);
    o(ink,hx,hy,8,8);
    o('#563247',hx-1,hy-1,5,4);
    r('#905045',hx-4,hy-4,6,2);
    for(const k of [-3,0,3]) r('#fcae46',hx+k,hy-2,2,3);
  }
  if(kneel){
    for(const d of [-1,1]){
      const x=d*10-6;
      const y=-14+3*kneel-sob;
      o(ink,x,y,9,7);
      o(dark,x,y,7,5);
      o(fur,x-1,y-2,6,3);
      r(tan,x-4,y-4,5,2);
    }
  }
  if(cry){
    for(const d of [-1,1]){
      for(let i=0;i<4;i++){
        const f=(cry*1.65+i*.25)%1;
        if(f>cry*1.65) continue;
        const x=-6+d*(11+f*(14+i*4)),y=-56+f*f*40-6*f;
        o('#158be9',x,y,3,4);
        o('#83faff',x,y-1,2,3);
        r(light,x-1,y-2,2,2);
      }
    }
  }
  ctx.restore();
}
