import {bus,DOOR} from './bus.js';
import { pixelCanvas,randomSource } from './pixel.js';
import { wash } from './light.js';
import { ink,light,letters,shelter } from './street-art.js';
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
  q('#59203f9c',[-5,-29,-1,-29,3,-10,-8,-10]);
  r('#fd857a',-7,-12,15,2);
  for(let i=0;i<5;i++) r(light,i%2?3:-4,-25+i*3,2,2);
  for(let i=0;i<3;i++)r('#801a46',i*4-5,-14,2,2);
  o(ink,-6,-45,6,6);
  o('#e5deca',-6,-45,5,5);
  o(ink,0,-37,10,10);
  o('#cfc6cd',0,-38,9,8);
  o(skin,3,-36,7,7);
  r('#8f637a',-9,-42,3,7);
  r(light,-9,-48,5,2);
  r('#fff4d9',-6,-45,10,2);
  r('#ec7761',0,-34,3,2);
  r('#ffcd8b',9,-36,3,3);
  r('#f64a3b',-5,-31,2,3);
  r(ink,4,-33,4,2);
  for(const a of [0,7]){
    o(ink,a,-38,3,3);
    o(light,a,-38,2,2);
    r(ink,a+1,-39,1,2);
  }
  limb(p,[-4,-26],[11,-23-8*kick],color,4);
  o(skin,12,-23-8*kick,2,2);
  r(light,10,-25-8*kick,2,4);
  r('#ffe7c0',12,-25-8*kick,2);
  p.ctx.restore();
}

function beach(p,t){
  const {rect:r,line:l,poly:q,oval:o}=p;
  const tide=Math.sin(t*2.7)*3;
  for(let y=87;y<178;y++){
    const u=(y-87)/91;
    const edge=294+57*Math.sin(u*3.1)-156*u**4+Math.sin(y*.19)*4;
    const left=247-210*u*u+100*clamp((y-158)/20)**3;
    const foam=edge+tide+Math.sin(y*.32+t*3)*2;
    r('#31d3cc88',left,y,foam-left+20);
    r('#87f1de',left,y,foam-left+10);
    r('#faffd9',left,y,foam-left+5);
    r('#d6975b',left,y,foam-left+2);
    r('#f7bb68',left,y,edge-left-6);
    r('#ffdf8a',left,y,edge-left-13);
    if(y%5===0) r('#d4fff4',foam+14,y,4+y%7);
  }
  for(let i=0;i<120;i++){
    const y=108+i*17%65;
    const x=269+i*37%66-(y-109)**2*.022;
    r(i%3?'#eba953':light,x,y,1+i%4);
    if(i%5===0) r('#fff5b5',x,y-1,2);
  }
  for(let i=0;i<9;i++){
    const x=278+i*6,y=115+3*Math.sin(i*3);
    r('#cf8850',x,y,4,2);
    r('#fff4ab',x,y+2,4);
  }
  for(const [x,y,a] of [[307,140,1],[259,159,.8],[326,120,.55]]){
    local(p,x,y);
    p.ctx.scale(a,a);
    for(let i=0;i<5;i++){
      const angle=i*1.257-.5;
      l('#e46839',0,0,Math.cos(angle)*6,Math.sin(angle)*5,2);
    }
    r('#ff9d4c',-1,-1,4,3);
    r(light,0,-1,2);
    p.ctx.restore();
  }
  for(const [x,y,a] of [[300,96,12],[318,100,8],[225,147,24],[248,152,16],[266,157,8],[187,159,18],[161,167,10],[343,147,7]]){
    o('#9a594666',x-3,y+1,a+4,3);
    q('#582f41',[x-a,y,x-a+2,y-a*.6,x,y-a,x+a-2,y-a*.7,x+a,y]);
    q('#aa5143',[x-a+2,y-2,x-a+3,y-a*.6,x,y-a+1,x+2,y-2]);
    q('#e58a54',[x-a+2,y-a*.55,x,y-a,x+a-2,y-a*.7,x+1,y-a*.5]);
    r('#ffc779',x-3,y-a+1,6);
  }
  for(const [x,y] of [[254,145],[238,141],[276,103],[293,99],[212,157]]){
    for(let i=-3;i<=3;i++){
      const tip=y-5-(i+3)*17%11;
      l('#226055',x,y,x+i*4,tip,3);
      l(i%2?'#9abc48':'#469b4b',x,y-1,x+i*4,tip,2);
    }
    o('#ff6043',x+3,y-7,2,2);
    r(light,x+3,y-7);
  }
  palm(p,298,102,.83,t);
  palm(p,220,145,.66,t);
}

