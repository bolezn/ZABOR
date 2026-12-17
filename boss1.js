import { local,limb } from './character.js';
import { ink,light } from './street-art.js';

export function boss1(p,x,y,t){
  local(p,x,y);
  const {rect:r,oval:o,line:l,ctx}=p;
  const fur='#be592e',dark='#743538',tan='#ffb753';
  const step=Math.sin(t*10);
  o('#69314b55',0,1,24,4);
  for(const d of [-1,1]){
    const foot=d*(8+step*6),lift=Math.max(0,d*Math.cos(t*10)*5);
    limb(p,[6*d,-25],[foot,-5-lift],dark,10);
    o(ink,foot-2,-4-lift,8,4);
    r('#50334a',foot-8,-5-lift,11,2);
  }
  ctx.translate(0,-Math.round(Math.abs(step)*3));
  o(ink,0,-36,17,22);
  o(fur,0,-36,15,20);
  o(light,-5,-34,9,16);
  l(dark,-5,-47,-5,-19);
  for(const d of [-1,1]){
    const hand=d*(16-step*6);
    limb(p,[d*13,-46],[hand,-26],fur,9);
    o(ink,hand,-24,6,6);
    o('#563247',hand-1,-25,4,3);
    o(ink,21*d,-71,9,6);
    o(tan,21*d,-71,7,4);
    for(const [color,w] of [[ink,6],[tan,3]]){
      const a=Math.floor(w/2);
      for(const [x,y,u,v] of [[10,-72,17,-92],[14,-82,26,-88],[26,-88,28,-96],[16,-87,11,-94]]){
        l(color,x*d-a,y-a,u*d-a,v-a,w);
      }
    }
  }
  o(ink,0,-63,21,19);
  o(fur,0,-64,19,16);
  for(const d of [-1,1]){
    o(ink,d*9-3,-65,4,5);
    r('#fff15f',d*9-5,-66,3,3);
    l(dark,d*5-3,-69,d*14-3,-74,3);
    r(tan,d*14,-61,3,2);
  }
  o(light,-5,-55,13,7);
  o(ink,-8,-60,7,5);
  o('#ee3639',-8,-61,5,3);
  r(light,-11,-63,4,2);
  l(ink,-12,-54,0,-54,2);
  r(ink,-16,-50,32,7);
  r('#d7273a',-15,-49,30,4);
  o(ink,-5,-44,5,5);
  o('#ffb324',-5,-44,4,4);
  r(light,-7,-46,3,2);
  ctx.restore();
}
