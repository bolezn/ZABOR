import { pixelCanvas, randomSource } from './pixel.js';
import { ink, light, sign } from './street-art.js';

const buildings=[
  ['#cb8567','#a06458','#ffbf80','#a53d33','ПРОДУКТЫ'],
  ['#dfbe94','#b48a7a','#ffdfac','#32759f','ПОЧТА'],
  ['#b5897f','#905f65','#f5b277','#348067','АПТЕКА'],
  ['#d29c71','#a7675c','#ffca87','#964436','ХЛЕБ'],
  ['#a3aba9','#697789','#f4dac0','#8c4949','КИНО']
];

function building(p,x,y,floors,id,rng) {
  const {rect:r,line:l}=p;
  const [wall,shade,sun,accent,name]=buildings[id];
  const w=143, h=32+floors*23;
  r(shade,x-24,y-h+4,25,h-4);
  r(wall,x,y-h,w,h);
  for(let i=0;i<100;i++) r(shade+'66',x+rng(w-8),y-rng(h),4+rng(4),2);
  r('#625162',x+17,y-h-7,12,8);
  r('#74566a',x+87,y-h-12,9,13);
  r('#604657',x+114,y-h-20,1,24);
  for(let i=0;i<3;i++) l('#604657',x+105,y-h-21+i*4,x+122,y-h-18+i*4);
  r('#514056',x-26,y-h-3,w+29,6);
  r(sun,x-2,y-h-3,w+6,2);
  r(shade,x,y-h+3,w,2);
  for(let j=0;j<floors;j++){
    const top=y-32-(j+1)*23;
    r(shade,x,top+22,w);
    r(sun,x,top+23,w);
    for(let i=-1;i<6;i++) {
      const a=x+i*23+5;
      r(shade,a-1,top+4,17,17);
      r('#57475d',a,top+5,14,14);
      const glass=rng(5)?'#77879b':'#ffc47c';
      r(glass,a+1,top+6,12,12);
      r(glass==='#77879b'?'#afadb1':'#ffe99b',a+1,top+6,12,4);
      if(rng(3)===0) r('#594759',a+1,top+11,4,7);
      r('#f2caa0',a+5,top+5,1,14);
      r('#594759',a+6,top+5,1,14);
      r(sun,a-1,top+19,16,2);
      if(i===1||i===4){
        r('#69546a',a-4,top+14,21,10);
        r(['#918a90','#7e9799','#c18b72'][rng(3)],a-3,top+14,20,7);
        r(sun,a-4,top+13,22);
        for(let k=0;k<6;k++) r(shade,a-2+k*3,top+15,1,6);
      }
    }
  }
  r('#746071',x-24,y-31,w+24,31);
  for(let i=0;i<5;i++){
    const a=x+4+i*28;
    r('#433a51',a,y-26,21,26);
    r('#657284',a+2,y-24,17,16);
    r('#ffcb75',a+2,y-23,17,3);
    r('#cdb59a',a+10,y-25,1,17);
    r(shade,a,y-6,21,6);
  }
  r(accent,x-2,y-32,w+3,6);
  r(sun,x-2,y-32,w+3);
  sign(p,x+35,y-41,name,accent);
}

