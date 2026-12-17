import { ink,light,letters,bus,DOOR,shelter } from './street-art.js';
import { local,skin,limb } from './character.js';
import { runner,defeat } from './hero.js';
import { puddle,splash } from './runners.js';
import { clamp } from './race.js';
import { palm } from './island.js';

function granny(p,x,color,kick){
  local(p,x,-10);
  const {oval:o,rect:r,poly:q}=p;
  for(const d of [-1,1]){
    const foot=d===1?6+kick*18:-4,y=d===1?-2-kick*15:-2;
    limb(p,[0,-14],[foot,y],skin);
    r(ink,foot-2,y-2,9,5);
  }
  q(ink,[-6,-31,5,-31,11,-8,-10,-8]);
  q(color,[-5,-29,4,-29,9,-10,-8,-10]);
  for(let i=0;i<5;i++) r(light,i%2?3:-4,-25+i*3,2,2);
  o(ink,-6,-45,6,6);
  o('#e5deca',-6,-45,5,5);
  o(ink,0,-37,10,10);
  o('#cfc6cd',0,-38,9,8);
  o(skin,3,-36,7,7);
  r(ink,4,-33,4,2);
  for(const a of [0,7]){
    o(ink,a,-38,3,3);
    o(light,a,-38,2,2);
    r(ink,a+1,-39,1,2);
  }
  limb(p,[-4,-26],[11,-23-8*kick],color,4);
  o(skin,12,-23-8*kick,2,2);
  p.ctx.restore();
}

export function departure(p,t){
  const {rect:r,poly:q,line:l}=p;
  for(let y=8;y<154;y++){
    const edge=Math.min(319,107+y*1.52)+Math.round(Math.sin(y*.19)*3);
    const left=-2000+Math.max(0,y-76)*28;
    const c=['#833f43','#ad5039','#ce673c','#df8046','#b55a39','#954038'];
    r(c[Math.floor((y+6)/16)%6],left,y,edge-left);
    r('#602e4055',edge-14,y,14);
  }
  for(let j=0;j<20;j++){
    const y=13+j*7;
    const edge=Math.min(310,96+y*1.5);
    for(let i=0;i<15;i++){
      const x=edge-i*47-((j*37+i*13)%31);
      if(x<-2000+Math.max(0,y-73)*28) continue;
      const len=8+(i*37+j*19)%32;
      r('#6f2c3859',x-len,y,len,2+(j+i)%4);
      r('#ffb45477',x-len,y-1,len*.6);
      if((j+i)%4===0) r('#6f2c3859',x-len,y,3,7);
    }
  }
  for(let i=0;i<36;i++){
    const x=-510+23*i,y=149+Math.sin(i*12)*4;
    p.oval('#6a3941',x,y,19,9);
    p.oval('#c56640',x,y-4,14,6);
    r('#9ce6da',x-11,y+9,27,2);
  }
  r('#4c485b',-2000,-13,2110,22);
  r('#ffcb75',-2000,8,2110,3);
  for(let i=-50;i<3;i++) r(light,i*38,-5,20,2);
  for(let i=0;i<16;i++){
    r('#783c3e',105+11*i,7*i,15,12);
    r('#ffc571',105+11*i,7*i,15,5);
    r('#fff1aa',105+11*i,7*i,14);
  }
  for(let i=0;i<=4;i++) r(ink,109+i*44,-29+i*28,3,29);
  l(ink,109,-29,285,83,3);
  l('#ffbd69',109,-29,285,83);
  p.oval('#ffca6c',293,130,67,26);
  p.oval('#ffdf89',312,117,49,10);
  palm(p,270,112,.7,t);
  shelter(p,16,-10);
  const drive=-520*(1-clamp(t/1.65))**2;
  bus(p,drive-DOOR,-1,t>1.7,t*8,t<=1.7);
  puddle(p,72,3,t,29);
  if(t>1.7){
    const kick=Math.sin(Math.PI*clamp((t-2.05)/.55));
    granny(p,-15,'#8553a2',kick);
    granny(p,1,'#cf3764',kick);
  }
  if(t>1.85&&t<3.96){
    q(ink,[-7,-87,9,-87,-1,-64]);
    r(ink,-100,-111,198,28);
    r(light,-98,-109,194,24);
    q(light,[-4,-86,5,-86,0,-71]);
    letters(p,'УЧИСЬ УВАЖЕНИЮ!',-90,-104,ink,2);
  }
  if(t>1.7&&t<2.95){
    const f=clamp((t-2.25)/.7);
    runner(p,11+61*f,-8+11*f-27*Math.sin(f*Math.PI),t,'jump');
  } else if(t>=2.95&&t<4.2){
    defeat(p,72,3,2.2+.65*Math.sin((t-2.95)*2.5)-1.5*clamp((t-3.85)/.35));
    splash(p,72,3,t-2.95);
  } else if(t>=4.2&&t<6.9){
    const x=72+234*clamp((t-4.2)/2.7);
    runner(p,x,3+109*clamp((x-106)/175),t);
  }
}
