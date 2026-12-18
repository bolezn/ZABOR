import { pixelCanvas } from './pixel.js';
import { glow,vignette,wash } from './light.js';
import { local,limb,skin } from './character.js';
import { clamp } from './race.js';
import { ink,light } from './street-art.js';
import { terrain } from './frontier.js';
import { cutscene } from './patrol.js';
import { boss2 } from './boss2.js';
import { armed,runner,pistol } from './hero.js';
import { dog } from './runners.js';
import { READY } from './kungfu.js';
import { ending } from './epilogue.js';

function tiger(p,s){
  const b=s.boss,t=s.time,phase=s.phase,a=t-s.since;
  const {oval:o,rect:r,ctx}=p;
  const x=t<READY?76+89*clamp(t/1.5):b.x;
  o('#42223780',x,1,32,5);
  if(phase==='stalk'||phase==='pounce'){
    const k=phase==='stalk'?a/.62:1-a/.91;
    glow(p,b.target,0,58,'#ff401ca8',.22);
    for(const d of [-1,1])r('#fff394',b.target+d*(30+13*k),-3,3,5);
  }
  if(phase==='kick'||phase==='pounce'){
    for(let i=0;i<11;i++){
      const u=(i*.27+t*4)%1;
      r(i%2?'#ff8b38b3':'#fffb9b90',x-b.dir*(25+u*52),-b.y-7-i*5,b.dir*24,2);
    }
  }
  if(phase==='dance'){
    for(const d of [-1,1]){
      const f=(t*1.6+d*.25)%1;
      const u=x+d*(41+18*f),v=-65-f*58;
      glow(p,u,v,13,'#ff45aa88');
      o('#ffdb55',u,v,4,3);
      r(light,u+2,v-13,2,13);
      r(light,u+4,v-13,5,4);
    }
  }
  local(p,x,-b.y);
  const low=phase==='stalk'||phase==='windup'||phase==='land'&&a<.32;
  ctx.scale(b.dir*.87,low?.65:.87);
  if(t-s.hit<.105)ctx.globalAlpha=.6;
  if(phase==='windup')glow(p,15,-9,45,'#ff9524df');
  boss2(p,0,0,t,t<1.5?1:0,phase);
  ctx.restore();
  if(phase==='land'&&a<.38){
    for(let i=0;i<18;i++)r(i%2?'#ffc341':'#924539',x+Math.cos(i*7)*a*190,-Math.sin(a*8)*(4+i),4,3);
  }
  if(t-s.hit<.19){
    const u=(t-s.hit)*150;
    for(let i=0;i<10;i++)r('#fff58a',x+Math.cos(i*5)*u,-b.y-30+Math.sin(i*5)*u,4,3);
  }
}

function parachute(p,t,age){
  const fold=clamp((age-1.1)/.23);
  if(fold>=1)return;
  const {ctx,line:l,oval:o,rect:r}=p;
  ctx.save();
  ctx.globalAlpha*=1-fold;
  ctx.translate(-2,-18);
  ctx.rotate(.07*Math.sin(t*7));
  ctx.scale(1-.48*fold,1-.94*fold);
  for(const x of [-27,-9,9,27]){
    const anchor=Math.sign(x)*5;
    l('#352638',anchor,0,x,-26,2);
    l('#fff4ca',anchor,0,x,-26);
  }
  for(let x=-28;x<=28;x++){
    const u=x/28;
    const top=-28-Math.round(19*Math.sqrt(1-u*u));
    const a=Math.asin(u)*5/Math.PI;
    const band=Math.round(a);
    const bottom=-26-Math.round(4*Math.cos((a-band)*Math.PI));
    const white=Math.abs(band)===1;
    r(ink,x,top,1,bottom-top+2);
    if(Math.abs(x)<28){
      r(white?'#a1cce3':'#ae2441',x,top+2,1,bottom-top-2);
      r(white?'#fff5cd':'#ff5337',x,top+2,1,(bottom-top-2)*.7);
      if(Math.abs(a-band)<.4)r(white?'#ffffff':'#ffb043',x,top+2);
    }
  }
  o(ink,0,-47,3,2);
  r('#ffcb58',-1,-48,3,2);
  ctx.restore();
}

