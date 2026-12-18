import { glow,glint,vignette } from './light.js';
import { makeScene as seaside } from './ocean.js';
import { boss1 } from './boss1.js';
import { runner,kneeling,pistol,armed } from './hero.js';
import { local } from './character.js';
import { pixelCanvas } from './pixel.js';
import { ink,light,letters } from './street-art.js';
import { clamp } from './race.js';
import { mix,row,col,surface,READY } from './duel.js';
import { interior,half,tables } from './hall.js';

function chase(p,x,w,time){
  const t=time-45;
  const door=Math.round(w*.28)+141;
  p.rect(ink,door-8,-64,16,24);
  for(const enemy of [true,false]){
    const f=clamp((t-(enemy?.78:.1))/1.55);
    if(f>=1) continue;
    const start=x+(enemy?80:0);
    local(p,mix(start,door,f),-38*f*f);
    const scale=1-f*(enemy?.74:.53);
    p.ctx.scale(scale*(door<start?1:-1),scale);
    if(enemy) boss1(p,0,0,t*1.6);
    else {
      p.ctx.scale(-1,1);
      runner(p,0,0,t);
    }
    p.ctx.restore();
  }
}

function deer(p,s){
  const b=s.boss,a=s.time-s.since;
  const won=s.outcome==='won',age=s.time-s.ended;
  const dive=!s.outcome && s.dive && (s.phase==='flight'||s.phase==='grab');
  const angle=dive?(s.phase==='flight'?clamp(a*3):clamp(1-a*3)):0;
  const holding=!s.outcome && (s.phase==='aim'||s.phase==='carry'||(s.phase==='grab'&&a>.33));
  const hurt=s.time-s.hit<.135;
  const x=won?mix(b.x,col(b.i),age*3):b.x+(hurt?Math.sin(s.time*108)*3:0);
  const y=won?mix(b.fallY,surface(s,b.i),age*3):b.y;
  glow(p,x,y-33,61,'#ff5d3138');
  if(['flight','carry'].includes(s.phase)&&!won){
    for(let i=1;i<=5;i++){
      const z=x-(b.x-b.from.x)*i*.04;
      p.rect('#ffb25880',z-9,y-12-i*7,16-i*2);
    }
  }
  local(p,x,y);
  const {ctx}=p;
  const facing=won?(col(b.i)<240?-1:1):s.hero.x<b.x?1:-1;
  ctx.scale(facing*.69,.69);
  ctx.translate(0,-30*angle);
  ctx.rotate(-Math.PI*.5*angle);
  const pose=won?{kneel:clamp(age*2.7),cry:Math.max(0,age-.38)}:{};
  if(!won&&s.phase==='hammer'){
    const lift=clamp(a*5)-clamp((a-.34)/.14);
    pose.hands=[[-10,-6-78*lift],[5,-6-78*lift]];
    ctx.translate(0,12*(1-lift));
  } else if(holding) pose.hands=[[-36,-52],[-14,-49]];
  else if(dive) pose.hands=[[-24,-53],[21,-62]];
  else if(!won&&s.phase==='grab'&&a<.33) pose.hands=[[-11,-7],[6,-7]];
  else if(!won&&s.phase==='rest'&&a<.26) pose.hands=[[-41,-35],[-29,-28]];
  if(hurt) ctx.globalAlpha=.63;
  boss1(p,0,0,won?0:s.time,pose);
  if(holding) half(p,-51,-57,1);
  ctx.restore();
  if(hurt){
    for(let i=0;i<8;i++){
      const dx=Math.cos(i*.785),dy=Math.sin(i*.785);
      p.line('#fff893',x+dx*18,y-25+dy*18,x+dx*26,y-25+dy*26,2);
    }
  }
  if(!s.outcome&&s.phase==='aim'){
    const dir=s.hero.x<x?-1:1;
    const y=row(b.i)-14;
    for(let i=30;i<480;i+=14){
      const u=x+i*dir;
      if(u>0&&u<480) p.rect('#ff683e',u,y,8,2);
    }
  }
}

function ticket(p,t){
  const {rect:r,poly:q}=p;
  local(p,240,175-Math.round(28*clamp(t*2)));
  r(ink,-108,-43,216,89);
  r('#fff1bd',-105,-40,210,80);
  r('#147a75',-105,-40,210,20);
  letters(p,'БИЛЕТ НА САМОЛЕТ',-96,-34);
  letters(p,'МЕКСИКА',-97,-9,ink,3);
  r('#178473',-96,21,38,7);
  r('#ffffff',-58,21,38,7);
  r('#db3941',-20,21,38,7);
  for(let i=-38;i<40;i+=6) r('#82564a',38,i,2,3);
  q(ink,[42,-3,64,-6,53,-28,61,-28,77,-7,94,-6,101,-3,94,0,77,1,62,20,54,20,64,1,42,0]);
  for(let i=0;i<48;i+=3) r(ink,49+i,24,i%4?1:2,11);
  p.ctx.restore();
}

