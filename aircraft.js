import {face as pilot} from './slet.js';
import { glow,glint } from './light.js';
import { ink,light,letters } from './street-art.js';
import { local } from './character.js';

const red='#e43a34',dark='#942335',gold='#ffbd30',blue='#345174',silver='#a7c7cf';

export function sidePlane(p,x,y,t,gear,occupied){
  local(p,x,y);
  const {rect:r,oval:o,poly:q,line:l,ctx}=p;
  if(gear>0){
    for(const a of [-48,24]){
      const foot=Math.round(9+15*gear);
      l(ink,a,0,a-6,foot,4);
      o(ink,a-5,foot,6,6);
      o(silver,a-5,foot,3,3);
    }
  }
  q(ink,[-73,1,-82,-36,-66,-36,-45,-7,4,-12,8,-26,31,-26,45,-14,64,-12,69,7,48,16,6,16]);
  q(red,[-71,0,-79,-34,-68,-34,-49,-6,-43,3]);
  r(gold,-76,-30,10,5);
  q(blue,[5,-12,10,-24,30,-24,43,-11]);
  q('#61c3d6',[26,-23,30,-23,40,-13,28,-13]);
  if(occupied){
    local(p,18,-13);
    ctx.scale(.54,.54);
    pilot(p,0,0);
    ctx.restore();
  }
  q(red,[-72,-3,44,-12,61,-10,62,7,47,14,7,14,-72,1]);
  q(dark,[-50,2,54,4,50,12,5,14]);
  q(light,[-68,-2,49,-7,52,-1,-50,3]);
  r(ink,46,-12,16,23);
  r(gold,48,-10,11,19);
  r('#fff4ab',48,-9,10,4);
  r(blue,62,-4,10,7);
  const blade=occupied?Math.cos(t*63)*31:29;
  l(ink,68,-blade,68,blade,3);
  if(occupied)o('#fff9dc59',69,0,4,33);
  o(red,71,0,5,4);
  q(ink,[-7,1,32,1,0,16,-42,16]);
  q(red,[-6,3,24,3,0,13,-34,13]);
  r(light,-16,8,7,5);
  r(gold,-24,11,7,2);
  r(ink,-8,4,37,5);
  r('#8195a9',-7,5,32,2);
  r(ink,-84,-4,39,5);
  r(red,-82,-3,35,2);
  r('#fff2be',-44,-3,15,7);
  r(ink,-44,-4,15);
  letters(p,'34',-42,-3,ink);
  for(let i=0;i<5;i++){
    r('#ff9565',-29+12*i,-6-i,7);
    r('#651c35',-10+i*7,12,4,2);
    r('#394258',49+i*2,-4,1,7);
  }
  r(light,3,-12,40);
  r('#ee5439',-65,-6,9,2);
  r('#ffe559',-81,-4,14);
  r('#fff0ad',-7,5,21);
  r('#4496b6',10,-23,18,3);
  r('#f6fdce',15,-23,11);
  if(occupied)glint(p,29,-20,2);
  ctx.restore();
}

