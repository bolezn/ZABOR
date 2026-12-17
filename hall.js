import { pixelCanvas } from './pixel.js';
import { ink,light,letters } from './street-art.js';
import { local } from './character.js';
import { col,row } from './duel.js';

function windowBay(p,x,y,n){
  local(p,x,y);
  const {rect:r,oval:o,poly:q,line:l}=p;
  r('#341f37',-35,-65,70,69);
  r('#ac6646',-33,-64,66,66);
  r('#f8be74',-31,-62,62,62);
  r('#326283',-28,-59,56,52);
  for(const [a,c] of [[-53,'#6093ae'],[-46,'#ffb380'],[-37,'#ee7963'],[-29,'#844663'],[-26,'#2c627b']]) r(c,-28,a,56,-7-a);
  if(n%4===2) o('#ffefad',10,-37,7,7);
  for(let i=0;i<8;i++)r('#efa889',-26+i*7%40,-24+i*2,4+i%6);
  for(const d of [-1,1]){
    l('#223149',d*21,-9,d*17,-34,2);
    for(let i=0;i<5;i++){
      const a=i*1.25;
      l('#223149',d*17,-34,d*17+10*Math.cos(a),-34+7*Math.sin(a),2);
    }
    for(const [c,a] of [['#651f40',0],['#aa2c47',3],['#ec5251',6]]){
      const edge=d*(33-a);
      q(c,[edge,-65,d*(8+a),-65,d*(15+a),-51,d*(25+a/2),-31,d*(19+a),-3,edge,-3]);
    }
    r('#ffb949',d*27-6,-30,12,4);
    l('#ffdb84',d*26,-29,d*21,-21,2);
  }
  r('#462b43',-2,-60,4,54);
  r('#462b43',-21,-39,42,3);
  r('#fdda90',-35,-66,70,3);
  r('#7b4341',-36,-6,72,5);
  r('#ffca7c',-36,-7,72,2);
  p.ctx.restore();
}

function lamp(p,x,y){
  const {rect:r,oval:o}=p;
  for(let i=3;i>0;i--)o('#ffb22a12',x,y,i*9,i*11);
  r('#432338',x-3,y-5,6,23);
  r('#e39048',x-1,y,2,16);
  o('#ffa442',x,y,6,9);
  o('#ffed93',x,y-1,4,7);
  r('#fffcd6',x-1,y-6,3,10);
  r('#72333b',x-7,y+6,15,3);
  r('#ffca69',x-6,y+6,13);
}

