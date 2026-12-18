import {bus,DOOR} from './bus.js';
import { vignette } from './light.js';
import { pixelCanvas } from './pixel.js';
import { town } from './town.js';
import { runner, defeat } from './hero.js';
import { dog, scooter, puddle, splash } from './runners.js';
import { ink, letters, shelter, light } from './street-art.js';
import { INTRO, FINISH, RUN, SPEED, height, travel, obstacle, clamp } from './race.js';

const heart=['..###..###..','.#####.####.','############','############','.##########.','..########..','...######...','....####....','.....##.....'];
export function hearts(p,lives) {
  for(let i=0;i<3;i++){
    const a=2+i*16;
    for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++) p.sprite(heart,{'#':ink},a+dx,2+dy);
    p.sprite(heart,{'#':i<lives?'#f5373e':'#62556d'},a,2);
    p.rect(i<lives?'#ffa28f':'#84738b',a+2,3,2);
    p.rect(i<lives?'#ffebc5':'#917786',a+1,4,2);
    p.rect(i<lives?'#ac2136':'#42344d',a+4,9,4);
  }
}

export function progress(p,time,start=INTRO,finish=FINISH,marker=busMarker){
  const n=Math.floor(103*clamp((time-start)/(finish-start)));
  const {rect:r}=p;
  r(ink,0,4,119,6);
  r('#544361',2,5,115,3);
  r('#ff9623',2,5,n+3,3);
  r('#fff283',2,5,n+3);
  for(let i=1;i<5;i++) r(ink,23*i,7,1,2);
  r(ink,115,1,2,11);
  for(let i=0;i<3;i++) for(let j=0;j<4;j++) r((i+j)%2?ink:light,116+2*j,1+2*i,2,2);
  marker(p,n);
}

function busMarker({rect:r},n){
  r(ink,n,2,11,9);
  r('#ed4536',n+1,3,9,6);
  r('#ffc763',n+1,7,9,1);
  r(light,n+2,4,3,2);
  r(light,n+6,4,3,2);
  for(const a of [1,8]) r(ink,n+a,11,2,1);
}

function pursuit(p,item,hero,g,t,until,offset){
  const turn=.68-until;
  const w=p.canvas.width;
  const run=Math.max(0,turn);
  const sprint=Math.max(w,350)*(run-.1*(1-Math.exp(-10*run)));
  const difference=turn<0 ? offset : 117+sprint;
  const riderX=hero+difference;
  const dogX=turn<0 ? -25+(hero+82)*clamp((turn+.72)/.72) : hero+57+sprint;
  if(dogX>w+30 || riderX>w+45 && turn<-.72) return;
  const y=g-15;
  p.ctx.save();
  p.ctx.translate(Math.round(riderX),y);
  p.ctx.scale(turn<0?1:-1,1);
  p.oval('#39263770',0,1,16,3);
  scooter(p,0,0,t,-1,item.look);
  p.ctx.restore();
  if(turn<-.72) return;
  p.ctx.save();
  p.ctx.translate(Math.round(dogX),y);
  p.ctx.scale(-1,1);
  p.oval('#39263770',0,1,15,3);
  dog(p,0,0,'run',t*1.35,0,'ginger',until);
  p.ctx.restore();
}

function obstacles(p,state,hero,g){
  const t=state.time;
  for(const item of state.obstacles){
    const {offset,crashed,air,until,fall,tilt}=obstacle(item,t);
    if(item.chase){
      pursuit(p,item,hero,g,t,until,offset);
      continue;
    }
    const bump=item.bumpedAt===null?0:clamp((t-item.bumpedAt)/.64);
    const x=Math.round(hero+offset+42*Math.sin(bump*Math.PI));
    const poolX=hero+until*SPEED;
    if(item.crash && poolX<p.canvas.width+30 && poolX>-36)
      puddle(p,poolX,g,t);
    if(x < -45 || x > p.canvas.width+45) continue;
    if(item.type==='pool'||item.type==='double'){
      if(item.type==='double'){
        puddle(p,x-19,g-1,t,16);
        puddle(p,x+19,g+1,t+1,16);
      } else puddle(p,x,g,t);
      continue;
    }
    const y=g-23*bump;
    const lift=32*Math.sin(bump*Math.PI);
    p.oval('#43244460',x-10,y+2,24,3);
    p.oval('#39263770',x,y+1,16,3);
    if(item.type==='ride') {
      p.ctx.save();
      p.ctx.translate(x,Math.round(y-air-lift));
      p.ctx.translate(12,-4);
      p.ctx.rotate(tilt+.45*Math.sin(bump*Math.PI));
      p.ctx.translate(-12,4);
      scooter(p,0,0,t,item.crash?fall:-1,item.look);
      p.ctx.restore();
      if(crashed) splash(p,poolX,g,fall);
      if(bump) splash(p,poolX,g,t-item.bumpedAt);
    } else dog(p,x,y,bump?'run':item.type,t,air+lift,item.look,until);
  }
}