export function plane(p,x,y,t,angle,firing,damaged=false){
  local(p,x,y);
  const {rect:r,oval:o,poly:q,ctx}=p;
  const c=Math.cos(angle),s=Math.sin(angle);
  const top=c>=0;
  function wing(d){
    ctx.save();
    const span=d*c;
    ctx.transform(span,-d*s*.14,0,1,0,0);
    q(ink,[2,-13,33,-7,40,-3,40,9,36,11,5,6]);
    q(top?red:dark,[4,-11,32,-5,38,-2,38,8,35,9,4,4]);
    q(top?'#ff8b49':'#bc4343',[4,-11,32,-5,37,-2,4,-8]);
    r(light,28,-4,4,12);
    r(gold,33,-3,3,11);
    r('#912438',20,4,17,3);
    r('#ff9a4f',20,4,16);
    r(light,36,-2,2,5);
    r('#a62232',24,-6,1,10);
    for(let i=0;i<3;i++)r('#ffba6c',22+6*i,-3,2);
    r(ink,13,-16,5,15);
    r(silver,14,-15,2,13);
    r(ink,11,-10,9,16);
    r(blue,12,-8,7,12);
    r(silver,13,-8,4,11);
    r('#e2f5e1',13,-7,2,6);
    r('#607590',17,-6,1,10);
    r(ink,12,1,7,2);
    r(gold,13,3,5,2);
    r(ink,10,5,10,3);
    r('#ff632b',12,6,6,3);
    r('#ffed96',13,7,4,2);
    if(firing){
      q('#ff8c17',[11,-15,16,-28,20,-15]);
      r('#fff79e',14,-22,3,7);
    }
    if(!damaged){
      q(ink,[0,16,17,21,18,28,2,26]);
      q(red,[2,18,15,22,16,26,2,24]);
      r(gold,12,22,3,4);
    }
    ctx.restore();
  }
  const front=s>0?-1:1;
  wing(-front);
  q(ink,[-9,-19,-6,-25,6,-25,9,-19,8,4,3,damaged?12:30,-3,damaged?12:30,-8,5]);
  q(top?red:blue,[-7,-18,7,-18,6,3,1,damaged?10:28,-1,damaged?10:28,-6,3]);
  q('#ff8c56',[-6,-15,-3,-15,-1,damaged?10:21,-5,2]);
  q('#982534',[4,-15,7,-14,5,3,2,damaged?10:21]);
  r('#fff5b4',-4,5,9,3);
  r(gold,-7,-21,15,6);
  r(light,-6,-21,11,2);
  r(ink,-2,-28,5,6);
  const prop=Math.round(17*Math.sin(t*68));
  o('#fff9dc70',0,-26,18,2);
  r('#fffae5aa',-prop,-26,prop*2,2);
  o(gold,0,-26,3,3);
  if(top){
    const shift=Math.round(s*5);
    o(ink,shift,-5,5,10);
    o('#277597',shift,-6,4,8);
    r('#97faff',shift-2,-12,3,8);
    r(light,shift-2,-11,2,3);
    r(ink,shift-4,-4,9,2);
  }else{
    r(silver,-3,-12,7,19);
    r(ink,-3,-4,7,3);
  }
  if(!damaged)q(ink,[0,12,Math.round(s*10)+2,26,0,31,-1,25]);
  wing(front);
  ctx.restore();
}

function eagle(p,t){
  const {rect:r,oval:o,poly:q,ctx}=p;
  const flap=Math.sin(t*9);
  for(const d of [-1,1]){
    ctx.save();
    ctx.scale(d,1);
    const y=flap*12;
    q(ink,[1,-8,14,-17,34,y-6,29,y+7,15,8,2,7]);
    q('#774236',[3,-7,14,-14,32,y-5,25,y+5,16,6,3,5]);
    q('#c57638',[4,-3,14,-13,25,y-6,14,-6,5,5]);
    for(let i=0;i<5;i++){
      q(i%2?'#e7aa56':'#924832',[4+i*4,-5,10+i*4,-7+y*.34,14+i*4,y*.63+4,9+i*4,5]);
    }
    for(let i=0;i<4;i++){
      q(ink,[15+i*4,-4+y*.55,22+i*4,y-8-i,19+i*4,4+y*.75]);
    }
    ctx.restore();
  }
  q(ink,[-4,-7,-9,-22,9,-22,4,-7]);
  r(light,-6,-20,13,7);
  r('#ac9891',-4,-19,2,7);
  r('#ac9891',3,-19,2,7);
  o(ink,0,-2,8,14);
  o('#663934',0,-2,6,12);
  for(let d=-1;d<=1;d++)r('#bb6d33',d*3-1,-9,2,6);
  o(ink,0,8,9,8);
  o(light,0,8,8,7);
  q('#ffd389',[-6,10,0,18,7,10]);
  for(const d of [-1,1])p.line('#683747',d*6,7,d*2,9,2);
  for(const d of [-1,1]) r(ink,d*4-1,8,3,3);
  q(gold,[-4,11,4,11,0,19]);
}

