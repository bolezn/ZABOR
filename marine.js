import { glow } from './light.js';
import { splash } from './runners.js';
import { local } from './character.js';
import { ink,light } from './street-art.js';

export function flag(p,x,y,t,scale=1){
  local(p,x,y);
  p.ctx.scale(scale,scale);
  p.rect(ink,-1,-1,2,27);
  p.rect('#f9c040',-1,-2,3,3);
  for(let i=0;i<22;i++){
    const dy=Math.round(Math.sin(i*.27-t*6)*i/14);
    for(let j=0;j<13;j++){
      const c=i<10&&j<7?(i%2&&j%2?light:'#223b85'):j%2?light:'#eb3545';
      p.rect(c,i+1,dy+j);
    }
  }
  p.ctx.restore();
}

export function wake(p,x,y,t,dir){
  for(let i=0;i<42;i++){
    const a=(i/42+t*1.6)%1;
    const dx=x+dir*(a*49+Math.sin(i*42)*5);
    const dy=y+Math.sin(i*19)*a*7;
    p.rect('#19468075',dx,dy+2,9-a*4,2);
    p.rect(i%3?'#8efcec':'#ffffff',dx,dy,7-a*5,2);
    if(i%3===0) p.rect('#d3ffff',dx,dy-40*a*(1-a),2,2);
  }
}

function boat(p,t,flash){
  const {rect:r,poly:q,oval:o}=p;
  wake(p,25,0,t,1);
  flag(p,17,-42,t);
  o('#0b416eaa',0,2,35,5);
  r(ink,14,-28,3,16);
  r('#ccd6db',15,-26,1,9);
  r(ink,12,-29,7,3);
  r(Math.sin(t*7)>0?'#ff3a22':'#ffaf58',13,-31,5,3);
  r(ink,24,-19,8,7);
  r('#617793',25,-18,6,2);
  q(ink,[-36,-16,32,-16,29,1,-23,1]);
  q('#536583',[-32,-14,29,-14,27,-4,-23,-4]);
  r('#ed4539',-24,-5,51,3);
  r('#fff3cb',-30,-14,58,2);
  r('#253a56',-24,-8,51,3);
  r('#f88543',-23,-5,13);
  for(let i=-21;i<26;i+=8){
    r(ink,i,-11,5,4);
    r('#75c8d6',i+1,-10,3);
  }
  q('#abbecb',[-31,-12,-23,-12,-18,-6,-23,-6]);
  r('#fbca63',21,-13,4,3);
  r('#269cae',-30,1,61,2);
  for(let i=0;i<22;i++){
    const f=(t*2+i*.19)%1;
    r(i%2?'#ffffff':'#75f8e9',-25+f*62,Math.sin(i*7)*2,4,2);
    if(i%2) r('#e2fff9',-27+f*14,(-32-i)*f*(1-f),2);
  }
  q(ink,[-22,-15,-13,-25,9,-25,16,-14]);
  q('#819bb0',[-18,-16,-12,-23,7,-23,12,-16]);
  r(ink,-10,-22,13,4);
  r('#ff3540',-9,-21,4,2);
  r('#ffd67b',-9,-21,2);
  r('#254463',4,-22,4,6);
  r('#f6f1cc',-13,-24,17);
  for(let j=0;j<3;j++)r('#db7131',-18+j*4,-18,2,2);
  r(ink,-13,-29,12,5);
  r(ink,-34,-32,29,6);
  r('#8099a9',-31,-31,22,2);
  r(ink,-35,-33,6,8);
  o(ink,-6,-29,7,6);
  o('#526680',-6,-30,5,4);
  r(light,-9,-33,6);
  r('#b7e5ed',-33,-32,4);
  r(ink,-8,-31,5,4);
  r('#ee4735',-7,-30,3,2);
  if(flash) glow(p,-36,-29,26,'#ff9941f5');
  if(flash) q('#ffda43',[-34,-29,-48,-36,-44,-29,-50,-24]);
}