function actors(p,s){
  const h=s.hero,b=s.boss,t=s.time;
  if(t<4.4){
    const pickup=clamp((t-4.24)/.16);
    pistol(p,180+pickup*18,287+Math.sin(t*7)*2-14*pickup);
    p.rect(ink,155,251,50,16);
    letters(p,'ГЛОК',168,255,'#ffec76');
    const f=clamp((t-2.65)/1.67);
    runner(p,mix(-18,180,f),320-20*f-28*Math.sin(Math.PI*clamp((f-.65)/.35)),t);
  } else if(s.outcome==='lost'){
    kneeling(p,h.x,mix(h.fallY,surface(s,h.i),(t-s.ended)*5),s.face,clamp((t-s.ended)*4));
  } else if(s.outcome==='won'){
    const a=t-s.ended,f=clamp((a-1.3)/1.2),dir=col(b.i)<240?1:-1;
    const x=mix(h.x,col(b.i)+dir*39,f),y=mix(h.fallY,surface(s,b.i),f)-Math.sin(f*Math.PI)*42;
    local(p,x,y);
    p.ctx.scale(x<col(b.i)?1:-1,1);
    if(a>2.5&&a<3.45){
      kneeling(p,0,0,1,1);
      const take=clamp((a-2.65)*2);
      const tx=24-13*take,ty=-16-12*take;
      p.rect(ink,tx-1,ty-1,17,10);
      p.rect(light,tx,ty,15,8);
      p.rect('#207d85',tx,ty,15,2);
    } else runner(p,0,0,f>0&&f<1?t:0,f>0&&f<1?'jump':'walk');
    p.ctx.restore();
    if(a>=3.45&&!s.done) ticket(p,a-3.45);
  } else {
    p.ctx.save();
    if(t-s.hurt<1.25&&Math.sin(t*36)<0) p.ctx.globalAlpha=.4;
    armed(p,h.x,h.y,s.face,!!h.jump,clamp(1-(t-s.fired)*7));
    p.ctx.restore();
  }
}

function effects(p,s){
  if(s.time-s.fired<.12)glow(p,s.hero.x+s.face*24,s.hero.y-27,33,'#ffb336b5');
  for(const {x,y,dir} of s.bullets){
    glow(p,x,y,20,'#ff9b2b9c',.48);
    p.rect('#ff8834',x-dir*12,y-2,dir*14,4);
    p.rect('#fff7ab',x-dir*8,y-1,dir*10,2);
  }
  for(const {x,y,dir} of s.wood){
    local(p,x,y);
    p.ctx.rotate(dir*s.time*10);
    half(p,-21,-5,1);
    p.ctx.restore();
  }
  const a=s.time-s.impact;
  if(a<.17)glow(p,col(s.crack),row(s.crack),64,'#ffb526c0');
  if(a<.6){
    for(let i=0;i<18;i++){
      const x=col(s.crack)+Math.sin(i*8)*a*107;
      const y=row(s.crack)+a*(280*a-70-i%6*24);
      p.rect(i%2?'#ffcd55':'#a44b2e',x,y,2+i%6,3);
    }
  }
}

export function makeScene(canvas){
  let p,background,ox,oy,beach;
  let time=0;
  function fit(){
    if(time<2.6){
      beach=seaside(canvas,chase);
      return;
    }
    const ratio=canvas.clientWidth/canvas.clientHeight;
    const w=Math.max(500,Math.round(416*ratio)),h=Math.round(w/ratio);
    ox=Math.round((w-480)/2);
    oy=Math.round((h-416)/2)+15;
    p=pixelCanvas(w,h,canvas);
    background=interior(w,h,ox,oy);
  }
  fit();
  function draw(s){
    const t=s.time;
    if((time<2.6)!==(t<2.6)){
      time=t;
      fit();
    }
    time=t;
    if(t<2.6){
      beach.draw({...s,time:45+t,lane:1,hazards:[]});
      if(t>2.25){
        canvas.getContext('2d').fillStyle='rgba(25,15,37,'+clamp((t-2.25)/.35)+')';
        canvas.getContext('2d').fillRect(0,0,canvas.width,canvas.height);
      }
      return;
    }
    const {ctx}=p;
    ctx.drawImage(background,0,0);
    ctx.save();
    ctx.translate(ox,oy);
    for(let i=0;i<46;i++){
      const x=i*157%482,y=46+(i*61+279-t*4%279)%279;
      if(Math.sin(t*3+i*8)>.7)p.rect('#ffcd6d99',x+Math.cos(i+t)*5,y,2,1);
    }
    tables(p,s);
    if(t<4.4){
      glow(p,180,286,22,'#fff78daa');
      glint(p,189,281,Math.round(2+Math.sin(10*t)));
    }
    if(t>=3.76){
      if(t<READY){
        local(p,mix(513,420,(t-3.76)/1.24),300);
        ctx.scale(.69,.69);
        boss1(p,0,0,t);
        ctx.restore();
      }
      else deer(p,s);
    }
    actors(p,s);
    effects(p,s);
    ctx.restore();
    vignette(p,p.canvas.width,p.canvas.height);
    if(t<2.88){
      ctx.fillStyle='rgba(25,15,37,'+clamp((2.88-t)/.28)+')';
      ctx.fillRect(0,0,canvas.width,canvas.height);
    }
  }
  return {draw,fit};
}
