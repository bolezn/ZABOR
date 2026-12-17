import { glow,wash } from './light.js';
import { pixelCanvas,randomSource } from './pixel.js';
import { ink,light,letters } from './street-art.js';
import { local } from './character.js';
import { col,row } from './duel.js';

function windowBay(p,x,y,n){
  local(p,x,y);
  const {rect:r,oval:o,poly:q,line:l}=p;
  const rand=randomSource(359+n*131);
  const arch=(radius,c)=>{
    o(c,0,-38,radius,radius);
    r(c,-radius,-38,radius*2+1,36);
  };
  arch(31,'#151326');
  arch(29,'#905140');
  arch(27,'#f9b561');
  arch(26,'#341d39');
  arch(24,'#31549a');
  wash(p,-24,-42,49,39,['#2d5798','#5bb6ca','#815ea1','#343161']);
  for(let i=0;i<42;i++){
    const a=rand(41)-20,b=rand(44)-22;
    if(a*a+b*b<520)r('#defef9',a,-38+b);
  }
  if(n===2){
    glow(p,7,-46,24,'#70ffffaf');
    o('#fffed0',7,-46,9,9);
    o('#619ed4',11,-49,7,7);
  }
  for(let i=0;i<49;i++) {
    const z=8+Math.round(Math.sin(i*.22+n)*3)+rand(4);
    r('#332d56',i-24,-4-z,1,z);
    if(rand(4)===1) r('#fca751',i-24,-7-rand(6));
  }
  for(const a of [-10,10])r('#271f3d',a,-60,2,56);
  for(const d of [-1,1]){
    l('#231733',0,-38,20*d,-50,2);
    for(let i=0;i<4;i++){
      const u=32-i*4;
      q(['#361437','#671339','#981e43','#d83a42'][i],[u*d,-65,(u-8)*d,-66,(u-12)*d,-51,(u-4)*d,-29,(u-12)*d,-2,(u+1)*d,-2]);
    }
    r('#f6a954',d*25-7,-31,15,3);
    l('#ffe683',d*24,-28,d*17,-20);
    r('#ffa133',d*17-1,-21,3,5);
  }
  r('#241737',-1,-62,3,57);
  r('#231938',-22,-39,45,3);
  r('#9b674d',-22,-39,44);
  r('#673448',-36,-6,72,5);
  r('#f5ae5d',-36,-7,72,2);
  glow(p,0,-33,64,'#448ef750');
  q('#94dcff15',[-17,-36,10,-36,38,12,-3,12]);
  p.ctx.restore();
}

function banner(p,x,y,portrait){
  local(p,x,y);
  const {rect:r,oval:o,poly:q,line:l}=p;
  if(portrait){
    for(const [z,c] of [[36,ink],[34,'#af5a31'],[32,'#ffb343'],[30,'#562d39'],[27,'#1b1529']]){
      r(c,-z,-z-34,z*2,z*2);
    }
    wash(p,-26,-60,52,52,['#572041','#a63a35','#40243c']);
    q('#412039',[-25,-8,-18,-22,-9,-28,9,-28,18,-22,25,-8]);
    o('#291932',0,-34,14,13);
    for(const d of [-1,1]){
      l('#4b2531',d*6,-40,d*15,-56,4);
      l('#eeb05a',d*6,-40,d*15,-56,2);
      l('#ffdb82',d*12,-49,d*20,-53,2);
      l('#ffdb82',d*14,-52,d*10,-57,2);
      o('#d58b39',15*d,-41,5,3);
      r('#ffc85c',d*6-1,-36,4,2);
      l('#ea8738',d*13,-20,d*2,-9,2);
      r('#ffcc63',d*30-2,-66,4,4);
    }
    o('#be7436',0,-29,7,5);
    o('#962139',0,-32,4,3);
    r('#f7b350',-7,-68,14,2);
    r('#f7b350',-7,-3,14,2);
    r('#ffbd6a',-3,-20,6,5);
  }else{
    for(const d of [-1,1]){
      l(ink,-d*29,-13,d*31,-59,6);
      l('#8681a0',-d*29,-13,d*31,-59,3);
      l('#ffd793',-d*26,-24,-d*15,-10,3);
    }
    q('#e58f42',[-22,-64,23,-64,22,-14,0,1,-22,-14]);
    q('#811639',[-20,-64,21,-64,20,-16,0,-2,-20,-16]);
    r('#a62248',-11,-64,22,47);
    r('#e49e4e',-30,-66,60,3);
    for(const d of [-1,1]){
      l('#e9984c',0,-27,d*13,-44,3);
      l('#e9984c',d*5,-34,d*6,-48,2);
      l('#e9984c',d*9,-38,d*16,-38,2);
      o('#ffbe54',d*31,-65,3,3);
    }
    q('#ffc963',[0,-41,6,-34,0,-18,-6,-34]);
  }
  p.ctx.restore();
}