function gator(p,t,swim){
  const {rect:r,oval:o,poly:q}=p;
  const green='#559837',lime='#c3df47';
  o('#082652a6',swim?-3:0,3,swim?42:25,5);
  for(let j=0;j<5;j++){
    const f=(t*.86+j*.2)%1;
    r('#a3ffe0',-29-7*f,j%2+3*f,6+4*f);
    r('#7defdc',19+5*f,3*f,8-3*f);
  }
  if(swim){
    wake(p,26,0,t,1);
    const y=Math.sin(t*8)*4;
    q(ink,[7,-10,34,y-5,41,y-10,32,0,9,1]);
    q(green,[9,-8,35,y-4,30,-1,8,0]);
    o(ink,-18,-7,11,8);
    r(ink,-39,-9,29,11);
    r(green,-38,-8,24,6);
    r(lime,-37,-3,26,3);
    r(ink,-36,-7,3,2);
    for(let x=-32;x<-16;x+=5) q(light,[x,-4,x+3,-4,x+1,-1]);
    o(ink,-21,-13,5,5);
    o('#ffe144',-21,-13,3,3);
    r(ink,-23,-15,2,5);
  }
  o(ink,2,-3,21,8);
  o(green,2,-3,19,6);
  r('#1a543e',-13,-3,32,4);
  r('#eced83',-14,-5,29);
  for(let i=0;i<9;i++)r('#7db639',i*3-11,-2-i%2,2,2);
  for(let i=0;i<6;i++){
    const x=-16+i*6,y=-8+Math.abs(i-2)*1.3;
    q(ink,[x,y+2,x+4,y-7,x+8,y+2]);
    q(lime,[x+2,y+1,x+4,y-4,x+6,y+1]);
    r('#274c3d',x,y+3,4,2);
  }
  r('#39c7bc',-23,1,51,2);
  for(let i=0;i<11;i++)r('#f4ffc8',-24+i*4,Math.sin(i*47+t*5)*1.3,3);
  r('#bfffd688',-18,5,19);
  r('#cefff6',-18,0,19);
  r(light,6,1,20);
}

function leap(p,t,until){
  const {ctx,rect:r,oval:o,poly:q}=p;
  const phase=(.75-until)/1.13;
  if(phase<0){
    for(let i=0;i<10;i++){
      const f=(t*1.6+i*.37)%1;
      const x=Math.sin(i*17)*14;
      o('#ccfff5',x,-f*11,2,2);
      o('#29a9b5',x,-f*11,1,1);
    }
    r('#e9ffdf',-18,0,36,2);
    return;
  }
  splash(p,0,0,.75-until);
  splash(p,0,0,-.38-until);
  if(phase>1) return;
  const lift=4*phase*(1-phase);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-36,-75,72,76);
  ctx.clip();
  ctx.translate(0,Math.round(52-58*lift));
  const green='#579a3e',lime='#b5dc53';
  q(ink,[-12,-23,10,-22,14,-5,9,10,19,17,5,17,-10,3]);
  o(green,0,-11,11,16);
  o(lime,-4,-10,6,13);
  for(let i=0;i<4;i++){
    q(ink,[9,-24+i*6,16,-20+i*6,10,-17+i*6]);
    r('#588942',-9,-16+i*4,10);
  }
  for(const d of [-1,1]){
    p.line(ink,d*7,-15,d*18,-9,5);
    p.line(green,d*7+1,-14,d*18+1,-8,3);
  }
  q(ink,[-26,-47,-18,-49,10,-29,7,-19,-25,-14,-28,-22,-9,-26]);
  q('#ae293b',[-19,-39,3,-24,-23,-20,-6,-26]);
  q(green,[-23,-46,-18,-47,9,-28,3,-26]);
  q(lime,[-25,-20,5,-24,6,-20,-23,-16]);
  for(let i=0;i<4;i++){
    const x=-21+i*5,y=-41+i*4;
    q(light,[x,y,x+4,y+3,x,y+5]);
    q(light,[x,-21,x+2,-25,x+4,-21]);
  }
  o(ink,4,-33,7,7);
  o('#ffca31',4,-33,5,5);
  r(ink,1,-37,3,8);
  r(light,1,-37,2,2);
  ctx.restore();
  r('#edfff0',-15,0,30,2);
}

export function hazard(p,h,x,y,t){
  if(h.type==='shot' && (t<h.fire||h.hit)) return;
  local(p,x,y+Math.sin(t*5+h.lane)*1.5);
  if(h.type==='shot'){
    glow(p,0,-21,18,'#ff89299e');
    p.rect('#fa6334',-4,-23,15,4);
    p.oval(ink,0,-21,6,5);
    p.oval('#ff7022',0,-21,5,4);
    p.oval('#fff67f',-1,-22,3,2);
  } else if(h.type==='leap') leap(p,t,h.at-t);
  else if(h.type==='back'||h.type==='swim') gator(p,t,h.type==='swim');
  else {
    const age=t-h.at+2.55;
    if(h.type==='gun' && age<0 && age>-.75){
      const size=3+Math.round(2*Math.sin(age*24));
      p.oval('#ff5743',-35,-29,size,size);
      p.oval('#fff38a',-35,-29,2,2);
    }
    boat(p,t,h.type==='gun'&&age>=0&&age<.75&&age%.32<.1);
  }
  p.ctx.restore();
}