let cliff;
function escarpment(){
  const p=pixelCanvas(1040,168);
  const {rect:r,poly:q,line:l,oval:o,ctx}=p;
  const rand=randomSource(678);
  ctx.translate(710,0);
  for(let y=8;y<154;y++){
    const edge=Math.min(319,107+y*1.52)+Math.round(Math.sin(y*.19)*3);
    const left=-710;
    const c=['#833f43','#ad5039','#ce673c','#df8046','#b55a39','#954038'];
    r(c[Math.floor((y+6)/16)%6],left,y,edge-left);
    r('#602e4055',edge-14,y,14);
  }
  for(let j=0;j<20;j++){
    const y=13+j*7;
    const edge=Math.min(310,96+y*1.5);
    for(let i=0;i<15;i++){
      const x=edge-i*47-((j*37+i*13)%31);
      const len=8+(i*37+j*19)%32;
      r('#6f2c3859',x-len,y,len,2+(j+i)%4);
      r('#ffb45477',x-len,y-1,len*.6);
      if((j+i)%4===0) r('#6f2c3859',x-len,y,3,7);
    }
  }
  for(let j=0;j<7;j++){
    const y=15+j*21;
    for(let x=-670+rand(40);x<85+y*1.5;x+=22+rand(63)){
      const a=rand(11)+6,b=rand(10)+4,h=rand(15)+8;
      q('#491f3959',[x-a,y,x,y-3,x+b,y,x+2,y+h,x-a,y+h-5]);
      q('#ffbf6450',[x-a,y,x,y-3,x+b,y,x+1,y+3,x-a,y+2]);
      q('#54223a66',[x-2,y+2,x+b,y,x+1,y+h,x-3,y+h-2]);
      r('#ffc87c70',x-a,y,a,2);
      for(let i=0;i<4;i++)r('#642c416e',x+rand(21)-15,y+rand(15),rand(7)+2);
    }
  }
  for(let i=0;i<42;i++){
    const x=99-i*24+rand(10);
    const y=18+rand(12);
    l('#612a384f',x,9,x-8,y+18,5);
    l('#6d3045',x,10,x-5,y,2);
    l('#d97841',x-1,10,x-6,y);
    l('#652739',x-5,y,x+2,y+6);
    l('#662f3966',x+2,y+6,x-5,y+rand(25)+6,2);
  }
  ctx.globalCompositeOperation='source-atop';
  wash(p,-710,9,1040,145,['#451932bd','#ac56300a','#8e334321','#361e4b96']);
  ctx.globalCompositeOperation='source-over';
  for(let j=0;j<17;j++){
    const x=89-j*66+rand(18);
    for(let i=0;i<13;i++){
      const a=x+rand(36)-18;
      const n=rand(11)+2;
      for(let k=0;k<n;k++){
        const u=a+Math.sin(k*1.3)*2,v=11+k*3;
        o('#3525407f',u-4,v+4,4,4);
        o('#13484a',u,v,4,3);
        o(k<4?'#64a638':'#27814a',u,v-1,3,2);
        r(k<4?'#d2da50':'#76b63c',u,v-3,3);
        if(rand(17)===0)r('#ff8038',u,v,3,3);
      }
    }
  }
  for(let i=0;i<32;i++){
    const x=-510+23*i,y=149+Math.sin(i*12)*4;
    p.oval('#6a3941',x,y,19,9);
    p.oval('#c56640',x,y-4,14,6);
    r('#9ce6da',x-11,y+9,27,2);
  }
  return p.canvas;
}

export function departure(p,t){
  const {rect:r,poly:q,line:l}=p;
  if(!cliff) cliff=escarpment();
  r('#8e4243',-2000,9,1290,145);
  p.ctx.drawImage(cliff,-710,0);
  beach(p,t);
  q('#914139',[226,78,284,111,270,115,225,96]);
  r('#ffe88c',263,111,23,3);
  r('#4c485b',-2000,-13,2110,22);
  wash(p,-2000,-13,2110,21,['#383650','#6c6372','#54495c']);
  r('#ffcb75',-2000,8,2110,3);
  r('#fce9a8',-2000,7,2110);
  for(let i=0;i<45;i++){
    r('#e69a5d',100-i*15,9,1,2);
    r('#b796803b',100-i*15,-8+i*7%13,6);
  }
  for(let i=-50;i<3;i++) r(light,i*38,-5,20,2);
  for(let i=0;i<16;i++){
    r('#783c3e',105+11*i,7*i,15,12);
    r('#ffc571',105+11*i,7*i,15,5);
    r('#fff1aa',105+11*i,7*i,14);
  }
  for(let i=0;i<=4;i++) r(ink,109+i*44,-29+i*28,3,29);
  l(ink,109,-29,285,83,3);
  l('#ffbd69',109,-29,285,83);
  q('#41283f80',[-31,-8,55,-8,30,4,-63,4]);
  shelter(p,16,-10);
  const drive=-520*(1-clamp(t/1.65))**2;
  bus(p,drive-DOOR,-1,t>1.7,drive/12,t<=1.7);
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
