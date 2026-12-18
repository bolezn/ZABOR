import { local,limb,skin } from './character.js';
import { glow,wash } from './light.js';
import { ink,light } from './street-art.js';
import { sidePlane } from './aircraft.js';
import { boss2 } from './boss2.js';
import { runner,kneeling } from './hero.js';
import { watch } from './frontier.js';
import { clamp } from './race.js';

export function truck(p,x,y,t){
  local(p,x,y);
  const {rect:r,oval:o,poly:q,ctx}=p;
  o('#66344299',0,2,88,9);
  q(ink,[-80,-10,-80,-54,-74,-61,18,-61,44,-37,76,-32,81,-9]);
  q('#ffefce',[-78,-12,-78,-53,-73,-59,17,-59,42,-35,74,-30,78,-12]);
  r('#a3bbc1',-78,-19,153,7);
  r(ink,-75,-56,69,21);
  for(const a of [-73,-39]){
    r('#335670',a,-54,31,17);
    q('#679ca9',[a,-54,a+24,-54,a+7,-37,a,-37]);
    r('#f69e77',a,-54,30,2);
  }
  q(ink,[-3,-56,16,-56,38,-35,-3,-35]);
  q('#598799',[0,-54,14,-54,32,-37,0,-37]);
  q('#b0e4d8',[10,-54,15,-54,32,-37,20,-37]);
  q('#117355',[-74,-34,-43,-34,-23,-12,-54,-12]);
  r('#145a51',-77,-17,152,5);
  r(light,-16,-33,55,17);
  ctx.fillStyle='#13553f';
  ctx.font='bold 9px monospace';
  ctx.fillText('BORDER',-5,-26);
  ctx.fillText('PATROL',-5,-18);
  r(ink,69,-30,9,10);
  r('#ffed9a',69,-29,8,6);
  glow(p,76,-27,34,'#ffd44ebc',.4);
  r('#63546a',67,-17,15,7);
  r(ink,-25,-66,40,6);
  for(const d of [-1,1]){
    o(ink,d*51,-9,15,15);
    o('#8490a2',d*51,-9,9,9);
    o(ink,d*51,-9,5,5);
    r(light,d*51-4,-16,8,2);
    const on=d*Math.sin(20*t)>0,color=d===1?'#ed1f31':'#1a78ff';
    r(color,d*10-13,-67,16,6);
    if(on){
      glow(p,d*10-5,-66,39,color+'fc');
      r(light,d*10-10,-66,10,3);
    }
  }
  ctx.restore();
}

export function officer(p,x,y,t,d){
  local(p,x,y);
  p.ctx.scale(d,1);
  const {rect:r,oval:o}=p;
  for(const j of [-1,1]){
    const a=j*(5+Math.sin(14*t)*5);
    limb(p,[0,-17],[a,-4],'#305342',7);
    r(ink,a-3,-5,10,6);
  }
  r(ink,-10,-36,21,21);
  r('#456948',-9,-34,18,16);
  r('#ffcd45',3,-32,4,5);
  o(ink,0,-42,10,10);
  r(skin,-6,-48,14,12);
  r(ink,0,-45,10,4);
  r('#72bceb',1,-45,3);
  r('#25503c',-9,-54,17,9);
  r('#e9c04b',-1,-53,4,4);
  r(ink,-10,-48,23,3);
  limb(p,[-5,-31],[14,-22],'#284f41',6);
  o(ink,15,-22,4,4);
  p.ctx.restore();
}

function wreck(p,x,y,t){
  local(p,x,y);
  const {rect:r,oval:o,ctx}=p;
  o('#9e514295',0,2,90,8);
  ctx.save();
  ctx.rotate(.21);
  ctx.beginPath();
  ctx.rect(-47,-58,125,94);
  ctx.clip();
  sidePlane(p,0,-13,t,0,false);
  ctx.restore();
  p.poly(ink,[-93,-5,-79,-41,-68,-41,-65,-15,-50,-6]);
  p.poly('#c53433',[-90,-7,-78,-38,-70,-38,-67,-14,-56,-7]);
  r('#ffcc3e',-79,-33,10,4);
  for(let i=0;i<20;i++){
    const u=(i/20+t*.44)%1;
    const a=-43-46*u+6*Math.sin(i*3+u*5);
    ctx.globalAlpha=1-u;
    const n=Math.round(5+u*14);
    o(i%2?'#383044':'#625062',a,-18-103*u,n,n);
  }
  ctx.globalAlpha=1;
  for(let i=0;i<25;i++){
    r(i%2?'#6a3546':'#b85738',-91+i*23%149,i*7%14,4+i%7,3);
    const f=(t*1.6+i*.13)%1;
    r('#ffb233',-39-f*19+Math.sin(i)*10,-18-35*f,2,2);
  }
  glow(p,-43,-20,26,'#ff6304d1');
  ctx.restore();
}

