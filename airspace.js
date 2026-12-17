import { aerialView } from './reefs.js';
import { glow,glint,vignette,wash } from './light.js';
import { pixelCanvas,randomSource } from './pixel.js';
import { seascape } from './lagoon.js';
import { island,palm } from './island.js';
import { runner } from './hero.js';
import { local } from './character.js';
import { ink,light,letters } from './street-art.js';
import { sidePlane,plane,missile,target,blast } from './aircraft.js';
import { clamp } from './race.js';
import { BEGIN,FINISH,IMPACT,RELOAD } from './flight.js';

const ease=x=>clamp(x)**2*(3-2*clamp(x));
const wrap=(x,n)=>(x%n+n)%n;

function takeoff(p,w,h,t){
  const {ctx,oval:o,rect:r,line:l}=p;
  const walk=clamp((t-.85)/2.85);
  const board=clamp((t-3.7)/.7);
  const run=Math.max(0,t-4.45);
  const taxi=run*run*88;
  const rise=Math.max(0,t-5.45);
  const camera=141-w*.36+walk*350+taxi-35*rise;
  const lift=65*rise**1.5;
  ctx.save();
  ctx.translate(0,Math.round(h*.58+lift*.56));
  seascape(p,w,h,t,-106,camera);
  local(p,-camera,0);
  island(p,0,840,t);
  for(let i=0;i<8;i++){
    const x=360+i*137;
    if(x-camera<-105||x-camera>w+100)continue;
    o('#75372f44',x-17,-41,39,7);
    palm(p,x,-47,.63+(i%3)*.14,t);
  }
  for(let i=0;i<165;i++){
    const x=399+i*109%806,y=i*31%107-53;
    r(i%2?'#ecad62':light,x,y,2+i%4);
  }
  r('#af7857',375,-12,790,56);
  r('#514553',375,-10,790,50);
  wash(p,375,-9,790,45,['#75656a','#534e62','#686477','#86737a']);
  for(let j=0;j<560;j++){
    const a=375+j*131%784,b=-9+j*53%44;
    r(j%3?'#41375055':'#f0c69166',a,b,j%9+1);
  }
  for(let j=0;j<15;j++){
    r('#35294a88',375+55*j,-9,1,44);
    r('#fbaf3f',376+55*j,39,5,3);
    r('#fff4ab',377+55*j,39,3);
  }
  for(let j=0;j<9;j++){
    const x=448+j*82;
    r(ink,x,-22,4,10);
    r('#ffe964',x-2,-23,8,4);
    glow(p,x+2,-21,14,'#ffab239f');
  }
  for(const dx of [0,428]){
    const x=569+dx;
    r('#34324a',x,-53,93,40);
    r('#afa09a',x+2,-50,89,37);
    r('#3a4056',x+15,-45,60,32);
    for(let j=0;j<7;j++){
      r('#67748a',x+17,-43+4*j,56,2);
      r('#fca544',x+4+j*12,-50,6,2);
    }
    p.poly('#8f3541',[x-6,-50,x+17,-66,x+72,-66,x+99,-50]);
    r('#eb6542',x-6,-53,105,4);
    r('#ffce76',x+15,-66,60,2);
    r(ink,x+76,-98,2,37);
    r('#ed3344',x+74,-98,6,4);
    if(Math.sin(t*6)>.3)glow(p,x+77,-96,13,'#ff4549e9');
  }
  for(const a of [-7,33]) r(light,375,a,790,2);
  for(let i=0;i<20;i++)r('#ffe8ac',386+i*39,15,20,2);
  for(let i=0;i<6;i++)r(light,382+i*7,-2,4,30);
  for(const x of [414,680,952]){
    l(ink,x,-14,x,-71,3);
    r('#fff4c4',x,-72,3,3);
    for(let i=0;i<6;i++)r(i%2?light:'#e53532',x+2+i*6,-68+Math.sin(t*7+i*.6)*2,6,13-i);
  }
  const px=514+taxi;
  if(run>0&&rise<.6)for(let i=0;i<18;i++){
    const f=wrap(i*.179+t*1.6,1);
    o('#ffd09964',px-34-112*f,15-Math.sin(i)*f*17,Math.round(f*14),Math.round(f*6));
  }
  o('#33203970',px,19,Math.max(3,67-Math.round(lift*.27)),6);
  local(p,px,-12-lift);
  ctx.rotate(-clamp(rise*1.7)*.34);
  sidePlane(p,0,0,t,1-ease((rise-.12)/.62),board>=1);
  ctx.restore();
  if(board<1){
    const f=clamp(t/.85);
    const x=141+344*walk+46*board;
    const y=-36+54*f-41*board-29*Math.sin(board*Math.PI);
    local(p,x,y);
    ctx.scale(.48+.52*f,.48+.52*f);
    runner(p,0,0,t,board?'jump':'walk');
    r(ink,7,-28,16,11);
    r(light,8,-27,14,9);
    r('#138170',8,-27,14,3);
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

function coast(p,w,edge){
  const {rect:r,oval:o,line:l}=p;
  const bank=x=>edge+12*Math.sin(x*.038)+19*Math.sin(x*.015);
  for(let x=0;x<w;x+=3){
    const y=bank(x);
    for(const [offset,c] of [[47,'#10a7ba'],[29,'#39d2c3'],[15,'#99f6d8'],[6,'#fff7de'],[1,'#e7aa56'],[-4,'#ffe091'],[-32,'#81b84a'],[-42,'#438e55']]){
      if(y+offset>0) r(c,x,0,3,y+offset);
    }
  }
  for(let x=0;x<w;x+=9){
    const y=bank(x);
    r(light,x,y+11+x%14,5);
    r('#e9b46b',x,y-8-x%15,3,2);
    const a=y-32-x%19;
    o('#287051',x,a,8,7);
    o('#4ca240',x-2,a-2,6,5);
    r('#a3d355',x-4,a-5,6,2);
  }
  for(let i=0;i<w;i++){
    const y=bank(i);
    if(i%3===0)r('#c99145',i,y-22+i%17,3);
    if(i%7===0)r('#ffffff',i,y+15+Math.sin(i)*6,6,2);
    if(i%73===0){
      const v=y-13;
      o('#99553066',i+4,v+4,7,5);
      o('#ffe6a9',i,v,6,6);
      for(let j=0;j<3;j++){
        const angle=j*2.094;
        p.poly(i%2?'#ff643c':'#167dae',[i,v,i+Math.cos(angle)*6,v+Math.sin(angle)*6,i+Math.cos(angle+1)*6,v+Math.sin(angle+1)*6]);
      }
    }
  }
  const road=Math.round(edge-97);
  r('#e8bf82',0,road-9,w,18);
  r('#74646b',0,road-7,w,14);
  for(let x=0;x<w;x+=20) r(light,x,road,9);
  const rand=randomSource(480);
  for(let i=0;i<w/3;i++){
    const x=rand(w),y=road-13-rand(140);
    o('#2b7350',x,y,7,6);
    o('#67ab46',x-2,y-2,6,5);
    r('#acce44',x-3,y-5,4,2);
  }
  for(let x=8;x<w;x+=46){
    if(rand(5)===0) continue;
    const y=road-40-rand(36);
    r('#225848',x+4,y+5,31,26);
    r('#fff2bc',x,y,30,24);
    r(x%3?'#ae4135':'#3e5b7c',x-1,y-1,32,21);
    r(x%3?'#fa7441':'#7598b0',x-1,y-1,32,10);
    l('#ffbb7a',x,y+8,x+29,y+8);
    r(ink,x+12,y+20,6,4);
    for(let i=1;i<6;i++)r('#51233877',x+i*5,y,1,18);
    r('#6c3134',x+18,y+3,7,5);
    r('#fff5cc',x+19,y+3,5,3);
  }
}

function smoke(p,x,y,t,scale){
  for(let i=0;i<25;i++){
    const a=wrap(i/25+t*1.36,1);
    const radius=Math.round((4+9*a)*scale);
    p.oval(i%2?'#32243899':'#503b4a99',x+Math.sin(i*9)*7*a,y+a*106*scale,radius,radius);
    if(a<.22)p.oval(i%2?'#f95026':'#ffc341',x,y+a*75*scale,3,4);
  }
}

function battle(p,w,h,s,view){
  const t=s.time;
  view.ocean(p,t);
  if(t>IMPACT&&s.lives) coast(p,w,(h*.56+60)*ease((t-IMPACT)/4.3)-60);
  view.mist(p,t);
  const {ctx,rect:r,oval:o}=p;
  const gap=Math.min(w*.3,150);
  const base=h*.718;
  const x=lane=>Math.round(w*.5+(lane-1)*gap);
  const descent=ease((t-IMPACT)/4.2);
  const px=x(s.lane)+Math.sin(descent*8)*descent*22;
  const py=base+Math.sin(t*4)*2+descent*h*.07;
  const scale=1-descent*.68;
  if(t<FINISH){
    for(const d of [-1,1]){
      const a=w/2+d*gap*.5;
      r('#68dff523',a-1,0,3,h);
      for(let y=(t*95)%24-24;y<h;y+=24)r('#b9fbff7a',a,y,2,10);
    }
  }
  for(const obj of s.targets){
    const y=base*(1-(obj.at-t)*obj.speed);
    if(!obj.hp||y< -58||y>h+60) continue;
    const u=x(obj.lane);
    o('#11224e59',u+8,y+18,obj.kind==='missile'?9:22,6);
    target(p,obj,u,y,t);
    if(obj.kind!=='eagle'&&obj.hp<3){
      for(let j=0;j<3;j++){
        r(ink,x(obj.lane)-10+j*7,y-29,7,5);
        r(j<obj.hp?'#ffbf35':'#513444',x(obj.lane)-9+j*7,y-28,5,3);
      }
    }
  }
  for(const shot of s.shots){
    const y=base*(1-shot.y);
    for(const d of [-1,1]){
      const u=x(shot.lane)+d*(15-10*clamp(shot.y*3));
      glow(p,u,y+8,12,'#ffb32687',1.7);
      r('#ff7327',u-2,y,5,14);
      r('#ffeb56',u-1,y,3,11);
      r('#ffffff',u,y,1,7);
    }
  }
  for(const e of s.effects) blast(p,x(e.lane),base*(1-e.y)+35*(t-e.at),t-e.at,1,e.kind==='eagle');
  const age=t-IMPACT;
  if(t>=BEGIN && t<FINISH && !s.ammo){
    r(ink,px-23,py+34,46,6);
    r('#ffce4d',px-21,py+36,42*clamp(1-(s.reload-t)/RELOAD),2);
  }
  if(age<0||s.lives){
    if(age<0){
      for(const d of [-1,1]){
        for(let i=0;i<15;i++){
          const f=i/15;
          const wing=37*Math.cos(s.angle)+Math.sin(i+t*20)*1.5;
          const drift=s.turn?s.turn.dir*f*45:0;
          r(i<4?'#d1ffffa8':'#dfffff4d',px+d*(wing+f*7)-drift,py+10+i*5,1+Math.round(i/7),4);
        }
      }
    }
    o('#0a194c77',px+11,py+21,Math.round(36*scale),Math.round(8*scale));
    o('#0a194c77',px+11,py+22,Math.round(7*scale),Math.round(25*scale));
    if(t-s.fired<.095)glow(p,px,py-16,46,'#ffb7378e',.7);
    if(age>0)glow(p,px,py+24*scale,32*scale,'#ff742ad2');

    if(age>=0||!s.lives) smoke(p,px,py+13*scale,t,scale);
    local(p,px,py);
    ctx.scale(scale,scale);
    ctx.rotate(.3*Math.sin(descent*10)*descent);
    if(t-s.hurt<1.15 && Math.sin(t*32)>0) ctx.globalAlpha=.52;
    plane(p,0,0,t,s.angle,t-s.fired<.095,age>=0);
    ctx.restore();
  }
  if(t>=FINISH&&age<0){
    const f=ease((t-FINISH)/1.8);
    missile(p,px,h+48+(py+(s.lives?37:16)-h-48)*f,t,true);
    if(f<.6){
      r(ink,px-9,py+40,19,20);
      letters(p,'!',px-5,py+43,'#ffb13a',2);
    }
  }
  if(age>=0){
    blast(p,px,base+15,age,s.lives?1:2.6);
    if(s.lives){
      local(p,px+age*62,base+24+age*124);
      ctx.rotate(age*10);
      r(ink,-14,-4,28,8);
      r('#e83531',-12,-3,24,5);
      r(light,-10,-2,4,4);
      ctx.restore();
    }else{
      for(let i=0;i<12;i++){
        const a=i*2.4;
        const u=px+Math.cos(a)*age*54;
        const v=base+Math.sin(a)*age*64+age*age*42;
        blast(p,u,v,age-i*.125,.95);
        if(age<2.8)r(i%2?ink:'#f24f29',u,v,9,6);
      }
    }
  }
}

export function makeScene(canvas){
  let p,w,h,view;
  function fit(){
    const ratio=canvas.clientWidth/canvas.clientHeight;
    const width=Math.round(Math.max(310,420*ratio));
    if(w===width && h===Math.round(w/ratio)) return;
    w=width;
    h=Math.round(w/ratio);
    p=pixelCanvas(w,h,canvas);
    view=aerialView(w,h);
  }
  fit();
  function draw(s){
    const t=s.time;
    if(t<BEGIN) takeoff(p,w,h,t);
    else battle(p,w,h,s,view);
    vignette(p,w,h);
    const fog=clamp(1-Math.abs(t-BEGIN)/.48);
    if(fog){
      p.ctx.globalAlpha=fog;
      p.rect('#e8fff9',0,0,w,h);
      p.ctx.globalAlpha=1;
    }
  }
  return {draw,fit};
}
