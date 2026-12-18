import { prickly,lounger,hammock } from './beachgoers.js';
import { pixelCanvas } from './pixel.js';
import { glow,vignette } from './light.js';
import { local } from './character.js';
import { fromBehind } from './hero.js';
import { dog } from './runners.js';
import { clamp } from './race.js';
import { walker,child,ball,swamp } from './pedestrians.js';
import { terrain,track } from './frontier.js';
import { cutscene } from './patrol.js';
import { BEGIN,course,lift } from './pursuit.js';

function gate(p,row,until,t,c,y,lane,size,scale,bumpedLane){
  if(row[0]==='h'){
    local(p,c,y);
    p.ctx.scale(scale,scale);
    hammock(p,t,row[1]==='h');
    p.ctx.restore();
    return;
  }
  const u=Math.sin(until*3.4);
  for(let i=0;i<3;i++){
    const type=row[i];
    if(type==='.'||type==='b')continue;
    local(p,c+(i-1)*lane*size,y);
    p.ctx.scale(scale,scale);
    p.oval('#5e283f80',-3,1,22,4);
    if(type==='d'){
      const bump=i===bumpedLane?clamp(-until/.51):0;
      const dir=i===0?-1:1;
      p.ctx.translate(dir*72*bump,-85*Math.sin(bump*Math.PI)-36*bump);
      p.ctx.rotate(dir*bump*4);
      p.ctx.scale(dir*1.35,1.35);
      dog(p,0,0,bump?'run':'sit',t,0,i===0?'gold':i===1?'ginger':'patched',until);
    }else if(type==='g')swamp(p,t);
    else if(type==='l')lounger(p,t);
    else if(type==='c')prickly(p);
    else if(type==='k')child(p,1-i,t,-u);
    else walker(p,'pqrs'.indexOf(type),t);
    p.ctx.restore();
  }
  if(row[1]==='b'){
    const x=c+u*(lane*size-12*scale);
    p.oval('#59264366',x,y,Math.round(10*scale),Math.round(3*scale));
    local(p,x,y-(44-13*u*u)*scale);
    p.ctx.scale(scale,scale);
    ball(p,0,0,t);
    p.ctx.restore();
  }
}

export function makeScene(canvas){
  let p,w,h,H,lane,c,land,beach,unit;
  function fit(){
    const ratio=canvas.clientWidth/canvas.clientHeight;
    w=Math.max(360,Math.round(340*ratio));
    h=Math.round(w/ratio);
    p=pixelCanvas(w,h,canvas);
    H=Math.round(.32*h);
    c=Math.round(w/2);
    lane=Math.min(w*.24,112);
    unit=lane/94;
    land=terrain(w,h,H,c,lane);
    beach=terrain(w,h,H,c,0);
  }
  fit();
  function draw(s){
    const t=s.time;
    const {ctx,rect:r}=p;
    ctx.drawImage(t<BEGIN||s.outcome?beach:land,0,0);
    if(t<BEGIN||s.outcome)cutscene(p,w,h,s);
    else{
      track(p,w,h,H,c,lane,t);
      const y=.74*h;
      for(let j=course.length-1;j>=0;j--){
        const [at,row]=course[j],z=at-t;
        if(z>5||z<-.51)continue;
        const size=1/(1+z*.91);
        ctx.globalAlpha=clamp((5-z)*1.6)*clamp((z+.51)*4);
        gate(p,row,z,t,c,H+(y-H)*size,lane,size,size*unit,s.bump?.at===at?s.bump.lane:-1);
      }
      ctx.globalAlpha=1;
      const x=c+(s.lane-1)*lane,jump=lift(s);
      local(p,x,y);
      ctx.scale(unit,unit);
      p.oval('#5b203c80',-3,1,Math.round(21-7*jump),5);
      for(let i=0;i<15;i++){
        const f=(t*2.7+i*.23)%1;
        r(i%2?'#ffe098':'#ad5042',Math.sin(i*17)*(7+f*16),f*31,3,2);
      }
      if(t-s.hurt<.85&&Math.sin(t*35)>0)ctx.globalAlpha=.5;
      fromBehind(p,0,-63*jump,t,s.action,s.target-s.lane);
      ctx.restore();
      if(t<6||t-s.hurt<1.6){
        for(const d of [-1,1]){
          const pulse=Math.sin(t*19)*d;
          if(pulse>0)glow(p,c+d*w*.27,h,120,d===1?'#ff243cc4':'#254affbf');
        }
      }
      if(t-s.hurt<.27)r('#ef224632',0,0,w,h);
    }
    vignette(p,w,h);
    const fade=s.outcome?1-(t-s.ended)*4:1-Math.abs(t-BEGIN)*4;
    if(fade>0){
      ctx.globalAlpha=fade;
      r('#fff1cd',0,0,w,h);
      ctx.globalAlpha=1;
    }
  }
  return {draw,fit};
}
