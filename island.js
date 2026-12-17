import { glow } from './light.js';
import { randomSource } from './pixel.js';
import { ink,light,letters } from './street-art.js';
import { local,limb,skin } from './character.js';
import { flag } from './marine.js';
import { boss1 } from './boss1.js';
import { clamp } from './race.js';
import { runner } from './hero.js';

export function palm(p,x,y,scale,t){
  local(p,x,y);
  const {ctx,line:l,oval:o}=p;
  ctx.scale(scale,scale);
  for(let i=0;i<15;i++){
    const dx=Math.round(i*i*.055);
    l('#603341',dx-4,-i*5,dx-3,-i*5-6,9);
    l('#bd6040',dx-3,-i*5,dx-2,-i*5-4,5);
    l('#ffc165',dx-3,-i*5,dx+1,-i*5+1);
  }
  ctx.translate(12,-70);
  for(let i=0;i<8;i++){
    const d=i%2?1:-1,k=i>>1;
    const dx=d*([24,44,37,19][k]+(d===1?2:0));
    const dy=[32,11,-8,-25][k]+Math.sin(t*2+i)*2+3*d;
    const point=f=>[dx*f,dy*f-(k?16:9)*Math.sin(f*Math.PI)];
    for(let j=1;j<=16;j++){
      const f=j/16,leaf=1+9*Math.sin(f*Math.PI);
      const [x,y]=point(f);
      const [a,b]=point(f-.067);
      const tip=x+leaf*d*.55;
      const bottom=y+leaf*(.8+.24*(j%3));
      l('#123b50',x,y,tip,bottom,2);
      l(k<2?'#137368':'#20975f',x,y-1,tip,bottom-2);
      if(j%2)l(k<2?'#289b67':'#8eca41',x,y-2,tip,bottom-4);
      l(k<2?'#68c143':'#d7e55b',x,y-1,a,b-1);
    }
  }
  for(const a of [-5,2,7]) o('#61353a',a,4+Math.sin(a)*3,4,5);
  ctx.restore();
}