function drone(p,t){
  const {rect:r,oval:o,line:l}=p;
  for(const d of [-1,1]) for(const e of [-1,1]){
    const x=d*18,y=e*12;
    l(ink,0,0,x,y,5);
    l(silver,1,1,x+1,y+1,2);
    o(ink,x,y,10,9);
    o('#8576bc',x,y,9,8);
    o('#242447',x,y,7,6);
    r('#e0cbff',x-4,y-8,8);
    r('#ff43bb',x-3,y+7,7);
    const a=t*42*d*e;
    l('#cbefe8',x-8*Math.cos(a),y-7*Math.sin(a),x+8*Math.cos(a),y+7*Math.sin(a),2);
    o('#bf62ec',x,y,3,3);
  }
  r(ink,-10,-15,21,32);
  r('#776ca4',-8,-13,17,27);
  r('#3a335e',-6,-10,13,11);
  for(let i=0;i<3;i++)r('#ada3de',-4,-9+3*i,9);
  for(const d of [-1,1]){
    r(ink,d*11-2,-7,5,20);
    r('#a991ec',d*11-1,-5,3,12);
    r('#ee52b8',d*11-1,5,3,5);
  }
  r('#c5d5ff',-6,-13,13,2);
  o(ink,0,8,8,7);
  o('#ed2255',0,8,5,5);
  glow(p,0,9,18,'#fd1c61ca');
  r('#ffcfac',-2,6,4,4);
  glint(p,0,8,2);
}

export function missile(p,x,y,t,up=false){
  local(p,x,y);
  const {ctx,poly:q,rect:r}=p;
  if(up)ctx.rotate(Math.PI);
  const flame=10+Math.sin(48*t)*5;
  glow(p,0,-23,19,'#ff912ac9',1.7);
  for(let i=0;i<8;i++){
    const f=(t*4+i*.13)%1;
    r(i%2?'#ffcf67':'#ff6238',Math.sin(i*12)*f*9,-24-f*25,2,3);
  }
  q('#ff6623',[-5,-14,0,-24-flame,6,-14]);
  q('#fffca8',[-3,-15,0,-18-flame,3,-15]);
  q(ink,[-4,-10,-11,-18,-11,-4,-7,0,-7,12,0,24,7,12,7,0,11,-4,11,-18,4,-10]);
  r(silver,-5,-16,11,27);
  r(light,-4,-16,4,26);
  r(red,-5,1,11,5);
  r(blue,-5,-12,11,4);
  q(red,[-5,11,6,11,0,21]);
  r(gold,-2,12,3,4);
  r('#e44034',-10,-14,3,9);
  r('#e44034',8,-14,3,9);
  r('#49668c',3,-8,2,9);
  r('#2d334e',-5,8,11,2);
  ctx.restore();
}

export function target(p,obj,x,y,t){
  local(p,x,y);
  if(t-obj.hit<.09)p.ctx.globalAlpha=.48;
  if(obj.kind==='drone') drone(p,t);
  else if(obj.kind==='missile') missile(p,0,0,t);
  else eagle(p,t);
  p.ctx.restore();
}

export function blast(p,x,y,age,scale=1,feathers=false){
  if(age<0||age>.7) return;
  const f=age/.7;
  local(p,x,y);
  p.ctx.scale(scale,scale);
  p.ctx.globalAlpha=1-f*f;
  if(!feathers){
    glow(p,0,0,78,'#ff8020df');
    for(let i=0;i<18;i++){
      const a=i*2.4,r=f*(55+i%5*7);
      const dx=Math.cos(a)*r,dy=Math.sin(a)*r;
      p.line(i%2?light:gold,dx,dy,dx*.81,dy*.81,2);
    }
  }
  for(let i=0;i<14;i++){
    const a=i*2.4,r=f*(22+i%5*7);
    const dx=Math.cos(a)*r,dy=Math.sin(a)*r+17*f*f;
    if(feathers){
      p.line(i%2?light:'#582b35',dx,dy,dx+5*Math.sin(i+f*10),dy+4,2);
    }else{
      const size=Math.round((1-f)*(8+i%6))+1;
      p.oval(i%2?'#e24523':'#70344b',dx,dy,size,size);
      p.oval(f<.45?'#ffa72c':'#7b4151',dx,dy,size-1,size-1);
      if(f<.5)p.oval('#fff4ab',dx*.8,dy*.8,size-2,size-2);
    }
  }
  p.ctx.restore();
}
