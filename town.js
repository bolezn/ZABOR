import { wash,glow,glint } from './light.js';
import { cloud } from './sky.js';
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
  for(let i=0;i<5;i++){
    const a=x+4+i*28;
    wash(p,a+2,y-24,17,15,['#ffe795','#ff9850','#763149']);
    for(let k=0;k<6;k++) r('#30263e',a+2+k*3,y-9,2,-rng(11));
    r('#312b47',a+10,y-24,1,16);
    r('#fff2a5',a+3,y-21,6);
    r('#492942',a,y-18,20);
    glow(p,a+9,y-21,17,'#ffb0264d');
  }
  for(const a of [x+2,x+w-5]){
    r('#4d4761',a,y-h+6,3,h-10);
    r('#c78b72',a+1,y-h+6,1,h-10);
    for(let j=0;j<h-10;j+=20) r('#342d49',a-1,y-h+5+j,5,2);
  }
  for(let i=0;i<16;i++){
    const a=x-1+i*9;
    const c=i%2?'#f8d49f':accent;
    p.poly(c,[a+1,y-31,a+10,y-31,a+8,y-22,a-1,y-22]);
    r(i%2?'#bc7f60':'#51243b',a-1,y-22,9,3);
  }
  p.poly('#321c484d',[x-24,y-5,x-24,y-h+3,x+w,y-29,x+w,y]);
  r(accent,x-2,y-32,w+3,6);
  r(sun,x-2,y-32,w+3);
  r('#37223d95',x+33,y-39,name.length*6+10,13);
  sign(p,x+35,y-41,name,accent);
  glow(p,x+55,y-36,34,'#ffab3d40',.48);
  for(let j=0;j<floors;j++){
    const v=y-32-(j+1)*23;
    for(let i=0;i<6;i++) {
      const a=x+i*23+5;
      if(rng(3)===0){
        wash(p,a+1,v+6,12,8,['#fff0ad','#ffb663','#ac6351']);
        r('#642f44',a+6,v+6,1,8);
        r('#714155',a+1,v+9,12);
        glow(p,a+6,v+9,12,'#ffc34751');
      }else{
        l('#ec90857a',a+1,v+12,a+5,v+6);
        l('#ffd29999',a+8,v+11,a+11,v+6,2);
      }
    }
  }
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
    p.poly('#fff0a51c',[pole-26,67,pole-11,67,pole+11,186,pole-61,186]);
    glow(p,pole-18,70,42,'#ffab3eac');
    glow(p,pole-18,70,16,'#fffd91bf');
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
  for(let i=0;i<500;i++){
    const x=rng(672),y=rng(42);
    r(i%2?'#43304769':'#b8a2ac5c',x,y,rng(13)+2);
  }
  for(let i=0;i<6;i++){
    const x=i*112;
    p.poly('#ffdd8e30',[x+42,0,x+130,0,x-91,h,x-194,h]);
    if(i%2) {
      r('#3a3042',x,45,24,5);
      for(let j=0;j<7;j++)r('#938498',x+2+j*3,45,1,5);
    }
  }
  wash(p,0,49,672,h-49,['#ffc46d33','#64336422','#1d193ce6']);
  for(let i=0;i<340;i++){
    const x=rng(672),y=rng(3)?45+rng(10):49+rng(Math.max(1,h-49));
    const a=['#a64125','#d06626','#f4a423','#f8c13a'][rng(4)];
    r('#491f3e99',x-1,y+2,6);
    r(a,x,y,3+rng(3),2);
    r(a,x+1,y-1,2,4);
    r('#ffdf84',x+1,y-1,2);
    r('#9e402b',x+3,y+1,2);
  }
}

function distance(p) {
  const rand=randomSource(100);
  for(let i=0;i<2;i++){
    for(let x=0;x<960;x+=60) {
      const top=25+rand(75)+i*25;
      const c=i?'#895776':'#cb7778';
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
  const trees=strip(944,96,(p)=>{
    const rand=randomSource(65);
    for(let i=0;i<190;i++){
      const x=rand(944),y=73+rand(28);
      p.oval('#261934',x,y,18,14);
      for(let k=0;k<4;k++){
        const a=x+rand(26)-13, b=y-rand(20);
        p.oval(k%3?'#481f40':'#692642',a,b,8,7);
        p.rect('#a64334',a-4,b-6,9,2);
        p.rect('#da622c',a,b-8,3,2);
      }
    }
  });
  let road, sky, oldHeight=0, oldWidth=0;
  return function paint(p,g,scroll,t) {
    const {width:w,height:h}=p.canvas;
    if(h!==oldHeight||w!==oldWidth){
      oldHeight=h;
      oldWidth=w;
      road=strip(672,h-g+73,pavement);
      sky=pixelCanvas(w,h);
      const sx=w*.69,sy=g-163;
      wash(sky,0,0,w,g-67,['#6d467f','#d96683','#ff8758','#ffcb63','#ffd6a2']);
      const rng=randomSource(564);
      for(let i=0;i<w*g/5200;i++){
        const y=rng(g-76);
        cloud(sky,rng(w+30)-40,y,30+rng(88),6+rng(14),['#a3437466','#de6584','#ffc67e'],rng(4617));
      }
      glow(sky,sx,sy,140,'#ffb639ff');
      glow(sky,sx,sy,66,'#ffef7df5');
      sky.oval('#fff6b8',sx,sy,23,23);
      for(let i=0;i<9;i++)sky.rect('#ffdb80a8',sx-39+rng(36),sy+rng(19),15+rng(49));
    }
    p.ctx.drawImage(sky.canvas,0,0);
    far(p,scroll*.16,g-191);
    road(p,scroll,g-72);
    p.ctx.save();
    p.ctx.translate(0,g-55);
    p.ctx.scale(1,.83);
    near(p,scroll*.65,-194);
    p.ctx.restore();
    wash(p,0,g-144,w,97,['#61345500','#5329525e','#361e4b50']);
    const sx=w*.69;
    for(const [u,v] of [[-21,-4],[0,40],[52,60]]){
      p.poly('#ffcb6b12',[sx+u,g-192,sx+v,g-192,sx-105+v*1.6,g,sx-105+u*1.6,g]);
    }
    glow(p,sx,g-163,101,'#ffb347a0');
    glow(p,sx,g-156,48,'#ffe67866');
    trees(p,scroll*1.41,Math.max(h-94,g+11));
    for(let i=0;i<Math.floor(w/11);i++){
      const x=(w*10+i*139-scroll*.4-t*15+6*Math.cos(t*2+i))%w;
      const y=(i*117+22*t)%g;
      p.rect(i%2?'#ffbf2b':'#ec5327',x,y,2+Math.sin(6*t+i),2);
      p.rect('#a84329',x+2,y+2);
      if(Math.sin(t*5+i*22)>.98)glint(p,x,y,1,'#ffca65');
    }
  };
}