function tree(p,x,y,size,variant,seed) {
  const rng=randomSource(seed), {rect:r,line:l,oval:o}=p;
  const leaves=[
    ['#812d39','#b84427','#e56324','#ff9329','#ffbf46'],
    ['#96412d','#c46719','#e79814','#ffc329','#ffe369'],
    ['#682c40','#913639','#c64324','#ec5922','#ffa539']
  ][variant];
  const bark='#492c41', birch=variant===1;
  l(bark,x-4,y,x-1,y-size,6);
  l(birch?'#ecd8b4':'#844138',x-2,y,x+1,y-size,3);
  for(let j=0;j<20;j++) r(bark,x+rng(4)-3,y-rng(size),1+rng(4),2);
  for(const s of [-1,1]){
    l(bark,x,y-25,x+20*s,y-size+14,3);
    l(bark,x+12*s,y-size+28,x+29*s,y-size+24,2);
    l(bark,x+12*s,y-size+28,x+13*s,y-size,2);
  }
  for(const [dx,dy,rad] of [[-21,6,16],[15,9,20],[3,4,19],[24,-9,16],[-16,-12,21],[4,-23,18]]) {
    const a=x+dx,b=y-size+dy;
    o(leaves[0],a,b,rad,rad-2);
    for(let j=0;j<64;j++){
      const tx=rng(2*rad)-rad,ty=rng(2*rad)-rad;
      if(tx*tx+ty*ty>rad*rad) continue;
      const i=Math.max(0,Math.min(3,Math.floor(1.7-ty/rad*1.6)+rng(2)-1));
      const n=3+rng(5);
      o(leaves[i],a+tx,b+ty,n,n-2);
      r(leaves[i+1],a+tx-n+1,b+ty-n+2,n,2);
      r(leaves[i+1],a+tx+3,b+ty-n,3,2);
    }
  }
  for(let j=0;j<230;j++){
    const dx=rng(90)-45, dy=rng(78)-50;
    if(Math.abs(dx)+Math.abs(dy+8)>60) continue;
    r(leaves[rng(4)+1],x+dx,y-size+dy,1+rng(4),1+rng(3));
  }
}

function car(p,x,y,color) {
  const {rect:r,poly:q,oval:o}=p;
  r('#403144',x,y-14,58,11);
  q(color,[x,y-12,x+4,y-15,x+13,y-16,x+20,y-25,x+39,y-25,x+49,y-15,x+56,y-14,x+57,y-5,x,y-5]);
  q('#464562',[x+16,y-16,x+22,y-24,x+38,y-24,x+46,y-16]);
  r('#898fa2',x+22,y-23,16,3);
  r(color,x+29,y-24,3,8);
  r('#ffcf95',x+3,y-15,52);
  r('#ffefad',x+51,y-13,5,3);
  r('#c84835',x,y-13,4,3);
  for(const dx of [11,46]){
    o(ink,x+dx,y-5,6,6);
    o('#8c8490',x+dx,y-5,3,3);
  }
}

function block(p) {
  const {rect:r,line:l,oval:o}=p;
  const rng=randomSource(33);
  for(let j=0;j<7;j++){
    const x=j*240;
    if(j!==4) building(p,x+39,183,2+rng(3),[1,0,2,3,4,1,0][j],rng);
    else {
      r('#9b544c',x+44,151,134,35);
      for(let k=0;k<6;k++) {
        r('#613d4d',x+47+k*22,157,18,26);
        r('#425967',x+48+k*22,158,16,25);
      }
    }
  }
  r('#604959',0,180,1680,12);
  for(let j=0;j<7;j++){
    const x=j*240;
    tree(p,x+12,182,68+rng(25),j%3,j+122);
    tree(p,x+191,184,81+rng(18),(j+1)%3,j+441);
    for(let i=0;i<50;i++){
      const a=x+147+rng(88),b=173+rng(11);
      o(['#a1402c','#a64c27','#ce6822','#7c3430'][rng(4)],a,b,7,6);
      r('#fab03a',a-4,b-6,6,2);
    }
    const pole=x+149;
    for(let i=0;i<240;i++) {
      const y=78+Math.round(Math.sin(Math.PI*i/240)*15);
      r('#4d4156',(pole+i)%1680,y,1,1);
      r('#4d4156',(pole+i)%1680,y+5,1,1);
    }
    r('#42364b',pole,72,5,119);
    r('#a47e79',pole+1,72,1,119);
    l('#42364b',pole,77,pole-11,64,3);
    r('#42364b',pole-27,64,19,4);
    r('#ffbf57',pole-25,68,14,2);
    r(light,pole-24,68,12);
    r('#d4baa0',pole-1,139,7,11);
    for(let i=0;i<12;i++){
      r('#514154',x+i*20,169,2,20);
      l('#665366',x+i*20,170,x+20+i*20,183);
      l('#665366',x+i*20,183,x+20+i*20,170);
    }
    r('#514154',x,169,240,2);
    if(j!==0 && j!==3) car(p,x+47,194,['#d09552','#747aa2','#b44137','#ba6653','#49898b','#cbb9a2','#bc4140'][j]);
  }
}

