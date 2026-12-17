import { pixelCanvas,randomSource } from './pixel.js';
import { seascape } from './ocean.js';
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
    palm(p,380+i*137,-47,.63+(i%3)*.14,t);
  }
  for(let i=0;i<165;i++){
    const x=399+i*109%806,y=i*31%107-53;
    r(i%2?'#ecad62':light,x,y,2+i%4);
  }
  r('#af7857',375,-12,790,56);
  r('#514553',375,-10,790,50);
  r('#7b7370',375,-9,790,45);
  for(const a of [-7,33]) r(light,375,a,790,2);
  for(let i=0;i<20;i++)r('#ffe8ac',386+i*39,15,20,2);
  for(let i=0;i<6;i++)r(light,382+i*7,-2,4,30);
  for(const x of [414,680,952]){
    l(ink,x,-14,x,-71,3);
    r('#fff4c4',x,-72,3,3);
    for(let i=0;i<6;i++)r(i%2?light:'#e53532',x+2+i*6,-68+Math.sin(t*7+i*.6)*2,6,13-i);
  }
  const px=514+taxi;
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

function clouds(p,w,h,t){
  const {oval:o,rect:r,ctx}=p;
  for(let i=0;i<10;i++){
    const x=(i*173+43)%w+Math.sin(t*.25+i)*15;
    const y=wrap(i*119+t*(62+i%4*10),h+180)-90;
    ctx.globalAlpha=.35;
    for(let j=0;j<7;j++){
      const dx=x+(j-3)*14,dy=y+Math.sin(i*7+j)*6;
      const radius=7+Math.round(Math.sin(j*Math.PI/6)*19)+i%4;
      o('#245d9344',dx+9,dy+24,radius+4,radius-3);
      o('#abdfef',dx,dy,radius,radius-4);
      o('#ffffff',dx,dy-4,radius-1,radius-7);
      r('#f2ffff',dx-10,dy-radius+5,21,2);
    }
    ctx.globalAlpha=1;
  }
}

function atoll(p,x,y,n){
  local(p,x,y);
  const {oval:o,rect:r,line:l,ctx}=p;
  const rand=randomSource(n*317+23);
  const scale=.62+n*.15;
  ctx.scale(scale,scale);
  const reef=Array.from({length:7},(_,i)=>[rand(29)-14,i*14,9+rand(14)]);
  for(const [color,size] of [['#1196b6',18],['#32cecb',10],['#c6fff0',4],['#ffda88',2],['#61aa50',-3],['#268068',-6]]){
    for(const [a,b,z] of reef)o(color,a,b,z+size,z+size);
  }
  for(const [a,b] of reef){
    for(let j=0;j<5;j++){
      const dx=a+rand(17)-8,dy=b+rand(17)-8;
      o('#145852',dx,dy,6,6);
      o('#379654',dx-2,dy-2,5,5);
      r('#a3cd52',dx-4,dy-5,6,2);
    }
    for(let j=0;j<6;j++){
      const angle=j*1.047;
      l(j%2?'#164e40':'#94ca42',a,b,a+9*Math.cos(angle),b+9*Math.sin(angle),2);
    }
  }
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
    const y=road-40-x%16;
    r('#225848',x+4,y+5,31,26);
    r('#fff2bc',x,y,30,24);
    r('#bc4530',x-1,y-1,32,21);
    r('#fa7441',x-1,y-1,32,10);
    l('#ffbb7a',x,y+8,x+29,y+8);
    r(ink,x+12,y+20,6,4);
    for(let i=1;i<6;i++)r('#8f3731',x+i*5,y,1,18);
    r('#6c3134',x+18,y+3,7,5);
    r('#fff5cc',x+19,y+3,5,3);
  }
}

function ocean(p,w,h,t,alive,islets){
  const {rect:r}=p;
  r('#14699f',0,0,w,h);
  for(let i=0;i<12;i++){
    const y=wrap(i*121+t*41,h+110)-90;
    for(let x=0;x<w;x+=9){
      r(i%2?'#158bc044':'#12499033',x,y+Math.sin(x*.04+i)*9,9,47+i*3);
    }
  }
  for(let i=0;i<w*.65;i++){
    const x=wrap(i*157.3+Math.sin(t*2+i)*3,w);
    const y=wrap(i*179.1+t*54,h+15)-8;
    r(i%3?'#88edea55':'#0a497d77',x,y,4+i%12,2);
    if(i%5===0)r('#c6ffff99',x+3,y-1,4);
  }
  for(let i=0;i<5;i++){
    const x=w*.5+(i%2?1:-1)*(.33+(i%3)*.053)*w;
    const y=wrap(t*54+251*i,h+460)-222;
    p.ctx.drawImage(islets[i],Math.round(x)-80,Math.round(y)-60);
  }
  if(t>IMPACT&&alive) coast(p,w,(h*.56+60)*ease((t-IMPACT)/4.3)-60);
  clouds(p,w,h,t);
}

function smoke(p,x,y,t,scale){
  for(let i=0;i<25;i++){
    const a=wrap(i/25+t*1.36,1);
    const radius=Math.round((4+9*a)*scale);
    p.oval(i%2?'#32243899':'#503b4a99',x+Math.sin(i*9)*7*a,y+a*106*scale,radius,radius);
    if(a<.22)p.oval(i%2?'#f95026':'#ffc341',x,y+a*75*scale,3,4);
  }
}

function battle(p,w,h,s,islets){
  const t=s.time;
  ocean(p,w,h,t,s.lives,islets);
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
    target(p,obj,x(obj.lane),y,t);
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
    o('#17365766',px+10,py+20,Math.round(32*scale),Math.round(10*scale));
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
  const islets=Array.from({length:5},(_,i)=>{
    const map=pixelCanvas(160,230);
    atoll(map,80,60,i);
    return map.canvas;
  });
  let p,w,h;
  function fit(){
    const ratio=canvas.clientWidth/canvas.clientHeight;
    w=Math.round(Math.max(310,420*ratio));
    h=Math.round(w/ratio);
    p=pixelCanvas(w,h,canvas);
  }
  fit();
  function draw(s){
    const t=s.time;
    if(t<BEGIN) takeoff(p,w,h,t);
    else battle(p,w,h,s,islets);
    const fog=clamp(1-Math.abs(t-BEGIN)/.48);
    if(fog){
      p.ctx.globalAlpha=fog;
      p.rect('#e8fff9',0,0,w,h);
      p.ctx.globalAlpha=1;
    }
  }
  return {draw,fit};
}
