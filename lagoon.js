import { pixelCanvas,randomSource } from './pixel.js';
import { cloud } from './sky.js';
import { wash,glow,glint } from './light.js';

const wrap=(n,w)=>(n%w+w)%w;

function cliffs(p,x,y,w,h,seed){
  const {rect:r,line:l,oval:o}=p;
  const rand=randomSource(seed);
  let edge=0;
  for(let i=0;i<w;i++){
    const u=i/w;
    edge=edge*.8+(rand(5)-2)*.55;
    const a=1-Math.abs(2*u-1);
    const height=Math.round(h*(a**.43)*(.74+.12*Math.sin(i*.18)+.12*Math.cos(i*.05))+edge);
    const z=y-height;
    if(height<=0) continue;
    const sun=Math.sin(i*.34)+Math.sin(i*.14)>.35;
    r(sun?'#5187a2':'#315c85',x+i,z,1,height);
    r(sun?'#89b4b2':'#56899a',x+i,z,1,Math.floor(height*.32)+rand(4));
    const tree=2+rand(3);
    r('#247782',x+i,z-tree,1,tree+rand(6));
    r(sun?'#95c970':'#4daa83',x+i,z-tree,1,rand(3)+1);
    if(rand(9)===0) r('#ffe7ad',x+i,y-1,rand(5)+1);
  }
  for(let i=0;i<w/4;i++){
    const u=rand(w),rad=1+rand(4);
    o('#16586c',x+u,y-2,rad+2,rad);
    r('#419a84',x+u-2,y-rad-2,4,2);
  }
  for(let i=0;i<6;i++){
    const a=x+rand(w-8);
    l('#32697a',a,y-4,a+2,y-9);
  }
  r('#ebffcd',x-4,y,w+9);
}

function panorama(w,h){
  const p=pixelCanvas(w,h*2),rand=randomSource(1184);
  const {rect:r,oval:o,poly:q,line:l,ctx}=p;
  ctx.translate(0,h);
  const sun=Math.round(w*.68);
  wash(p,0,-h,w,h,['#303882','#2972c3','#37b1db','#81e0e5','#ffda95']);
  wash(p,0,-110,w,110,['#329de100','#86e3f2','#fff0b0','#ffb47c']);
  glow(p,sun,-24,118,'#ffe16ee8');
  for(let i=0;i<w*h/1300;i++){
    const y=rand(h);
    if(y<95)continue;
    const x=rand(w);
    r('#fffae662',x,-y);
    if(rand(20)===0)glint(p,x,-y,1);
  }
  const banks=[['#fffbdd','#ffcbac','#ffedb9'],['#fffbd9','#ffdbc1','#ffe592'],['#fffcdd','#d1d6e5','#ffdec1']];
  for(let i=0;i<Math.max(14,h/21);i++){
    const y=i<6?-14-rand(35):-53-rand(h-55);
    cloud(p,rand(w+85)-70,y,44+rand(100),6+rand(24),banks[i%3],i+456);
  }
  glow(p,sun,-23,54,'#fff37fee');
  o('#fff490',sun,-23,20,20);
  o('#fffedc',sun,-24,18,18);
  for(let j=0;j<3;j++){
    let noise=0;
    for(let i=0;i<w;i++){
      const d=Math.min(1,Math.abs(i-sun)/80);
      noise=noise*.91+(rand(3)-1)*.86;
      const z=Math.max(0,Math.round((23-j*7+Math.sin(i*.066+j*8)*7+Math.cos(i*.013+j*3)*6+noise)*d));
      r(['#c58fa1','#8781a1','#4489a3'][j],i,-z,1,z+2);
      if(z>6)r('#ffca8c80',i,-z,1,rand(4));
    }
  }
  cliffs(p,-8,3,Math.floor(w*.2),31,171);
  cliffs(p,Math.round(w*.84),4,Math.floor(w*.21),22,84);
  const tower=Math.round(w*.134);
  o('#3f7581',tower,-20,11,7);
  q('#ffefc0',[tower-5,-23,tower-3,-44,tower+3,-44,tower+6,-23]);
  r('#df373a',tower-4,-36,9,6);
  r('#526276',tower+2,-42,2,18);
  r('#446581',tower-1,-27,3,5);
  r('#635575',tower-6,-45,13,2);
  r('#3a5369',tower-4,-51,9,6);
  r('#fffeab',tower-2,-50,5,4);
  q('#d74240',[tower-6,-51,tower,-57,tower+7,-51]);
  r('#fff1c1',tower-14,-28,12,6);
  q('#b54a4f',[tower-16,-28,tower-10,-33,tower-1,-28]);
  glow(p,tower,-48,12,'#fff2a17a');
  wash(p,0,5,w,h,['#54e1d8','#147fb2','#154584','#172f73']);
  wash(p,0,5,w,230,['#91f7d8','#1cc2bf','#0b9bbb','#117fb2','#195a99','#153b7c55']);
  glow(p,sun,2,68,'#fffa8a8c',2.1);
  for(let i=0;i<w*.27;i++){
    const x=rand(w);
    const y=6+rand(20);
    const c=x<w*.21||x>w*.85?'#1e617f77':'#fffad470';
    r(c,x,y,3+rand(13));
  }
  for(let i=0;i<3;i++){
    const x=Math.round(w*[.28,.315,.78][i]),y=9+i*2;
    const size=[15,9,19][i];
    l('#315772',x,y,x,y-size);
    q('#fff2ce',[x-1,y-size,x-size*.56,y-3,x-1,y-3]);
    q(i===2?'#ff7850':'#ffe19f',[x+2,y-size+4,x+2,y-3,x+size*.4,y-3]);
    r('#425075',x-7,y-2,14,2);
    r('#fffdcf',x-9,y,18);
    for(let k=0;k<6;k++) r('#fbefbf77',x-rand(7),y+rand(12),rand(8)+2);
  }
  return p.canvas;
}

