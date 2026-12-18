import { repair } from './repair.js';
import { local } from './character.js';
import { glow,wash } from './light.js';
import { ink,light,letters,shelter } from './street-art.js';
import { runner,kneeling,defeat,onBench,fromBehind } from './hero.js';
import { truck,officer,beyondFence } from './patrol.js';
import { boss2 } from './boss2.js';
import { puddle,splash } from './runners.js';
import { clamp } from './race.js';
import { palm } from './island.js';
import { town } from './town.js';

const mix=(x,y,f)=>x+(y-x)*clamp(f);
const ease=f=>clamp(f)**2*(3-2*clamp(f));
let street;

function bubble(p,x,y,msg,size=1){
  const w=(msg.length*6-1)*size,h=7*size;
  local(p,x,y);
  p.rect(ink,-w/2-6,-h-9,w+12,h+14);
  p.rect(light,-w/2-4,-h-7,w+8,h+10);
  p.poly(ink,[-7,4,4,4,-5,13]);
  p.poly(light,[-5,2,3,2,-4,9]);
  letters(p,msg,-w/2,-h-2,ink,size);
  p.ctx.restore();
}

function audi(p,x,y,riding,t){
  local(p,x,y);
  const {rect:r,oval:o,poly:q,ctx}=p;
  o('#3f223880',0,1,105,8);
  q(ink,[-97,-9,-97,-38,-69,-42,-38,-67,22,-67,58,-42,93,-33,99,-10]);
  q('#fffdf8',[-94,-12,-94,-36,-66,-40,-36,-64,21,-64,56,-40,91,-31,96,-12]);
  q('#72a3bd',[-64,-41,-35,-62,21,-62,51,-41]);
  q('#283750',[-59,-41,-34,-60,18,-60,42,-41]);
  r(ink,-18,-64,6,24);
  if(riding){
    local(p,8,-20);
    p.ctx.scale(.39,.39);
    boss2(p,0,0,t);
    ctx.restore();
  }
  r('#f3f6ff',-91,-41,145,28);
  r('#ffffff',-90,-40,140,2);
  r('#a6b5c8',-91,-18,186,3);
  r(ink,-14,-39,2,22);
  r('#536583',-9,-35,9,2);
  r('#ef2741',-95,-36,19,6);
  q(light,[62,-34,89,-30,93,-25,70,-26]);
  r(ink,72,-23,25,11);
  for(let i=0;i<4;i++){
    o(light,77+5*i,-18,3,3);
    o(ink,77+5*i,-18,2,2);
  }
  glow(p,94,-29,36,'#98f8ffac',.42);
  for(const d of [-1,1]){
    o(ink,d*61,-12,18,18);
    o('#8d9ab4',d*61,-12,11,11);
    o('#283553',d*61,-12,9,9);
    for(let i=0;i<6;i++)p.line('#b8d2dc',d*61,-12,d*61+9*Math.cos(i*1.047),-12+9*Math.sin(i*1.047),2);
  }
  ctx.restore();
}

function loss(p,s,a,w){
  const b=s.boss,d=s.x>0?-1:1;
  const dest=d*98;
  repair(p,a-6.1,w);
  const car=dest-d*(w*.5+219)*(1-ease((a-1.8)/1.52))+d*(w*.5+190)*clamp((a-4.9)/1.6)**2;
  if(a>1.8){
    local(p,car,-16);
    p.ctx.scale(d,1);
    audi(p,0,0,a>4.65,a);
    p.ctx.restore();
  }
  if(a<4.66){
    const laugh=a>.36&&a<2.1;
    const x=mix(b.x,dest,ease((a-2.18)/1.7));
    const enter=ease((a-3.85)/.82);
    local(p,x,-b.y*(1-clamp(a*3))-22*enter);
    const scale=.87-.52*enter;
    p.ctx.scale(scale,scale);
    if(laugh)p.ctx.rotate(Math.sin(a*20)*.076);
    boss2(p,0,0,a,a>2.18?1:0,laugh?'laugh':'idle');
    p.ctx.restore();
    if(laugh)bubble(p,x,-111+Math.sin(a*18)*3,'ХА ХА!',2);
  }
  kneeling(p,s.x,-s.y*(1-clamp(a*4)),s.face,clamp(a*4));
}

function escape(p,s,a){
  const b=s.boss,dir=b.x>0?-1:1;
  const f=ease(a/.67);
  local(p,b.x,-b.y*(1-f)-24*f);
  p.ctx.rotate(dir*f*Math.PI/2);
  p.ctx.scale(.86,.86);
  boss2(p,0,0,0,0,'fallen');
  p.ctx.restore();
  const walk=ease((a-1)/2.05),through=ease((a-3.05)/1.55);
  const x=mix(s.x,50,walk);
  local(p,x,-s.y*(1-clamp(a*4))-55*through);
  p.ctx.scale((s.x<50?1:-1)*(1-.68*through),1-.68*through);
  p.ctx.globalAlpha=clamp((1-through)*5);
  if(through>0)fromBehind(p,0,0,a,through>.38?'slide':'run',0);
  else runner(p,0,0,walk>0?a:0,walk===0?'walk':'run');
  p.ctx.restore();
}