export function beyondFence(p,x,y,span=56,skyHeight=101){
  local(p,x,y);
  const {rect:r,poly:q,line:l,oval:o,ctx}=p;
  wash(p,-span,-skyHeight,2*span,skyHeight,['#ae689d','#ffac76','#ffe599']);
  o('#fff7ab',22,-58,11,11);
  for(let j=-span+2;j<span;j+=7){
    const h=12+Math.round(6*Math.sin(j*3));
    r('#915171',j,-30-h,7,h);
    r('#ffc97b',j+1,-28-h,3,2);
  }
  r('#61506a',-span,-31,2*span,31);
  r('#f3b475',-span,-26,2*span,3);
  for(let j=-span+2;j<span-6;j+=20)r('#f3c993',j,-15,11,2);
  q('#ffce8b',[-7,-23,8,-23,36,0,-36,0]);
  for(let i=0;i<4;i++)r('#db955e',-10-i*5,-20+i*6,20+i*10,1);
  r(ink,-40,-55,62,29);
  r('#bf6446',-38,-53,58,25);
  for(const a of [-35,-22,-9,4]){
    r(ink,a,-48,12,18);
    wash(p,a+1,-47,10,16,['#ff9541','#fff195','#c96940']);
    r('#653748',a+5,-47,2,16);
    r(ink,a,-42,12,2);
    r(light,a+2,-46,7,2);
  }
  r(ink,-11,-49,17,23);
  r('#467080',-9,-47,13,19);
  r('#93c7be',-8,-46,11,6);
  r(light,0,-37,2,4);
  q(ink,[-43,-48,-36,-61,18,-61,25,-48]);
  q('#dc2435',[-41,-50,-35,-59,17,-59,23,-50]);
  r('#ffcc3b',-42,-51,65,2);
  r('#a51f33',-29,-69,25,19);
  r('#ed2631',-28,-68,23,16);
  glow(p,-17,-61,18,'#ffb11665');
  for(const a of [-26,-18]){
    for(let i=0;i<12;i++){
      const d=Math.round(4*Math.sqrt(1-((11-i)/11)**2));
      for(const sign of [-1,1])r('#ffde24',a+4+d*sign,-66+i,3,2);
    }
  }
  for(const d of [-1,1]){
    const a=32*d;
    l('#522d40',a,-27,a+3,-53,3);
    for(let j=-2;j<=2;j++)l('#255349',a+3,-53,a+3+j*5,-60+j*j*2,3);
    o('#366244',a,-27,8,4);
    r('#80a447',a-5,-30,8,2);
  }
  ctx.restore();
}

export function cutscene(p,w,h,s){
  const t=s.time,win=s.outcome==='won',intro=!s.outcome;
  const a=intro?t:t-s.ended;
  const {rect:r,oval:o,line:l,ctx}=p;
  const y=Math.round(h*.68),c=Math.round(w*.5);
  const hole=c+50;
  for(let i=0;i<w;i+=3){
    const surf=y-57+Math.sin(i*.05+t*2)*2;
    r('#fffaac',i,surf-6,3,10);
    if(i%5===0)r(light,i,surf-9,6);
  }
  wash(p,0,y-57,w,h-y+57,['#ffd979','#e28743','#893f47']);
  for(let i=0;i<w;i++){
    const u=i*97%w,v=y-52+i*127%(h-y+48);
    r(i%3?'#ffcd7088':'#86374355',u,v,2+i%8,2);
  }
  for(let i=0;i<24;i++){
    const x=(i*181)%w;
    o('#a2513355',x,y-34,18,4);
    for(let j=0;j<9;j++)l(j%2?'#687637':'#a0a337',x,y-34,x+(j-4)*3,y-48+Math.sin(i+j*3)*7,3);
  }
  watch(p,c-125,y-44,1.02,t);
  const right=intro?c+20:w;
  if(win) beyondFence(p,hole,y-46);
  for(let x=-5;x<right;x+=11){
    const dx=Math.abs(x+5-hole);
    const gap=win&&dx<49?Math.round(92-dx*.65+Math.sin(x)*8):0;
    const top=y-151;
    r(ink,x,top,10,105-gap);
    r('#733548',x+2,top,6,102-gap);
    r('#e27640',x+7,top,2,102-gap);
    if(!gap)r('#ef944d',x,y-50,10,4);
    if(dx<49&&win)r('#ffd579',x,y-49-gap,10,3);
    if(x%44===39)r(ink,x,top-18,3,22);
  }
  for(const b of [0,8,19,29])r(ink,0,y-169+b,right,3);
  if(win){
    for(const d of [-1,1]){
      l(ink,hole+d*46,y-97,hole+d*61,y-52,6);
      l('#bc5941',hole+d*47,y-97,hole+d*62,y-52,2);
      l(ink,hole+d*31,y-49,hole+d*35,y-65,6);
    }
    for(let i=0;i<13;i++)r('#683649',hole-45+i*7,y-50+Math.sin(i)*5,6,9);
    if(s.arena)return;
    const f=clamp((a-1.6)/2.3);
    const hx=c-48-175*(1-clamp(a/1.35))**2;
    o('#78343170',hx,y+2,19,4);
    runner(p,hx,y,a<1.35?t:0,a<1.35?'run':'walk');
    if(f){
      local(p,hole+26*f,y-46+f*49);
      const scale=.53+.56*f;
      ctx.scale(scale,scale);
      ctx.globalAlpha=clamp(f*4);
      boss2(p,0,0,t,f<1?1:0);
      ctx.restore();
    }
  }else if(intro){
    wreck(p,c+Math.min(126,w*.27),y-23,t);
    const f=clamp((a-1.24)/1.82);
    truck(p,c-104-(w*.5+45)*(1-f)**2,y-2,t);
    const x=c-5+Math.max(0,a-2.5)**2*32;
    o('#86304677',x,y+21,18,4);
    runner(p,x,y+19,a>2.5?t:0,a>2.5?'run':'walk');
  }else{
    truck(p,c-78-w*(1-clamp(a/.92))**2,y-19,t);
    const f=clamp((a-.74)/1.26);
    kneeling(p,c+17,y+14,1,clamp(a*3));
    if(f)for(const d of [-1,1])officer(p,c+17+d*24-115*(1-f),y+14,f*1.26,-d);
    if(a>2){
      r(ink,c+8,y-6,21,6);
      r('#acd5ee',c+9,y-5,19,3);
      for(const d of [-1,1])o(light,c+18+d*8,y-4,3,3);
    }
  }
}