export function makeScene(canvas,preview=false) {
  const city=town();
  let view,g,w,h;
  function fit(){
    const ratio=canvas.clientWidth/canvas.clientHeight;
    w=preview?302:Math.max(284,Math.round(270*ratio));
    h=preview?153:Math.round(w/ratio);
    g=preview?125:Math.round(h*(ratio<1?.67:.73));
    view=pixelCanvas(w,h,canvas);
  }
  fit();
  function draw(state){
    const t=state.time, scroll=travel(t), end=t-FINISH;
    const hero=preview?66:Math.round(w*.214);
    const p=view;
    city(p,g,scroll,t);
    const goal=Math.max(DOOR+4,hero+Math.min(w*.33,149));
    const stop=goal+(RUN*SPEED-scroll);
    if(t<8) {
      shelter(p,hero-22-scroll,g-9);
      const drive=Math.max(0,t-1.42)**2*39;
      bus(p,Math.min(hero+83,w-239)-scroll+drive,g-26,t<1.18,drive/11);
    }
    if(stop<w+210){
      const departure=state.lives?Math.max(0,end-2.65)**2*9:Math.max(0,end+.06)**2*59;
      const approach=Math.max(0,-end-1)**2*5;
      shelter(p,stop+39,g-9);
      bus(p,stop-DOOR+departure-approach,g-26,end>-.62&&end<(state.lives?2.36:-.08),
        (approach+departure)/11,!!state.lives&&end>1.86);
      if(!state.lives) puddle(p,stop,g,t);
    }
    obstacles(p,state,hero,g);

    const boarding=state.lives?clamp((end-1.04)/.84):0;
    const losing=!state.lives&&end>=.64;
    const arrival=state.lives?clamp(end/1.1):1-(1-clamp(end/1.1))**1.65;
    const x=hero-40*(1-clamp(t/2.5))+(goal-hero)*arrival;
    const y=g-height(state)-boarding*43;
    const since=t-(state.impact?.time??-10);
    if(boarding<.6){
      p.poly('#4124436e',[x-8,g,x+9,g,x-19,g+7,x-46,g+9,x-26,g+4]);
      if(t>3.5&&end<0&&y>=g-5)for(let i=0;i<9;i++){
        const f=(t*2.7+i*.26)%1;
        p.rect(i%2?'#ffcd5d':'#c05839',x-4-31*f,g-4*f*(1-f)*(5+i),3,2);
      }
    }
    if(losing) {
      p.oval('#34203b88',x,g+1,15,3);
      defeat(p,x,g,end);
      splash(p,x,g,end-2.03);
      if(end>2.18 && end<3.12){
        const radius=Math.round(5+18*(end-2.18));
        for(const side of [-1,1]) p.rect('#9df5ff',x+side*radius-3,g+3,6);
      }
    } else if(boarding<1) {
      const pose=t<2.86||end>0?'walk':state.action?.kind??'run';
      if(boarding<.6) p.oval('#34203b88',x,g+1,Math.round(14*(1-boarding)),3);
      if(since<.6 && Math.floor(since*12)%2) p.ctx.globalAlpha=.48;
      if(boarding>0){
        p.ctx.save();
        p.ctx.translate(x,y);
        const s=1-.32*boarding;
        p.ctx.scale(s,s);
        runner(p,0,0,t,pose);
        p.ctx.restore();
      } else runner(p,x,y,t,pose);
      p.ctx.globalAlpha=1;
      if(t>1.57&&t<2.91){
        p.oval(ink,x+12,g-60,8,10);
        p.oval('#ffea8b',x+12,g-60,7,9);
        letters(p,'!',x+7,g-67,ink,2);
      }
    }
    vignette(p,w,h);
    if(state.impact?.pool) splash(p,x,g,since);
    if(since<.22){
      p.rect('#ec202933',0,0,w,h);
      p.rect('#f54646',0,0,w,3);
      p.rect('#f54646',0,h-3,w,3);
    }
  }
  return {draw,fit};
}