function mexico(p,a,w,h,c,g){
  const {rect:r,oval:o,ctx}=p;
  wash(p,0,0,w,h,['#733b81','#ff8868','#ffe38a','#bc6253']);
  local(p,c,g-15);
  ctx.scale(2.6,2.6);
  beyondFence(p,0,0,Math.ceil(w/5.2)+2,Math.max(101,Math.ceil(g/2.6)));
  ctx.restore();
  wash(p,0,g-24,w,h-g+24,['#efb353','#c86a3e','#55243e']);
  for(let i=0;i<240;i++)r('#ffda8570',i*139%w,g-23+i*47%(h-g+22),i%8+2);
  for(const d of [-1,1]){
    palm(p,c+d*202,g-70,1.35,a);
    for(let i=0;i<8;i++){
      const x=c+d*(168+i*21);
      o('#1c4d48',x,g-65,22,12);
      o('#549647',x-3,g-72,20,11);
      o('#9ebd3d',x-5,g-78,12,5);
    }
  }
  local(p,c,g);
  for(const x of [70,146])r(ink,x,-140,5,143);
  r(ink,45,-145,133,61);
  r(light,47,-143,129,57);
  r('#096550',49,-141,125,53);
  letters(p,'WELCOME TO',53,-119,light,2);
  letters(p,'MEXICA',77,-101,light,2);
  for(let i=0;i<3;i++)r(['#00844c',light,'#d82a33'][i],96+i*10,-138,10,16);
  o('#a06829',111,-130,3,3);
  const x=mix(-165,4,ease((a-4.72)/1.45));
  const van=105-(w/2+225)*(1-ease((a-8.94)/1.6))+(w/2+100)*clamp((a-12.5)/1.56)**2;
  if(a>8.94)truck(p,van,-13,a);
  const grab=ease((a-10.4)/.9),load=ease((a-11.45)/1.05);
  const hx=mix(x,van-31,load);
  if(a<12.5){
    o('#57294766',hx,1,18,3);
    if(a<7.4||load>0)runner(p,hx,-15*load,a,a<6.2||load?'run':'walk');
    else kneeling(p,hx,0,1,clamp((a-7.4)*3));
    if(a>10.4){
      for(const d of [-1,1])officer(p,mix(van-18,hx+d*25,grab),-13*load,grab+load,-d);
      if(grab===1)r('#c8e8ec',hx-8,-12-20*load,23,4);
    }
  }
  if(a>6.25&&a<9.36)bubble(p,-73,-73,'ИЗ США В МЕКСИКУ?!',2);
  ctx.restore();
}

function stop(p,a,w,h,c,g){
  street??=town();
  const close=a>=19.4;
  const {ctx,rect:r}=p;
  ctx.save();
  if(close){
    const zoom=Math.min(2.95,w/181);
    ctx.translate(c,h*.55);
    ctx.scale(zoom,zoom);
    ctx.translate(-c+21,-g+53);
  }
  street(p,g,0,a);
  local(p,c,g);
  shelter(p,-73,-9);
  puddle(p,-38,3,a,39);
  if(!close){
    const car=84-(w*.5+212)*(1-ease((a-14.4)/1.48))+(w*.5+63)*clamp((a-17.45)/1.28)**2;
    truck(p,car,-18,a);
    if(a>=15.62&&a<17.45)bubble(p,car-3,-103,'ВАЖНО ПОНИМАТЬ!',2);
    if(a>=15.88){
      const f=clamp((a-15.88)/.77);
      const x=mix(59,-46,f);
      if(f<1)runner(p,x,-18*(1-f)-107*f*(1-f),a,'jump');
      else defeat(p,x,3,2.1+a-16.65);
      splash(p,-38,4,a-16.65);
    }
  }else{
    const t=a-19.4;
    onBench(p,-51,-7,t);
    if(t>3.2&&t<5.4)bubble(p,-20,-73+Math.round(Math.sin(t*20)),'!?!',2);
  }
  ctx.restore();
  ctx.restore();
  if(close)r('#34135524',0,0,w,h);
}

export function ending(p,s,c,g,w,h){
  const a=s.time-s.ended;
  if(!s.lives||a<4.7){
    local(p,c,g);
    if(s.lives)escape(p,s,a);
    else loss(p,s,a,w);
    p.ctx.restore();
  }else if(a<14.3)mexico(p,a,w,h,c,g);
  else stop(p,a,w,h,c,g);
  if(!s.lives)return;
  const dim=Math.max(1-Math.abs(a-4.7)/.45,1-Math.abs(a-14.3)/.45,
    1.45-Math.abs(a-19.4)/.75,(a-24.4)/.94);
  if(dim>0){
    p.ctx.globalAlpha=clamp(dim);
    p.rect('#000000',0,0,w,h);
    p.ctx.globalAlpha=1;
  }
}
