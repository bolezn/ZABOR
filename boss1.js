import { local,limb } from './character.js';
import { ink,light } from './street-art.js';

export function boss1(p,x,y,t,pose={}){
  local(p,x,y);
  const {rect:r,oval:o,line:l,ctx}=p;
  const fur='#be592e',dark='#743538',tan='#ffb753';
  const step=Math.sin(t*10),kneel=pose.kneel||0;
  o('#69314b55',0,1,24,4);
  for(const d of [-1,1]){
    const foot=d*(8+step*6),lift=Math.max(0,d*Math.cos(t*10)*5);
    const knee=[d*7-7*kneel,-14+9*kneel];
    if(kneel){
      limb(p,[6*d,-25+16*kneel],knee,dark,10);
      limb(p,knee,[foot+10*kneel,-5],dark,9);
    } else limb(p,[6*d,-25],[foot,-5-lift],dark,10);
    o(ink,foot-2,-4-lift,8,4);
    r('#50334a',foot-8,-5-lift,11,2);
  }
  ctx.translate(0,Math.round(16*kneel)-Math.round(Math.abs(step)*3));
  p.poly(ink,[-14,-47,16,-47,26,-8,8,-14,-8,-11,-20,-13]);
  p.poly('#941233',[-12,-46,15,-44,24,-11,11,-16,-16,-14]);
  l('#ff6730',15,-42,22,-14,2);
  o(ink,0,-36,17,22);
  o(fur,0,-36,15,20);
  o('#8f3f2a',3,-34,11,15);
  o(light,-5,-34,9,16);
  for(let i=0;i<3;i++)r(tan,6+i*2,-41+i*5,3,2);
  l(dark,-5,-47,-5,-19);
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
  o('#e68a40',-3,-71,14,8);
  for(const d of [-1,1]){
    r('#ffe9ad',d*6-2,-76,4,3);
    r(tan,d*12-1,-73,3,2);
    r('#ffe49e',d*23-4,-75,7,2);
  }
  for(const d of [-1,1]){
    o(ink,d*9-3,-65,4,5);
    r('#ff4031',d*9-6,-67,6,4);
    r('#fffbb3',d*9-5,-66,3,2);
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
  r(ink,-14,-30,12,10);
  r('#974332',-13,-28,10,7);
  r(light,-12,-32,8,3);
  for(const d of [-1,1]){
    const [hx,hy]=pose.hands?.[d===1?1:0] || [d*(16-step*6),-24];
    limb(p,[d*13,-46],[hx,hy],fur,9);
    l('#ef8a36',d*13,-46,hx,hy,2);
    o(ink,hx,hy,8,8);
    o('#563247',hx-1,hy-1,5,4);
    r('#905045',hx-4,hy-4,6,2);
    for(const k of [-3,0,3]) r('#fcae46',hx+k,hy-2,2,3);
  }
  ctx.restore();
}
