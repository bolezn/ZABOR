import { lifeguard } from './lifeguard.js';
import { seascape } from './lagoon.js';
import { vignette } from './light.js';
import { pixelCanvas } from './pixel.js';
import { makeBarrel } from './barrel.js';
import { runner,grip } from './hero.js';
import { splash } from './runners.js';
import { clamp } from './race.js';
import { departure } from './departure.js';
import { hazard,wake } from './marine.js';
import { island,ending } from './island.js';

const ease=f=>clamp(f)**2*(3-2*clamp(f));
const laneY=n=>(n-1)*60;

function lanes(p,w,t){
  const alpha=ease((t-11)/.7)*(1-ease((t-37)/.65));
  if(!alpha) return;
  p.ctx.globalAlpha=alpha;
  for(const y of [-30,30]){
    for(let x=0;x<w;x+=3){
      const dy=Math.sin(x*.078+t*6)*2+Math.sin(x*.026+t*3)*2;
      p.rect('#1c4c924d',x,y+dy,3,9);
      p.rect('#1872a1',x,y+dy+1,3,2);
      p.rect('#8fffe7',x,y+dy,3,2);
      if((x+t*64)%42<17) p.rect('#fffcd1',x,y+dy,3);
    }
  }
  p.ctx.globalAlpha=1;
}

export function makeScene(canvas,finale=ending){
  const barrel=makeBarrel();
  let w,h,p;
  function fit(){
    const ratio=canvas.clientWidth/canvas.clientHeight;
    w=Math.round(Math.max(340,300*ratio));
    h=Math.round(w/ratio);
    p=pixelCanvas(w,h,canvas);
  }
  fit();
  function draw(s){
    const t=s.time;
    const {ctx}=p;
    const anchor=Math.round(w*.24);
    const pan=ease((t-3.95)/3.45);
    const scroll=Math.max(0,Math.min(31,t-8))*87;
    const start=Math.max(w*.5,190);
    const camera=Math.round(-start+(335-anchor+start)*pan+scroll);
    const ground=Math.round(112*ease((t-4.45)/2.5));
    const shore=ease((t-35.9)/3.55);
    const beachX=Math.round(w+20-(w+20-w*.28)*shore);
    const landed=ease((t-38)/1.45);
    const x=Math.round(anchor+(w*.39-anchor)*landed);
    const y=Math.round(laneY(s.lane)+Math.sin(t*5)*2*clamp(t-8)*(1-landed)-27*Math.sin(Math.PI*landed));
    ctx.save();
    ctx.translate(0,Math.round(h*.57));
    seascape(p,w,h,t,-111+Math.round((1-pan)*117),scroll);
    if(camera<412){
      ctx.save();
      ctx.translate(-camera,-ground);
      departure(p,t);
      ctx.restore();
    }
    lifeguard(p,w,t);
    lanes(p,w,t);
    if(t>=35.9) island(p,beachX,w,t);
    const reach=w-anchor-36;
    function traffic(front){
      for(const obj of s.hazards){
        if((obj.lane>s.lane)!==front) continue;
        const dx=(obj.at-t)*obj.speed*reach;
        const recoil=obj.type==='shot'?34*clamp((obj.at-t)/(obj.at-obj.fire)):0;
        const px=anchor+dx-recoil;
        if(px>-80 && px<w+85) hazard(p,obj,px,laneY(obj.lane),t);
      }
    }
    traffic(false);
    const bx=t<8?335-camera:x,by=t<8?112-ground:y;
    const water=clamp((t-7.9)*3)*(1-landed);
    const rim=Math.round(by-34+10*water);
    if(water>.5) wake(p,bx-11,by,t,-1);
    p.oval('#31254666',bx,by,19,3);
    const visible=by-rim;
    ctx.drawImage(barrel,0,0,28,visible,bx-14,rim,28,visible);
    if(t>=6.9 && t<40.5){
      const f=clamp((t-6.9)/.85),out=clamp((t-39.8)/.7);
      const hx=bx-29*(1-f)+48*out;
      const feet=by-51*Math.sin(f*Math.PI)-56*Math.sin(out*Math.PI)
        -11*f*(1-out)*(1-water);
      ctx.save();
      if(f>.5&&out<.45){
        ctx.beginPath();
        ctx.rect(bx-35,rim-70,70,75);
        ctx.clip();
      }
      if(t-s.hurt<1.35&&Math.floor(t*12)%2) ctx.globalAlpha=.35;
      runner(p,hx,feet,f<1||out>0?t:0,f<1||out>0?'jump':'walk');
      ctx.restore();
    }
    if(t>7.72&&t<39.81)grip(p,bx,rim+4);
    if(water){
      p.rect('#27bcca',bx-14,by+1,29,2);
      p.rect('#cbfff0',bx-17,by,35,2);
      for(let j=0;j<20;j++){
        const f=(t*2.7+j*.17)%1;
        p.rect(j%3?'#aaf4ff':'#fff',bx+12-9*f+Math.sin(j)*4,by-f*(1-f)*(22+j),2,2);
      }
      for(let j=0;j<7;j++){
        p.rect(j%2?'#78343a88':'#ffb54188',bx-11+Math.sin(t*7+j)*5,by+j*2+3,18-j*2);
      }
    }
    splash(p,bx,by,t-8);
    splash(p,bx,by,t-39);
    splash(p,bx,by,t-s.hurt);
    if(t>=40.5) finale(p,x+48,w,t,s.lives>0);
    traffic(true);
    ctx.restore();
    vignette(p,w,h);
  }
  return {fit,draw};
}