function swell(w,h,seed){
  const p=pixelCanvas(w,h),rand=randomSource(seed);
  for(let i=0;i<w*h/115;i++){
    const x=rand(w),y=rand(h);
    const d=Math.min(1,y/140);
    const n=Math.floor(2+rand(12)*(d+.45));
    const bright=rand(4)===0;
    for(let j=0;j<n;j++){
      const a=wrap(x+j*2,w),b=y+Math.round(Math.sin(j/n*5)*d);
      p.rect(bright?'#78fbee42':'#152b812a',a,b,2,1+Math.round(d));
      if(bright&&j<n*.6)p.rect('#c1fff82e',a,b-1,2);
    }
  }
  return p.canvas;
}

const cache=new WeakMap();
export function seascape(p,w,h,t,horizon,scroll){
  let layers=cache.get(p);
  if(!layers){
    layers={sky:panorama(w,h),ripples:[swell(w,h,456),swell(w,h,951)]};
    cache.set(p,layers);
  }
  const {rect:r,ctx,line:l}=p;
  const sun=Math.round(w*.68);
  ctx.drawImage(layers.sky,0,horizon-h);
  layers.ripples.forEach((layer,j)=>{
    const x=-Math.round(wrap(scroll*(.41+j*.38)+t*(6+j*5),w));
    const y=horizon+7+Math.round(Math.sin(t*2+j)*1.5);
    ctx.drawImage(layer,x,y);
    ctx.drawImage(layer,x+w,y);
  });
  for(let i=0;i<6;i++){
    const x=wrap(w*.4+t*8+i*14,w+90)-40,y=horizon-32-Math.sin(i*3.5)*7-i*4;
    for(const d of [-1,1]) l('#3d5171',x,y,x+4*d,y-1+Math.sin(t*5+i)*2);
  }
  for(let i=0;i<85;i++){
    const y=wrap(i*29+t*4,136);
    const x=sun+Math.sin(i*17+t*1.1)*(6+y*.42);
    r(y<55?'#fffca4b0':'#97fbea66',x,horizon+6+y,2+i%10);
    if(Math.cos(i*36+t*4)>.97) glint(p,x,horizon+6+y,1);
  }
  for(let i=0;i<w*.12;i++){
    const y=28+i*97%Math.max(160,h-44);
    const x=wrap(i*117-scroll*(.55+y/h)-t*12,w+35)-25;
    const crest=Math.sin(t*3+i*7);
    r('#164f9655',x,horizon+y+3,23,2);
    r('#8cfff577',x+3,horizon+y+1,14);
    if(crest>.1){
      r('#adffef',x+6,horizon+y,8);
      r('#f2fff8',x+9,horizon+y-1,4);
    }
  }
}