export function interior(w,h,ox,oy){
  const p=pixelCanvas(w,h);
  const {rect:r,poly:q,oval:o,ctx}=p;
  r('#21182f',0,0,w,h);
  ctx.translate(ox,oy);
  for(let i=-ox;i<w;i+=14){
    r('#39203b',i,-oy,11,h);
    r('#56263c',i,-oy,2,h);
  }
  if(oy>105){
    const y=20-Math.min(104,oy*.38);
    for(const d of [-1,1]){
      const x=240+d*192;
      r('#6c353c',x-24,-oy,48,oy+35);
      r('#d19653',x-21,-oy,3,oy+35);
      r('#d19653',x+18,-oy,3,oy+35);
      lamp(p,x,y+14);
      q('#792437',[x-34,345,x+34,345,x+26,448,x,469,x-26,448]);
      q('#ffb961',[x-20,400,x,375,x+20,400,x,431]);
      q('#8a2c39',[x-13,400,x,383,x+13,400,x,421]);
    }
    r('#f3ae5b',239,-oy,3,oy+y);
    for(let i=-3;i<=3;i++){
      const x=240+i*24,z=y+32-Math.abs(i)*8;
      p.line('#ad6139',240,y,x,z,4);
      p.line('#ffbe60',240,y,x,z,2);
      lamp(p,x,z-8);
      q('#ffdb85',[x-3,z+10,x+3,z+10,x,z+21]);
    }
    for(let i=0;i<8;i++){
      r('#663047',99-i*6,370+9*i,282+12*i,8);
      r('#b65443',120-i*6,370+9*i,240+12*i,2);
      r('#ffb452',110-i*6,370+9*i,5,8);
      r('#ffb452',365+i*6,370+9*i,5,8);
    }
  }
  for(let j=0;j<3;j++){
    const y=row(j*4)+20;
    r(['#2c4354','#314c50','#49324b'][j],-ox,y-91,w,90);
    for(let x=-ox;x<w;x+=12){
      r('#17163240',x,y-90,2,90);
      for(let k=0;k<4;k++){
        const a=y-81+k*15;
        q('#ffe7a611',[x+3,a,x+6,a-5,x+9,a,x+6,a+5]);
      }
    }
    r('#482438',-ox,y-27,w,26);
    for(let x=-ox;x<w;x+=22){
      r('#8a4644',x,y-25,20,20);
      r('#572a3a',x+2,y-22,16,15);
    }
    r('#d6824b',-ox,y-28,w,3);
    for(let k=0;k<4;k++) windowBay(p,col(k),y-17,j*4+k);
    for(let x=0;x<=480;x+=120)lamp(p,x,y-55);
    for(const d of [-1,1]){
      const x=240+d*256;
      r(ink,x-14,y-92,28,92);
      r('#904444',x-11,y-92,22,92);
      r('#ce7250',x-8,y-92,7,92);
      r('#ffbe73',x-8,y-92,2,92);
      for(const z of [-85,-14]){
        r('#492239',x-17,y+z,34,11);
        r('#ffce77',x-16,y+z,32,3);
        r('#be6445',x-14,y+z+4,28,4);
      }
      for(let a=0;a<ox-36;a+=54){
        const edge=x+d*(49+a)-22;
        r('#23192d',edge,y-81,45,79);
        for(let shelf=0;shelf<3;shelf++){
          const base=y-7-23*shelf;
          for(let i=0;i<8;i++){
            const size=10+(i*7+shelf+j)%10;
            r(['#a94943','#45716c','#aa7243','#664365'][(i+shelf)%4],edge+3+i*5,base-size,4,size);
            r('#eebb72',edge+3+i*5,base-4,4);
          }
          r('#99523b',edge,base,45,3);
        }
      }
    }
    r(ink,-ox,y-3,w,13);
    r('#df9655',-ox,y-3,w,3);
    r('#854443',-ox,y,w,4);
    for(let x=-ox;x<w;x+=39) r('#52293a',x,y-3,2,7);
    r('#ffda81',-ox,y-3,w);
  }
  for(const y of [41,333]){
    r(ink,-ox,y-6,w,12);
    r('#aa5141',-ox,y-4,w,7);
    r('#ffb55c',-ox,y-4,w,2);
    for(let x=4;x<480;x+=16)r('#ef9255',x,y,8,2);
  }
  for(let i=0;i<5;i++){
    const y=339+i*6;
    r('#77403b',-ox,y,w,5);
    r('#c07949',-ox,y,w);
    r('#942741',30-i*10,y,420+i*20,6);
    r('#ffae52',35-i*10,y,410+i*20,1);
  }
  return p.canvas;
}

export function half(p,x,y,d,angle=0){
  local(p,x,y);
  const {rect:r,ctx,poly:q}=p;
  ctx.rotate(angle);
  ctx.scale(d,1);
  r(ink,26,2,9,17);
  r('#9b482e',28,2,5,15);
  r('#ff9e43',29,2,2,14);
  r(ink,24,16,13,4);
  r('#ffbf56',26,17,9,2);
  q(ink,[-3,0,43,0,43,9,-3,9,1,6,-3,4,1,3]);
  r('#b4542b',0,1,41,6);
  r('#f49135',1,1,40,3);
  r('#fff495',0,1,41);
  r('#813928',9,5,16);
  r('#ffb351',32,5,5);
  ctx.restore();
}

export function tables(p,s){
  for(let i=0;i<12;i++){
    const x=col(i),y=row(i);
    if(!s.broken.has(i)){
      half(p,x,y,1);
      half(p,x,y,-1);
      p.rect('#ffcb5c',x-4,y+1,8,3);
    } else {
      const age=i===s.crack?s.time-s.impact:1;
      const split=Math.min(1,age*4);
      half(p,x+2*split,y+13*split,1,-.28*split);
      if(age<.34) half(p,x-7*split,y+12*split,-1,.32*split);
      p.rect('#632d27',x-36,y+14,21,3);
      p.rect('#f2a13d',x-28,y+13,8,2);
    }
    if(i===s.target&&['warn','flight','hammer'].includes(s.phase)){
      const color=Math.floor(s.time*9)%2?'#ff3e37':'#ffb835';
      p.rect(color+'55',x-44,y-48,88,48);
      p.rect(color,x-44,y-2,88,3);
      p.oval(ink,x,y-51,10,10);
      letters(p,'!',x-5,y-58,color,2);
    }
  }
}