export function island(p,x,w,t){
  local(p,x,0);
  const {oval:o,rect:r,line:l,poly:q}=p;
  const span=w+240;
  const seed=randomSource(944);
  o('#2acac5a0',span,4,span+13,81);
  o('#91fff0',span,4,span+8,78);
  o('#fff9dc',span,2,span+4,78);
  o('#e8a352',span,1,span,78);
  o('#ffda82',span,-4,span-4,72);
  for(let i=0;i<190;i++){
    const dx=6+seed(440),dy=i%2;
    const y=1+(dy?-1:1)*Math.sqrt(1-((span-dx)/span)**2)*77;
    r(i%3?'#fffbd9':'#71f1dc',dx,y+Math.sin(t*3+i*2)*2,3+seed(9));
    r(i%3?'#e79b49':light,dx,y*.65,2+seed(5));
  }
  for(let i=0;i<165;i++){
    const dx=26+seed(382);
    const depth=65*Math.sqrt(1-((span-dx)/span)**2);
    const y=seed(depth*2)-depth-4;
    r(i%3?'#ffc365':'#ffeda1',dx,y,2+seed(6));
    if(i%7===0) r('#e9a057',dx,y+1,2);
  }
  for(const [x,y] of [[74,18],[201,32],[264,16],[306,39]]){
    o('#b8694777',x,y+2,7,2);
    for(let i=0;i<5;i++){
      const a=i*1.257-.2;
      l('#e35d2c',x,y,x+Math.cos(a)*7,y+Math.sin(a)*4,2);
    }
    r('#ff9146',x-1,y-1,4,3);
    r(light,x,y,2);
  }
  for(let j=0;j<18;j++){
    const x=55+j*16;
    o('#b86e4c40',x,-28,11+seed(24),5+seed(9));
  }
  for(let i=0;i<36;i++){
    const dx=62+i*11,dy=-45-seed(16);
    o('#165858',dx,dy,15,16);
    o(i%2?'#25976b':'#439844',dx-2,dy-5,13,11);
    o('#89bd56',dx-4,dy-10,7,5);
    for(let j=0;j<20;j++){
      const a=seed(24)-12,b=seed(16)-8;
      r(b<0?'#cae94e':j%2?'#459641':'#0e7450',dx+a,dy+b-6,2+seed(5),2);
    }
  }
  palm(p,58,-36,.87,t);
  palm(p,232,-38,1.08,t);
  o('#78353366',131,-33,81,10);
  q('#9d474240',[130,-35,153,-35,145,-31,184,-5,90,-5]);
  for(let i=0;i<5;i++){
    const dx=21+i*9;
    r('#e0a061',141-dx,-28+5*i,2*dx,4);
    r('#ffedac',141-dx,-28+5*i,2*dx,2);
  }
  local(p,141,-39);
  flag(p,24,-110,t,1.4);
  r(ink,-63,-57,126,60);
  r('#ffeac1',-60,-55,120,54);
  for(let y=-52;y<0;y+=5) r('#e5b391',-60,y,120);
  for(const y of [-55,-27]){
    for(const a of [-48,-25,0,25,48]){
      r('#944048',a-10,y+3,20,19);
      r(ink,a-7,y+2,14,21);
      r('#337598',a-6,y+4,12,16);
      r('#ffbf56',a-6,y+12,12,8);
      r(light,a-1,y+4,2,17);
      r(light,a-7,y+11,14,2);
    }
  }
  q(ink,[-75,-54,-49,-80,47,-80,75,-54]);
  q('#ce4240',[-69,-56,-48,-78,46,-78,69,-56]);
  for(let y=-76;y<-57;y+=5) r('#ff8751',y*-1-123,y,246+2*y,2);
  q(ink,[-30,-53,0,-87,30,-53]);
  q(light,[-25,-54,0,-83,25,-54]);
  o(ink,0,-66,7,7);
  o('#428daa',0,-66,5,5);
  r(ink,-9,-25,18,25);
  r('#248185',-7,-23,14,23);
  r(light,3,-12,2,2);
  r(ink,-68,-31,136,5);
  r('#ff9254',-67,-31,134,2);
  for(let i=-60;i<=60;i+=24){
    if(!i) continue;
    r('#bf795f',i-3,-29,7,29);
    r(light,i-3,-29,5,29);
  }
  for(let i=0;i<3;i++) r(i%2?light:'#bc7355',-15-i*3,i*3,30+i*6,3);
  for(const a of [-66,65]){
    r('#5f3038',a,-54,3,52);
    r('#ffe3a2',a,-52,1,50);
  }
  for(let i=0;i<23;i++){
    r('#7d3b4299',-56+i*5,-39,2,8);
    r(light,-57+i*5,-39,2,8);
  }
  r('#9d4c40',-63,-40,126,2);
  r(light,-63,-41,126);
  r('#8d453d',-60,-54,120,2);
  r('#eac997',-60,-52,120,2);
  for(const d of [-1,1]) for(let i=0;i<6;i++) {
    o('#227658',d*(31+i*7),-2,9,8);
    o('#79bf55',d*(31+i*7),-6,8,5);
    o('#ef4940',d*(31+i*7),-7,2,2);
  }
  p.ctx.restore();
  p.ctx.restore();
}

