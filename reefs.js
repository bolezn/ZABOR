import { pixelCanvas,randomSource } from './pixel.js';
import { glow,glint } from './light.js';

const wrap=(x,n)=>(x%n+n)%n;
const smooth=f=>f*f*(3-2*f);

function field(seed){
  const rand=randomSource(seed);
  const values=Float32Array.from({length:65536},()=>rand(2048)/1024-1);
  return (x,y,n=256)=>{
    const a=Math.floor(x),b=Math.floor(y);
    const u=smooth(x-a),v=smooth(y-b);
    const i=a&255,j=(a+1)&255,k=(b&(n-1))*256,l=((b+1)&(n-1))*256;
    return (1-v)*((1-u)*values[k+i]+u*values[k+j])+v*((1-u)*values[l+i]+u*values[l+j]);
  };
}

function sea(w){
  const h=768;
  const p=pixelCanvas(w,h);
  const im=p.ctx.createImageData(w,h);
  const noise=field(846);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=x/87,v=y/96;
    const a=noise(u,v,8)+.38*noise(u*3,v*4,32)+.13*noise(u*9,v*8,64);
    const b=noise(x/24,y/6+a*.6,128)+noise(x/8,y/3,256)*.45;
    const shimmer=b>.86?21:b<-.64?-10:0;
    const depth=1-Math.min(1,Math.abs(x/w-.5)*3);
    const j=4*(y*w+x);
    im.data[j]=15+4*a+shimmer;
    im.data[j+1]=119-39*depth+Math.round(a*6)*6+shimmer;
    im.data[j+2]=168-26*depth+Math.round(a*5)*4+shimmer;
    im.data[j+3]=255;
  }
  p.ctx.putImageData(im,0,0);
  return p.canvas;
}

function islet(n){
  const w=256,h=288,p=pixelCanvas(w,h);
  const rand=randomSource(33+n*131);
  const noise=field(274+n);
  const radius=[42,49,59,64,78][n];
  const colors=['#006fab00','#00b9c540','#19cac790','#40daca','#7bedd2','#e6fff0','#f4bd6d',
    '#ffe8a3','#e6be65','#72af56','#2a8b57','#147461','#184c51'];
  const spots=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const u=x-128,v=(y-144)*.83;
    const wave=noise(x/32,y/32)*14+noise(x/11,y/11)*5+noise(x/4,y/4)*2;
    const theta=Math.atan2(v,u);
    const coast=radius*(.86+.12*Math.sin(theta*(n+3))+.16*Math.cos(theta*3+1));
    let depth=coast-Math.hypot(u,v)+wave;
    if(n%2)depth=Math.min(depth,Math.hypot(u-14,v+16)-26+wave*.5);
    if(depth<-38)continue;
    const index=depth<-26?1:depth<-17?2:depth<-10?3:depth<-4?4:depth<-1?5:
      depth<2?6:depth<9?7:depth<12?8:depth<16?9:depth<19?10:depth<25?11:12;
    const color=depth<0&&rand(11)===0?'#c5fff990':colors[index];
    p.rect(color,x,y);
    if(depth>14&&rand(13)===0)spots.push([x,y]);
    if(index===7&&rand(19)===0)p.rect('#ecac5e',x,y,2);
  }
  for(const [x,y] of spots){
    const r=rand(5)+3;
    p.oval('#145454',x+2,y+2,r,r);
    p.oval('#288352',x,y,r,r-1);
    p.oval(rand(2)?'#66af41':'#8fc044',x-2,y-2,r-2,r-2);
    p.rect('#cdd951',x-4,y-4,r-1);
  }
  for(let j=0;j<spots.length;j+=29){
    const [x,y]=spots[j];
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4+j;
      const dx=9*Math.cos(a),dy=10*Math.sin(a);
      p.line('#0a5549',x,y,x+dx,y+dy,3);
      p.line('#86cf49',x,y,x+dx,y+dy);
    }
    p.rect('#ffe985',x,y,2,2);
  }
  return p.canvas;
}

function cumulus(seed){
  const p=pixelCanvas(224,150);
  const rand=randomSource(seed);
  const lobes=[];
  for(let i=0;i<54;i++){
    const x=rand(156)-78,y=rand(48)-24;
    const r=rand(14)+Math.round((1-Math.abs(x)/78)*15)+3;
    lobes.push([x+102,y+61,r]);
  }
  for(const [dx,dy,c,scale] of [[15,29,'#142a5e',1],[0,2,'#83adc9',1],[0,-4,'#bddde9',.93],[-3,-7,'#ebf9fc',.78],[-4,-11,'#ffffff',.59]]){
    for(const [x,y,r] of lobes){
      p.oval(c,x+dx,y+dy,Math.round(r*scale),Math.round(r*scale*.86));
    }
  }
  return p.canvas;
}

export function aerialView(w,h){
  const water=sea(w);
  const reefs=Array.from({length:5},(_,i)=>islet(i));
  const clouds=Array.from({length:5},(_,i)=>cumulus(i+642));
  function ocean(p,t){
    const {ctx,rect:r}=p;
    const travel=Math.round(t*55);
    for(let y=travel%water.height-water.height;y<h;y+=water.height)
      ctx.drawImage(water,0,y);
    for(let i=0;i<5;i++){
      const x=w*(.5+(i%2?1:-1)*(.36+.09*Math.sin(i*12)));
      const y=wrap(travel+337*i,h+1250)-160;
      if(y>-150&&y<h+150)ctx.drawImage(reefs[i],Math.round(x)-128,y-144);
    }
    glow(p,w*.79,h*.12,w*.37,'#a5fff923',1.25);
    for(let i=0;i<w*.37;i++){
      const x=wrap(i*157.3+Math.sin(t*2+i)*3,w);
      const y=wrap(i*179.1+t*55,h+15)-8;
      r(i%3?'#88edea5e':'#0a497d77',x,y,3+i%9);
      if(Math.sin(t*5+i*7)>.964)glint(p,x,y,1,'#b1ffedb9');
    }
  }
  function mist(p,t){
    const {ctx}=p;
    ctx.save();
    for(let i=0;i<9;i++){
      const x=(i*173+43)%w+Math.sin(t*.25+i)*15;
      const y=wrap(i*149+t*(81+i%4*13),h+460)-136;
      if(y< -80||y>h+90)continue;
      ctx.globalAlpha=Math.abs(x-w*.5)>w*.31?.78:.3;
      const span=90+i%4*32;
      ctx.drawImage(clouds[i%5],Math.round(x-span/2),Math.round(y-50),span,Math.round(span*.68));
    }
    ctx.restore();
  }
  return {ocean,mist};
}
