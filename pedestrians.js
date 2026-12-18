import { ink,light } from './street-art.js';
import { local,limb } from './character.js';

const looks=[
  ['#ffd467','#ab3431','#773c33','#ffb478'],
  ['#3bc5ba','#583c77','#432037','#bf693f'],
  ['#ec5881','#116083','#eda137','#ffcc92'],
  ['#518dd6','#ff8449','#252335','#d08154']
];

export function walker(p,i,t){
  const [shirt,bag,hair,skin]=looks[i];
  const {rect:r,oval:o,line:l}=p;
  p.ctx.scale(i%2?-1:1,1);
  for(const d of [-1,1]){
    limb(p,[4*d,-22],[d*6,-4],skin,5);
    r(ink,6*d-4,-6,12,6);
    r(light,6*d-3,-4,10,3);
  }
  r(ink,-10,-28,20,13);
  r('#353f63',-9,-26,18,9);
  r(ink,-10,-46,21,24);
  r(shirt,-8,-44,17,20);
  for(let j=0;j<3;j++)r(light,-6,-42+j*6,i===2?13:3,2);
  o(ink,0,-54,11,12);
  o(skin,1,-53,9,10);
  o(hair,-1,-60,10,7);
  r(hair,-9,-57,7,10);
  if(i===1)o(hair,-8,-66,6,6);
  if(i===2)r(hair,-11,-55,7,18);
  if(i===0||i===3){
    r(ink,-11,-64,21,7);
    r(bag,-10,-64,19,6);
    r(ink,-10,-59,26,3);
  }
  r(ink,5,-53,3,4);
  r(ink,6,-47,3);
  r(ink,-16,-43,14,21);
  r(bag,-14,-41,10,17);
  r(light,-13,-39,8,2);
  r(ink,-15,-33,10,2);
  l(ink,-10,-42,0,-31,3);
  limb(p,[0,-39],[6,-30],skin,5);
  limb(p,[6,-30],[15,-37],skin,5);
  r(ink,12,-46,8,13);
  r('#54caff',13,-44,5,8);
  r(light,13,-44+Math.round(4+3*Math.sin(t*4)),5,2);
  o(skin,14,-35,3,2);
}

export function child(p,d,t,u){
  const {rect:r,oval:o,ctx}=p;
  ctx.scale(d,1);
  const skin=d===1?'#e98e50':'#ffb26a';
  for(const k of [-1,1]){
    limb(p,[k*4,-12],[k*8,-3],skin,4);
    r(ink,k*8-3,-4,9,5);
    r(light,k*8-2,-3,7,2);
  }
  r(ink,-9,-26,18,16);
  r(d===1?'#2fc8a8':'#e52e41',-7,-25,14,11);
  r(light,-6,-21,12,3);
  o(ink,0,-32,9,9);
  o(skin,1,-31,7,7);
  o('#602c29',-3,-37,7,5);
  r(ink,4,-33,2,3);
  r(ink,4,-28,3);
  r(ink,-9,-40,18,5);
  r('#ffbf36',-8,-41,16,5);
  r(ink,-7,-37,19,2);
  const reach=d*u;
  limb(p,[0,-22],[11,-24-7*reach],skin,4);
  limb(p,[-6,-22],[-11,-14+2*Math.sin(t*6)],skin,3);
}

export function ball(p,x,y,t){
  local(p,x,y);
  p.ctx.rotate(t*6);
  p.oval(ink,0,0,10,10);
  p.oval(light,0,0,8,8);
  p.oval(ink,0,0,3,3);
  for(let i=0;i<5;i++){
    p.ctx.rotate(2*Math.PI/5);
    p.line(ink,0,0,0,8);
    p.rect(ink,-2,6,5,3);
  }
  p.ctx.restore();
}

export function swamp({oval:o,rect:r,poly:q},t){
  o('#854035',0,-3,41,11);
  o('#167997',0,-4,39,10);
  o('#29cada',-2,-5,35,7);
  for(let i=0;i<6;i++)r('#dbffdb',-28+i*10,-5+6*Math.sin(t*4+i),9);
  o(ink,0,-11,19,13);
  o('#399440',0,-11,17,11);
  for(const d of [-1,1]){
    o(ink,d*10,-21,7,7);
    o('#ffda34',d*10,-21,5,5);
    r(ink,d*10-1,-24,3,7);
  }
  o(ink,0,-10,21,9);
  o('#97c631',0,-13,19,6);
  for(let i=-2;i<=2;i++)q(light,[i*6-2,-9,i*6+2,-9,i*6,-4]);
  for(const d of [-1,1])r(ink,d*6-2,-15,4,3);
}