function pavement(p,h) {
  const rng=randomSource(344);
  const {rect:r,line:l}=p;
  r('#57556b',0,0,672,46);
  r('#777287',0,2,672,5);
  for(let i=0;i<7;i++) r('#d8c6b3',i*96,25,48,2);
  r('#43364a',0,42,672,5);
  for(let x=0;x<672;x+=48){
    r('#c2a99e',x,44,47,5);
    r('#f5d6b3',x,44,47,1);
  }
  for(let j=0;j*16<h;j++){
    const y=49+j*16;
    r('#655b70',0,y,672,16);
    for(let i=-1;i<14;i++){
      const x=48*i+j%2*24;
      const [a,b]=j<2?['#a79ba0','#afa4a5']:j<4?['#948996','#908596']:['#7c7188','#817789'];
      r(rng(2)?a:b,x,y,47,15);
      r('#ffe3c744',x,y,46);
      r('#564c6266',x+2+rng(25),y+3+rng(11),3+rng(6));
      if(!rng(12)) {
        l('#6e6376',x,y+3,x+13,y+8);
        l('#6e6376',x+13,y+8,x+11,y+15);
      }
    }
    if(j>=4) r('#21183055',0,y,672,16);
  }
  for(let i=0;i<510;i++){
    const x=rng(672),y=rng(3)?45+rng(10):49+rng(Math.max(1,h-49));
    const a=['#a64125','#d06626','#f4a423','#f8c13a'][rng(4)];
    r('#75425380',x,y+2,5);
    r(a,x,y,3+rng(3),2);
    r(a,x+1,y-1,2,4);
  }
}

function distance(p) {
  const rand=randomSource(100);
  for(let i=0;i<2;i++){
    for(let x=0;x<960;x+=60) {
      const top=25+rand(75)+i*25;
      const c=i?'#ac8890':'#d99d8d';
      p.rect(c,x,top,57,170-top);
      p.rect(c,x+3,top-5,23,6);
      p.rect(c,x+38,top-15,1,16);
      p.rect(c,x+33,top-12,12,1);
      for(let y=top+6;y<170;y+=12) for(let j=0;j<5;j++) {
        p.rect(rand(3)?'#6a608133':'#ffd69988',x+4+j*11,y,6,7);
      }
    }
  }
}

function strip(w,h,draw) {
  const p=pixelCanvas(w,h);
  draw(p,h);
  return (view,scroll,y)=>{
    for(let x=-Math.round(scroll)%w;x<view.canvas.width;x+=w)
      view.ctx.drawImage(p.canvas,x,y);
  };
}

export function town() {
  const far=strip(960,170,distance),near=strip(1680,196,block);
  let road, sky, oldHeight=0, oldWidth=0;
  return function paint(p,g,scroll,t) {
    const {width:w,height:h}=p.canvas;
    if(h!==oldHeight||w!==oldWidth){
      oldHeight=h;
      oldWidth=w;
      road=strip(672,h-g+73,pavement);
      sky=pixelCanvas(w,h);
      const grad=sky.ctx.createLinearGradient(0,0,0,g-50);
      for(const [v,c] of [[0,'#756da6'],[.32,'#d3909b'],[.72,'#ffb272'],[1,'#ffdb85']]) grad.addColorStop(v,c);
      sky.rect(grad,0,0,w,h);
      const rng=randomSource(564);
      sky.oval('#ffdb85',w*.7,g-158,26,26);
      sky.oval('#fff3b4',w*.7,g-158,24,24);
      for(let i=0;i<w*g/9000;i++){
        const x=rng(w),y=rng(g-70);
        for(let k=0;k<9;k++) sky.oval('#ffd59f88',x+rng(68),y,6+rng(12),1+rng(6));
        sky.rect('#ffd99b',x-13,y+5,93);
      }
    }
    p.ctx.drawImage(sky.canvas,0,0);
    far(p,scroll*.16,g-220);
    road(p,scroll,g-72);
    near(p,scroll*.65,g-248);
    for(let i=0;i<Math.floor(w/11);i++){
      const x=(w*10+i*139-scroll*.4-t*15+6*Math.cos(t*2+i))%w;
      const y=(i*117+22*t)%g;
      p.rect(i%2?'#ffbf2b':'#ec5327',x,y,2+Math.sin(6*t+i),2);
      p.rect('#a84329',x+2,y+2);
    }
  };
}