function van(p,x,t){
  local(p,x,-6);
  const {rect:r,oval:o,poly:q}=p;
  o('#6633486e',0,4,65,6);
  q(ink,[-60,-1,-60,-30,-40,-34,-23,-56,57,-56,57,-1]);
  q('#e1e9e9',[-58,-5,-58,-28,-38,-32,-21,-54,55,-54,55,-5]);
  q('#304662',[-35,-32,-20,-51,-7,-51,-7,-32]);
  r('#7cbacd',-3,-51,23,19);
  r('#2b405b',23,-51,29,19);
  r('#1a2e47',-58,-22,113,8);
  r('#326fa4',-58,-17,113,3);
  r(light,-22,-55,74,2);
  r('#acbbc5',-57,-8,112,4);
  r('#5c7893',-2,-50,21,4);
  r('#546888',24,-50,27,5);
  q('#baf6ff99',[-26,-44,-21,-50,-15,-50,-28,-33,-34,-33]);
  for(const a of [10,14,39]){
    p.line('#c7f5ff9f',a,-49,a-11,-34,2);
  }
  r('#3a4055',-57,-11,11,5);
  r('#626782',-61,-10,15,4);
  r('#758298',21,-30,1,25);
  r(ink,12,-29,7,2);
  r(ink,24,-29,7,2);
  r('#eb3951',52,-27,4,10);
  r('#ffed87',-59,-27,9,5);
  glow(p,-56,-24,24,'#ffb134cf',.46);
  for(const d of [-1,1]){
    o(ink,d*37,-6,11,11);
    o('#778094',d*37,-6,6,6);
    o(ink,d*37,-6,3,3);
    const color=d*Math.sin(t*25)>0?'#ff3035':'#3e94ff';
    o('#b4bbcd',d*37,-6,5,5);
    o('#595873',d*37,-6,3,3);
    r(light,d*37-2,-10,3);
    r(ink,d*8-8,-63,16,7);
    r(color,d*8-7,-62,14,6);
    glow(p,d*8,-61,32,color+'d1',.76);
    r(light,d*8-6,-61,8,2);
  }
  r(light,-20,-29,40,20);
  letters(p,'IСЕ',-17,-26,ink,2);
  p.ctx.restore();
}

function officer(p,x,t,reach,d){
  local(p,x,2);
  p.ctx.scale(d,1);
  const {rect:r,oval:o}=p;
  for(const side of [-1,1]){
    const a=side*(4+Math.sin(t*14)*6);
    limb(p,[0,-17],[a,-3],'#33435b',6);
    r(ink,a-3,-5,9,5);
  }
  r(ink,-10,-34,20,20);
  r('#354659',-8,-33,16,15);
  r('#5a7393',-7,-33,12,2);
  r('#1a2b46',-2,-31,2,15);
  r('#617393',-9,-19,18,3);
  r('#ecad41',0,-19,4,3);
  for(const a of [-9,-6,6]) r(ink,a,-20,2,6);
  o('#ffce4b',-4,-29,2,3);
  o(ink,0,-40,9,9);
  r(skin,-5,-43,12,6);
  r(ink,3,-42,2,3);
  r('#2c3851',-9,-50,17,8);
  r(ink,-9,-45,22,3);
  r('#5b6d84',-7,-50,13,2);
  r('#ffd764',-1,-49,4,3);
  r('#632d34',-5,-38,11,2);
  r('#517f97',0,-43,6,4);
  r(light,1,-43,3);
  r('#fa995b',7,-39,2,2);
  limb(p,[0,-29],[8+10*reach,-22],'#202a40',5);
  o(ink,9+10*reach,-22,3,3);
  p.ctx.restore();
}

export function ending(p,x,w,t,won){
  const elapsed=t-40.5;
  if(won){
    p.oval('#74324366',x-4,1,18,3);
    runner(p,x,0,0,'walk');
    if(elapsed>=2){
      const walk=clamp((elapsed-2)/1.65);
      boss1(p,w+35+(x+80-w-35)*walk,1,walk*1.65);
    }
    return;
  }
  const drive=clamp((elapsed-.45)/1.42);
  const car=Math.min(w-58,x+85)+(w-x+65)*(1-drive)**2;
  van(p,car,t);
  const run=clamp((elapsed-1.87)/1.25);
  const cuff=clamp((elapsed-3.12)/.4);
  const escort=clamp((elapsed-3.52)/.98);
  const hero=x+escort*(car-x-32);
  runner(p,hero,0,escort,'walk');
  if(elapsed>=1.87){
    for(const d of [-1,1]){
      officer(p,car-20+24*d+(hero+17*d-car+20-24*d)*run,run+escort,cuff,-d);
    }
    if(cuff>.5){
      p.rect(ink,hero-11,-23,23,5);
      p.rect('#b7cde0',hero-10,-22,21,3);
      for(const d of [-1,1]) p.oval(light,hero+7*d,-21,3,3);
    }
  }
}