function fight(p,s){
  const t=s.time,x=s.x,y=-s.y;
  const {ctx,rect:r,oval:o}=p;
  tiger(p,s);
  for(const d of s.dogs){
    const a=t-d.start;
    const rise=Math.min(1,a*3);
    o('#451d3788',d.x,1,Math.round(6+11*clamp(a)),3);
    const sky=Math.max(0,p.canvas.height*.68-242);
    local(p,d.x,-d.y-sky*clamp((d.y-126)/116)**2);
    ctx.scale(-d.dir*1.18,1.18);
    ctx.globalAlpha=rise;
    if(a<1.1)ctx.rotate(.15*Math.sin(t*12)+(d.safe?-.6:0));
    parachute(p,t,a);
    if(d.safe)glow(p,0,-12,28,'#ff743395');
    dog(p,0,0,a<1.38?'sit':'run',t,0,d.look,0);
    ctx.restore();
  }
  o('#38213c80',x,2,17,3);
  ctx.save();
  if(t-s.hurt<1.38&&Math.floor(t*13)%2)ctx.globalAlpha=.47;
  if(t<READY){
    local(p,-48-92*clamp(t/1.4),0);
    ctx.scale(t<1.4?-1:1,1);
    runner(p,0,0,t<1.4?t:0,t<1.4?'run':'walk');
    ctx.restore();
  }else if(s.low){
    local(p,x,0);
    ctx.scale(s.face,1);
    runner(p,0,0,t,'slide');
    pistol(p,14,-13);
    ctx.restore();
  }else armed(p,x,y,s.face,s.y>0,clamp(1-(t-s.fired)*7),s.move?t:0);
  ctx.restore();
  const spray=t-s.sprayed;
  if(spray<.42){
    const h=y-(s.low?20:47);
    limb(p,[x,y-(s.low?12:29)],[x-8,h+2],skin,5);
    limb(p,[x,y-(s.low?12:29)],[x-4,h+10],'#a54bcb',6);
    r(ink,x-12,h-8,8,14);
    r('#e22d38',x-11,h-6,6,9);
    r(light,x-10,h-4,4,3);
    o(skin,x-8,h+4,4,2);
    glow(p,x,h-36,47,'#ffa72674');
    for(let i=0;i<89;i++){
      const f=(spray*4+i*.137)%1;
      r(i%3?'#ffc240c9':'#fff496cf',x-7+f*(7+Math.sin(i*5)*33),h-9-f*76,2+i%4,3);
    }
  }
  for(const v of s.bullets){
    glow(p,v.x,-v.y,15,'#ff9631df');
    r('#ffe53e',v.x-v.dir*15,-v.y-2,v.dir*16,4);
    r(light,v.x-v.dir*8,-v.y-1,v.dir*10,2);
  }
}

export function makeScene(canvas){
  let w,h,p,g,c,scene;
  function fit(){
    const ratio=canvas.clientWidth/canvas.clientHeight;
    w=Math.max(500,Math.round(348*ratio));
    h=Math.round(w/ratio);
    g=Math.round(h*.68);
    c=Math.round(w/2);
    p=pixelCanvas(w,h,canvas);
    const bg=pixelCanvas(w,h);
    bg.ctx.drawImage(terrain(w,h,Math.round(h*.32),c,0),0,0);
    cutscene(bg,w,h,{time:50,ended:45,outcome:'won',arena:true});
    wash(bg,0,g-168,w,176,['#28163900','#26193664','#22152981','#63213200']);
    bg.rect('#8e483a',c-232,g+4,464,2);
    for(const d of [-1,1]){
      const x=c+d*229;
      bg.rect(ink,x-4,g-58,9,65);
      bg.rect('#d45733',x-2,g-57,5,61);
      for(let j=0;j<4;j++)bg.rect(light,x-2,g-54+15*j,5,5);
      glow(bg,x,g-60,24,'#ff9529ad');
      bg.rect('#fff6a3',x-4,g-61,9,6);
    }
    scene=bg.canvas;
  }
  fit();
  function draw(s){
    p.ctx.drawImage(scene,0,0);
    if(s.outcome)ending(p,s,c,g,w,h);
    else{
      local(p,c,g);
      fight(p,s);
      p.ctx.restore();
      if(s.time-s.hurt<.17)p.rect('#ff242837',0,0,w,h);
    }
    vignette(p,w,h);
  }
  return {draw,fit};
}
