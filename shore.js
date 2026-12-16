import { randomSource } from './pixel.js';

const black='#19152a', grape='#302039', bark='#52243b', red='#873740', hot='#e57941', gold='#ffbd57';

function cactus(p,x,y,h,s) {
  const {rect:r}=p;
  const w=Math.max(2,Math.round(h*.145));
  r(black,x,y-h+2,w,h-2);
  r(black,x+1,y-h,w-2,2);
  r(bark,x+w-2,y-h+2,1,h-4);
  r(hot,x+w-1,y-h+3,1,h-4);
  for(const d of [-1,1]) {
    const length=Math.floor(h*(.16+.1*d*s));
    const stemY=y-Math.round(h*(.37-d*.06*s));
    const pos=d<0?x-w-3:x+w+3;
    r(black,pos,stemY-length,w-1,length+w-2);
    r(black,pos+1,stemY-length-1,w-3);
    r(black,Math.min(x,pos)+1,stemY,w+2,w-1);
    r(hot,pos+w-1,stemY-length+1,1,length);
    r(hot,pos+1,stemY-length,w-2);
  }
}

function yucca(p,x,y,h,seed) {
  const rand=randomSource(seed);
  for(let i=0;i<14;i++) {
    const a=rand(28)/10-1.4;
    const length=h*(.55+rand(45)*.01);
    const dx=Math.round(Math.sin(a)*length), dy=Math.round(Math.cos(a)*length);
    p.poly(black,[x-2,y,x+dx*.5-2,y-dy*.54,x+dx,y-dy,x+dx*.46+2,y-dy*.33,x+3,y]);
    if(i%3===0) p.line(red,x+dx,y-dy,x+dx*.5,y-dy*.53);
  }
}

function cliff(p,{w,h,ground:g,shore:e},rand) {
  const { rect:r, poly:q, line:l }=p;
  const height=h-g;
  // The headland ends in a broken lip, with warm, fractured rock above dark scree.
  q(black,[0,g-12,e-15,g-12,e,g-6,e,g+5,e-5,g+8,e-9,g+23,e-5,g+27,
    e-7,g+height*.65,e-16,g+height*.79,e-13,h-8,e-2,h,0,h]);
  q(grape,[0,g+4,e-2,g-3,e-9,g+9,e-16,g+15,e-20,g+31,e-41,h,e-54,g+29,0,g+18]);
  q(bark,[0,g+9,e,g-6,e-5,g+6,e-28,g+9,e-40,g+20,e-82,g+17,e-106,g+29,0,g+26]);
  q(red,[e-64,g+3,e-1,g-6,e-4,g+5,e-24,g+6,e-32,g+11,e-56,g+12]);
  // Eroded ledges and angular cracks.
  for(let i=0;i<85;i++) {
    const x=rand(e-7),y=g+rand(27),size=rand(13)+2;
    const base=y>g+17?black:y>g+9?grape:bark;
    q(base,[x-size,y,x,y-1,x-3,y+4,x-2,y+7,x-size*.72,y+3]);
    r(y>g+12?bark:red,x-size,y,size-1);
  }
  for(const [x,y,a,b] of [[-13,1,7,9],[-8,10,8,2],[-17,10,3,14],[-30,16,6,9],[-37,9,13,3],[-14,21,5,9],[-19,28,5,4],[-8,29,6,2],[-24,34,10,6]]) {
    q(y>20?bark:red,[e+x-a,g+y,e+x,g+y,e+x-2,g+y+b,e+x-a,g+y+b+3]);
    r(y>20?red:hot,e+x-a,g+y,a);
    l(red,e+x,g+y,e+x-2,g+y+b-2);
  }
  // Lit soil on the plateau.
  for(let x=0;x<e;x++) {
    const top=g-13+Math.floor(x/e*4)+Math.floor(Math.sin(x*.13)+Math.sin(x*.24));
    const end=g+18-Math.round(x/e*22)+rand(4);
    r('#b14a37',x,top,1,end-top);
    r('#e76b36',x,top,1,Math.max(1,end-top-3-rand(3)));
    r('#ffad4b',x,top,1,3+rand(3));
    if(rand(7)===1) r(bark,x,end-2,2,2+rand(3));
  }
  for (let i=0;i<e;i++){
    const x=rand(e),y=g-7+rand(6)+Math.floor((1-x/e)*14);
    r([bark,red,'#ffb346','#ff9943'][rand(4)],x,y,1+rand(6));
  }
  r(gold,e-9,g-9,9,2);
  r(hot,e-1,g-7,1,6);
  l(red,e-2,g+1,e-5,g+6,2);
  r(black,e-16,g+8,8,2);
}

