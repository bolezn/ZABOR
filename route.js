import { pixelCanvas } from './pixel.js';
import { town } from './town.js';
import { runner, dog, scooter, puddle, splash } from './runners.js';
import { ink, letters, shelter, bus, DOOR, light } from './street-art.js';
import { INTRO, FINISH, RUN, SPEED, height, travel, obstacle, clamp } from './race.js';

const arrow=['....##....','...####...','..######..','.########.','##########','...####...','...####...','...####...'];

function hint(p,x,y,down,t,until) {
  const shape=down?[...arrow].reverse():arrow;
  const scale=until<=.62?2:1;
  const a=Math.round(x)-5*scale,b=Math.round(y)+Math.round(Math.sin(t*8)*1.5)-8*(scale-1);
  for(let i=-scale;i<=scale;i+=scale) for(let j=-scale;j<=scale;j+=scale)
    p.sprite(shape,{'#':ink},a+i,b+j,scale);
  p.sprite(shape,{'#':down?'#6ef9ff':'#ffdf40'},a,b,scale);
}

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

export function progress(p,time){
  const n=Math.floor(103*clamp((time-INTRO)/RUN));
  const {rect:r}=p;
  r(ink,0,4,119,6);
  r('#4d3e59',2,6,115,2);
  r('#ffd453',2,6,n+3,2);
  r(ink,115,1,2,11);
  for(let i=0;i<3;i++) for(let j=0;j<4;j++) r((i+j)%2?ink:light,116+2*j,1+2*i,2,2);
  r(ink,n,2,11,9);
  r('#ed4536',n+1,3,9,6);
  r('#ffc763',n+1,7,9,1);
  r(light,n+2,4,3,2);
  r(light,n+6,4,3,2);
  for(const a of [1,8]) r(ink,n+a,11,2,1);
}

function obstacles(p,state,hero,g,preview){
  const t=state.time;
  for(const item of state.obstacles){
    const {offset,crashed,air,until,fall}=obstacle(item,t);
    const x=Math.round(hero+offset);
    const poolX=hero+until*SPEED;
    if(item.crash && poolX<p.canvas.width+30 && poolX>-36)
      puddle(p,poolX,g,t);
    if(x < -45 || x > p.canvas.width+45) continue;
    if(item.type!=='pool') p.oval('#39263770',x,g+1,16,3);
    if(item.type==='pool') puddle(p,x,g,t);
    else if(item.type==='ride') {
      scooter(p,x,g,t,item.crash?fall:-1);
      if(crashed) splash(p,x,g,fall);
    } else dog(p,x,g,item.type,t,air);
    if(!preview && until<1.6 && until>.15){
      const down=item.type==='leap';
      const h=down?39+air:item.type==='ride'&&!crashed?64:item.type==='pool'?22:41;
      hint(p,x,g-h,down,t,until);
    }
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
    const goal=hero+Math.min(w*.33,149);
    const stop=goal+(RUN*SPEED-scroll);
    if(t<8) {
      shelter(p,hero-22-scroll,g-9);
      const drive=Math.max(0,t-1.42)**2*39;
      bus(p,hero+83-scroll+drive,g-26,t<1.18,drive/11);
    }
    if(stop<w+210){
      const departure=state.lives?Math.max(0,end-2.65)**2*9:Math.max(0,end+.06)**2*59;
      const approach=Math.max(0,-end-1)**2*5;
      shelter(p,stop+39,g-9);
      bus(p,stop-DOOR+departure-approach,g-26,end>-.62&&end<(state.lives?2.36:-.08),
        (approach+departure)/11,!!state.lives&&end>1.86);
      if(!state.lives) puddle(p,stop,g,t);
    }
    obstacles(p,state,hero,g,preview);

    const boarding=state.lives?clamp((end-1.04)/.84):0;
    const knee=!state.lives&&end>1.1;
    const x=hero-40*(1-clamp(t/2.5))+(goal-hero)*clamp(end/1.1);
    const y=g-height(state)-boarding*43;
    const since=t-(state.impact?.time??-10);
    if(boarding<1) {
      const pose=knee?'kneel':t<2.86||end>0?'walk':state.action?.kind??'run';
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
    if(knee) splash(p,x,g,end-1.1);
    if(state.impact?.pool) splash(p,x,g,since);
    if(since<.22){
      p.rect('#ec202933',0,0,w,h);
      p.rect('#f54646',0,0,w,3);
      p.rect('#f54646',0,h-3,w,3);
    }
  }
  return {draw,fit};
}
