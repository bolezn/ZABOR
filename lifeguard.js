import { local } from './character.js';
import { ink,light } from './street-art.js';

export function lifeguard(p,w,t){
  const back=t>=27;
  const f=(t-(back?27:14.8))/5.4;
  if(f<0||f>1) return;
  const {ctx,rect:r,line:l,oval:o,poly:q}=p;
  const x=(back?1-f:f)*(w+144)-72;
  local(p,x,-97+Math.sin(t*4)*1.5);
  ctx.scale(back?-1:1,1);
  o('#126388a0',-4,2,23,2);
  for(let i=0;i<32;i++){
    const u=(i/32+t*1.9)%1;
    const dx=-14-u*56;
    const y=i%3?u*(i%9-3):-4*u*(1-u)*(6+i%10);
    r(i%2?'#a1fff7':'#ffffff',dx,y,2+(i%4),u<.55?2:1);
  }
  ctx.translate(0,Math.round(Math.sin(t*9)));
  q(ink,[-21,-7,4,-8,10,-14,16,-14,23,-7,15,0,-15,0]);
  q('#ed3633',[-19,-6,9,-7,13,-13,20,-7,14,-2,-15,-2]);
  q('#ffd139',[-19,-6,10,-7,13,-13,17,-9,12,-5,-17,-3]);
  l(light,-12,-2,14,-4);
  r(ink,-16,-10,17,4);
  r('#565171',-14,-9,11,2);
  l(ink,11,-11,6,-17,2);
  r(ink,3,-17,6,2);
  const wag=Math.sin(t*13)*2;
  l(ink,-10,-11,-18,-15+wag,4);
  l('#ffba50',-10,-10,-17,-14+wag,2);
  o(ink,-6,-15,7,7);
  o('#ff8123',-6,-15,6,6);
  r('#de2835',-11,-18,9,7);
  r(light,-8,-17,2,5);
  r(light,-10,-15,6,2);
  l(ink,-2,-17,5,-17,4);
  l('#ffcb6f',-2,-16,5,-16,2);
  o(ink,-2,-24,7,6);
  o('#f7aa39',-2,-24,6,5);
  o(ink,4,-22,5,3);
  o('#ffebad',4,-22,4,2);
  r(ink,7,-24,4,3);
  r('#f64e5b',5,-20,2,3);
  l(ink,-8,-26,5,-26,2);
  r(ink,0,-26,5,4);
  r('#6aeefa',1,-25,2);
  o(ink,-9,-24+wag,4,4);
  o('#9a4928',-9,-24+wag,3,3);
  r(ink,-8,-30,12,3);
  r('#ef353d',-6,-31,9,3);
  r('#ffcb36',-4,-28,12);
  for(let i=0;i<12;i++){
    const u=(i/12+t*3)%1;
    r('#e7fffb',15-u*32,-5*Math.sin(Math.PI*u)+i%3,3,1);
  }
  ctx.restore();
}
