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
    o('#ffae70',17,-17,5,5);
    r(ink,12,-23,10,4);
    r(ink,20,-18,2,2);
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
  letters(p,'34',-37,-5,ink);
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
    r(ink,13,-16,5,15);
    r(silver,14,-15,2,13);
    r(ink,11,-10,9,16);
    r(blue,12,-8,7,12);
    r(silver,13,-8,4,11);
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
  r(gold,-7,-21,15,6);
  r(light,-6,-21,11,2);
  r(ink,-2,-28,5,6);
  const prop=Math.round(17*Math.sin(t*68));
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
    for(let i=0;i<4;i++){
      q(ink,[15+i*4,-4+y*.55,22+i*4,y-8-i,19+i*4,4+y*.75]);
    }
    ctx.restore();
  }
  q(ink,[-4,-7,-9,-22,9,-22,4,-7]);
  r(light,-6,-20,13,7);
  o(ink,0,-2,8,14);
  o('#663934',0,-2,6,12);
  o(light,0,8,7,7);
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
    o('#345473',x,y,8,7);
    const a=t*42*d*e;
    l('#cbefe8',x-8*Math.cos(a),y-7*Math.sin(a),x+8*Math.cos(a),y+7*Math.sin(a),2);
    o('#bf62ec',x,y,3,3);
  }
  r(ink,-10,-15,21,32);
  r('#776ca4',-8,-13,17,27);
  r('#3a335e',-6,-10,13,11);
  for(let i=0;i<3;i++)r('#ada3de',-4,-9+3*i,9);
  o(ink,0,8,8,7);
  o('#ed2255',0,8,5,5);
  r('#ffcfac',-2,6,4,4);
}

export function missile(p,x,y,t,up=false){
  local(p,x,y);
  const {ctx,poly:q,rect:r}=p;
  if(up)ctx.rotate(Math.PI);
  const flame=10+Math.sin(48*t)*5;
  q('#ff6623',[-5,-14,0,-24-flame,6,-14]);
  q('#fffca8',[-3,-15,0,-18-flame,3,-15]);
  q(ink,[-4,-10,-11,-18,-11,-4,-7,0,-7,12,0,24,7,12,7,0,11,-4,11,-18,4,-10]);
  r(silver,-5,-16,11,27);
  r(light,-4,-16,4,26);
  r(red,-5,1,11,5);
  r(blue,-5,-12,11,4);
  q(red,[-5,11,6,11,0,21]);
  r(gold,-2,12,3,4);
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
  for(let i=0;i<14;i++){
    const a=i*2.4,r=f*(22+i%5*7);
    const dx=Math.cos(a)*r,dy=Math.sin(a)*r+17*f*f;
    if(feathers){
      p.line(i%2?light:'#582b35',dx,dy,dx+5*Math.sin(i+f*10),dy+4,2);
    }else{
      const size=Math.round((1-f)*(5+i%6))+1;
      p.oval(i%2?'#e24523':'#70344b',dx,dy,size,size);
      p.oval(f<.45?'#fff491':'#ffa02e',dx,dy,size-1,size-1);
    }
  }
  p.ctx.restore();
}