function estate(p,w,h,ox,oy){
  const rand=randomSource(2301);
  const {rect:r,line:l,oval:o}=p;
  for(let j=0;j<3;j++){
    const y=row(j*4)+20;
    wash(p,-ox,y-85,w,28,['#0f0a2dd1','#100b2300']);
    wash(p,-ox,y-27,w,24,['#200d2700','#190e28b5']);
    for(let x=0;x<=480;x+=120){
      glow(p,x,y-55,52,'#ff7914a0');
      glow(p,x,y-55,17,'#ffdc6694');
      r('#ffffac',x-1,y-59,3,8);
      for(const d of [-1,1]){
        l('#a86641',x,y-40,x+d*9,y-46,2);
        r('#ffd469',x+d*9-1,y-50,3,6);
      }
    }
    for(const d of [-1,1]){
      const x=240+d*256;
      for(let i=0;i<5;i++){
        r('#482443',x-9+i*4,y-75,2,62);
        r('#ec9f4b',x-8+i*4,y-75,1,62);
      }
      glow(p,x,y-34,18,'#ff943853',2);
      for(let a=0;a<ox-45;a+=54){
        const edge=x+d*(49+a);
        if((j+Math.floor(a/54))%3===0){
          r('#22132b',edge-21,y-81,43,78);
          wash(p,edge-18,y-78,37,73,['#862034','#51112e','#211633']);
          for(let k=0;k<6;k++) r('#4d132e',edge-17+k*6,y-78,2,72);
          for(let k=-1;k<=1;k++){
            const h=14+rand(10),z=edge+k*8;
            r('#f5af64',z-2,y-9-h,4,h);
            o('#ffe486',z,y-12-h,2,4);
            glow(p,z,y-12-h,18,'#f76816cc');
          }
        }else{
          for(let i=0;i<20;i++)r('#130d26a1',edge-21+rand(39),y-6-rand(66),rand(7)+1,rand(6)+1);
        }
        for(let i=0;i<17;i++){
          const v=rand(17);
          r(i%2?'#37605a':'#53805c',edge-19+rand(13),y-82+v,4,4);
        }
      }
    }
  }
  for(let i=0;i<70;i++){
    const a=rand(w)-ox,b=rand(h)-oy;
    if(b<28||b>351) o('#ffce4740',a,b,1,1);
  }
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
    for(let k=0;k<4;k++){
      const id=j*4+k;
      if([1,4,7,9,10].includes(id)) banner(p,col(k),y-17,id===1);
      else windowBay(p,col(k),y-17,id);
    }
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
  estate(p,w,h,ox,oy);
  r('#110a2c3d',-ox,-oy,w,h);
  wash(p,-ox,-oy,ox+17,h,['#110828ce','#1b0c2600'],true);
  wash(p,463,-oy,ox+17,h,['#1b0c2600','#110828ce'],true);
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
  r('#ffe187',39,2,2,5);
  r('#482639',28,8,7,4);
  r('#ffcb5b',29,8,5,2);
  r('#f1a039',30,13,3,2);
  r('#ffe499',5,4,3,2);
  r('#fff6bf',28,1,6);
  r('#a44321',12,3,9);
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
      wash(p,x-44,y-48,88,48,[color+'00',color+'95']);
      p.rect(color,x-44,y-2,88,3);
      for(const d of [-1,1]){
        p.line('#fff5b4',x+34*d,y-9,x+41*d,y-2,2);
        p.rect(color,x+43*d,y-24,2,22);
      }
      p.oval(ink,x,y-51,10,10);
      letters(p,'!',x-5,y-58,color,2);
    }
  }
}
