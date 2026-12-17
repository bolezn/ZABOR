import { pixelCanvas } from './pixel.js';
import { makeBarrel } from './barrel.js';
import { runner } from './hero.js';
import { splash } from './runners.js';
import { clamp } from './race.js';
import { departure } from './departure.js';
import { hazard,wake } from './marine.js';
import { island,ending } from './island.js';

const ease=f=>clamp(f)**2*(3-2*clamp(f));
const laneY=n=>(n-1)*60;

function seascape(p,w,h,t,horizon,scroll){
  const {rect:r,oval:o,line:l,poly:q}=p;
  const sun=Math.round(w*.69);
  r('#388dd2',0,-h,w,h*2);
  const sky=['#51afde','#7fd9ec','#9de5ec','#ffe599','#ffb478'];
  sky.forEach((c,i)=>r(c,0,horizon-106+i*22,w,106-i*22));
  o('#ffed9f',sun,horizon-24,22,22);
  o('#fffbd1',sun,horizon-24,18,18);
  for(let i=0;i<9;i++){
    const x=((i+1)*137+scroll*-.07+t*2+w*3)%(w+130)-65;
    const y=horizon-22-i*37%150;
    r('#fff3c7',x-24,y,67,3);
    o('#fff7dc',x,y-3,16,6);
    o('#fff7dc',x+14,y-7,12,10);
    r('#ffccac',x-12,y+2,49,2);
  }
  for(let j=0;j<2;j++) for(let i=-1;i<w/140+2;i++){
    const x=i*140-(scroll*(.1+j*.05))%140;
    const y=horizon+3+j*4;
    q(j?'#208895':'#6987a5',[x-9,y,x+13,y-8,x+28,y-7,x+47,y-23+j*7,x+56,y-21+j*6,x+86,y-5,x+126,y-7,x+154,y]);
  }
  for(let i=0;i<4;i++){
    const x=(t*12+i*25)%(w+60)-20,y=horizon-38+Math.sin(i*17)*11;
    const flap=Math.sin(t*5+i)*3;
    for(const d of [-1,1]) l('#274265',x,y,x+5*d,y-2+flap);
  }
  r('#146596',0,horizon+6,w,h*2);
  for(const [dy,c] of [[6,'#89eee1'],[10,'#4bd5ce'],[21,'#2cbec5'],[46,'#18a5bf'],[85,'#168ebb'],[145,'#1579aa'],[202,'#146596']]){
    r(c,0,horizon+dy,w,h*2);
  }
  for(let i=0;i<w*1.1;i++){
    const y=i*73%h;
    const x=(i*109.3-scroll*(.3+y/h)+w*10)%(w+32)-16;
    r(i%3?'#a1ffed55':'#194a8544',x,horizon+9+y,4+i%17,1+i%2);
  }
  for(let i=0;i<w/12;i++){
    const x=(i*127-scroll+w*12)%(w+50)-25;
    const y=horizon+28+i*53%Math.max(160,h-50);
    const crest=Math.sin(t*3+i*7);
    r('#164f9655',x,y+3,23,2);
    r('#8cfff577',x+3,y+1,14);
    if(crest>.1){
      r('#adffef',x+6,y,8);
      r('#f2fff8',x+9,y-1,4);
    }
  }
  for(let i=0;i<64;i++){
    const y=i*31%93;
    r('#ffffbd90',sun+Math.sin(i*65+t*2)*(9+y*.33),horizon+7+y,2+i%13);
  }
}

function lanes(p,w,t){
  const alpha=ease((t-11)/.7)*(1-ease((t-37)/.65));
  if(!alpha) return;
  p.ctx.globalAlpha=alpha;
  for(const y of [-30,30]){
    for(let x=0;x<w;x+=3){
      const dy=Math.sin(x*.078+t*6)*2+Math.sin(x*.026+t*3)*2;
      p.rect('#155881',x,y+dy+1,3,2);
      p.rect('#8fffe7',x,y+dy,3,2);
      if((x+t*64)%42<17) p.rect('#fffcd1',x,y+dy,3);
    }
  }
  p.ctx.globalAlpha=1;
}

export function makeScene(canvas){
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
    const camera=Math.round(-w*.5+(335-anchor+w*.5)*pan+scroll);
    const ground=Math.round(112*ease((t-4.45)/2.5));
    const shore=ease((t-35.9)/3.55);
    const beachX=Math.round(w+20-(w+20-w*.28)*shore);
    const landed=ease((t-38)/1.45);
    const x=Math.round(anchor+(w*.39-anchor)*landed);
    const y=Math.round(laneY(s.lane)+Math.sin(t*5)*2*clamp(t-8)*(1-landed)-27*Math.sin(Math.PI*landed));
    ctx.save();
    ctx.translate(0,Math.round(h*.57));
    seascape(p,w,h,t,-111+Math.round((1-pan)*117),scroll);
    if(camera<365){
      ctx.save();
      ctx.translate(-camera,-ground);
      departure(p,t);
      ctx.restore();
    }
    lanes(p,w,t);
    if(t>=35.9) island(p,beachX,w,t);
    const reach=Math.min(355,w-anchor-36);
    function traffic(front){
      for(const obj of s.hazards){
        if((obj.lane>s.lane)!==front) continue;
        const dx=(obj.at-t)*obj.speed*reach;
        const recoil=obj.type==='shot'?34*clamp((obj.at-t)/(obj.at-obj.fire)):0;
        const px=anchor+dx-recoil;
        if(px>-80 && px<w+55 && t>11) hazard(p,obj,px,laneY(obj.lane),t);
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
    if(water){
      p.rect('#27bcca',bx-14,by+1,29,2);
      p.rect('#cbfff0',bx-17,by,35,2);
    }
    splash(p,bx,by,t-8);
    splash(p,bx,by,t-39);
    splash(p,bx,by,t-s.hurt);
    if(t>=40.5) ending(p,x+48,w,t,s.lives>0);
    traffic(true);
    ctx.restore();
  }
  return {fit,draw};
}