function fence(p,{shore,ground:g,scale},rand){
  const {rect:r,line:l}=p;
  const e=shore-17;
  const far= Math.max(12, Math.round(16*scale));
  const top = x=>Math.round(g-far-8-53*scale*(1-x/e));
  const base = x=>Math.round(g-6+16*(1-x/e));
  for (let x=0;x<e;x++){
    const bottom=base(x),height=bottom-top(x);
    r(bark,x,top(x)+2,1,height-3);
    if (x%5===0) l(bark,x,bottom,x-12,bottom+4,2);
  }
  let x=0;
  while(x<e) {
    const size=Math.max(3,Math.floor(scale*6.5*(1-x/e))+3);
    const y=top(x), height=base(x)-y;
    r(black,x,y,size-1,height);
    r(grape,x+1,y+1,size-3,height-1);
    r('#813434',x+size-2,y+1,1,height-2);
    r('#db6d34',x+size-1,y+2,1,height-1);
    if(x<e*.77) r('#ffac46',x+size-1,y+3,1,rand(height-4));
    r(hot,x,y,size-1);
    for(let i=0; i<4; i++) r(bark,x+1,y+rand(height-5)+2,1,rand(6));
    x+=size;
  }
  for(const a of [.12,.78]) {
    const y=x=>Math.round(top(x)*(1-a)+base(x)*a);
    l(black,0,y(0),e,y(e),2);
    l(red,0,y(0),e,y(e));
  }
  l(black,0,top(0)-1,e,top(e)-1,2);
  l(hot,0,top(0)-1,e,top(e)-1);
  const post=[.035,.242,.419,.578,.709,.82,.92,1].map(f=>Math.round(f*e));
  post.forEach((x,i) => {
    const y=top(x), width=i<4?5:3, high=Math.ceil((11-i*.88)*scale);
    r(black,x-2,y-high,width,base(x)-y+high+1);
    r(bark,x-1,y+1,width-2,base(x)-y-1);
    r(hot,x+width-2,y-high,1,base(x)-y+high);
    r(black,x-2,y-2,width+1,3);
    r('#fa9340',x-1,y-2,width);
    l(black,x,y-high,x+3,y-high-4);
    if(i===post.length-1) return;
    const next=post[i+1], nextY=top(next)-high+1;
    for(const dy of [-3,1,4]) {
      for(let j=x;j<=next;j++){
        const f=(j-x)/(next-x);
        const wire=y-high+dy+(nextY-y+high)*f+Math.sin(f*Math.PI)*1.5;
        r(grape,j,wire);
        if(dy===-3 && (j-x)%7===3) {
          l(grape,j-1,wire-1,j+1,wire+1);
          r(grape,j+1,wire-1);
        }
      }
    }
  });
  // A small weathered warning plate.
  if (e>150) {
    const left=Math.round(e*.305),y=top(left)+13;
    r(black,left-1,y-1,14,12);
    r('#bc6a3a',left,y,12,10);
    r('#ed9e4e',left+1,y+1,10,8);
    p.poly(grape,[left+6,y+1,left+11,y+8,left+1,y+8]);
    r('#ffa544',left+5,y+4,2,2);
    r('#ffa544',left+5,y+7,2);
  }
}

export function paintShore(p,scene){
  const {shore:e,ground:g,h,scale}=scene;
  const rand=randomSource(877);
  cliff(p,scene,rand);
  fence(p,scene,rand);
  for(let i=0;i<e*1.05;i++){
    const x=rand(e-9),y=Math.floor(g+10-16*(x/e))+rand(4);
    const shade=[black,grape,bark,red][rand(4)];
    p.line(shade,x,y,x+rand(6)-3,y-rand(6),1+rand(2));
  }
  cactus(p,Math.round(.09*e),g+17,Math.round(46*scale),1);
  cactus(p,Math.round(e*.762),g+1,Math.round(25*scale),-1);
  yucca(p,Math.round(.22*e),g+17,24*scale,47);
  yucca(p,Math.round(.65*e),g+3,15*scale,357);
  yucca(p,e-8,g-5,8,478);
  p.poly(black,[0,g+11,18,g+18,e*.23,g+15,e*.39,g+23,e*.43,g+19,e*.55,g+23,e*.61,g+21,
    e*.63,g+26,e*.69,g+23,e*.76,g+25,e*.81,g+34,e*.76,h,0,h]);
  for(let i=0;i<140;i++){
    const x=rand(Math.round(e*.66)), y=g+15+Math.floor(x*.09)+rand(4);
    p.line(black,x,y,x+rand(7)-4,y-rand(8),2);
  }
  yucca(p,Math.round(.48*e),g+28,17,28);
  yucca(p,5,g+22,23,24);
  for(let i=0; i<20; i++){
    const x=rand(Math.round(e*.7)),y=g+22+Math.floor(x*.09)+rand(10);
    p.rect(grape,x,y,1+rand(6));
  }
}

export function rocks(p,{ shore:e, ground:g,h },t){
  const rand=randomSource(177);
  for(const [dx,d,width] of [[3,.49,9],[15,.71,14],[-7,.88,19],[38,.93,6], [60,.44,4]]) {
    const x=e+dx, y=Math.round(g+(h-g)*d), size=Math.round(width*.65);
    p.poly(black,[x-width,y,x-width*.55,y-size+2,x+width*.24,y-size,x+width*.55,y-size*.5,x+width,y]);
    p.line(bark,x-width*.55,y-size+2,x+width*.24,y-size);
    p.line(red,x+width*.24,y-size,x+width*.55,y-size*.5);
    for(let j=0; j<9; j++) {
      const px=x-width-3+rand(width*2+2);
      p.rect(j%3?'#ae6a85':'#ffc296',px+Math.sin(t*2+j)*2,y+rand(4)-1,1+rand(6));
    }
  }
}
