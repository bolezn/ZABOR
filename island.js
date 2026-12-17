import { ink,light,letters } from './street-art.js';
import { local,limb,skin } from './character.js';
import { flag } from './marine.js';
import { boss1 } from './boss1.js';
import { clamp } from './race.js';
import { runner } from './hero.js';

export function palm(p,x,y,scale,t){
  local(p,x,y);
  const {ctx,poly:q,line:l,oval:o}=p;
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
    const x=d*(43-k*7),y=18-k*14+Math.sin(t*2+i)*3;
    q('#174355',[0,0,x*.45,y*.65-14,x*.85,y-10,x,y,x*.68,y-5,x*.61,y+1,x*.31,y*.46,0,6]);
    l(k>1?'#99cb4a':'#28a074',0,0,x*.45,y*.65-12,4);
    l('#50b656',x*.45,y*.65-12,x*.84,y-8,3);
  }
  for(const a of [-5,2,7]) o('#61353a',a,4+Math.sin(a)*3,4,5);
  ctx.restore();
}

export function island(p,x,w,t){
  local(p,x,0);
  const {oval:o,rect:r,line:l,poly:q}=p;
  const span=w+240;
  o('#91fff0',span,4,span+8,78);
  o('#e8a352',span,1,span,78);
  o('#ffda82',span,-4,span-4,72);
  for(let i=0;i<85;i++) r(i%2?'#eea258':light,24+i*67%400,((i*37)%77)-37,2+i%4);
  for(let i=0;i<36;i++){
    const dx=62+i*11,dy=-49-i*19%14;
    o('#165858',dx,dy,15,16);
    o(i%2?'#25976b':'#439844',dx-2,dy-5,13,11);
    o('#89bd56',dx-4,dy-10,7,5);
    r('#d4db65',dx-8,dy-13,5,2);
  }
  palm(p,58,-36,.87,t);
  palm(p,232,-38,1.08,t);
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
  q(ink,[-60,-1,-60,-30,-40,-34,-23,-56,57,-56,57,-1]);
  q('#e1e9e9',[-58,-5,-58,-28,-38,-32,-21,-54,55,-54,55,-5]);
  q('#304662',[-35,-32,-20,-51,-7,-51,-7,-32]);
  r('#7cbacd',-3,-51,23,19);
  r('#2b405b',23,-51,29,19);
  r('#1a2e47',-58,-22,113,8);
  r('#326fa4',-58,-17,113,3);
  r('#ffed87',-59,-27,9,5);
  for(const d of [-1,1]){
    o(ink,d*37,-6,11,11);
    o('#778094',d*37,-6,6,6);
    o(ink,d*37,-6,3,3);
    const color=d*Math.sin(t*25)>0?'#ff3035':'#3e94ff';
    r(color,d*8-7,-62,14,6);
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
  o('#ffce4b',-4,-29,2,3);
  o(ink,0,-40,9,9);
  r(skin,-5,-43,12,6);
  r(ink,3,-42,2,3);
  r('#2c3851',-9,-50,17,8);
  r(ink,-9,-45,22,3);
  r('#ffd764',-1,-49,4,3);
  limb(p,[0,-29],[8+10*reach,-22],'#202a40',5);
  o(ink,9+10*reach,-22,3,3);
  p.ctx.restore();
}

export function ending(p,x,w,t,won){
  const elapsed=t-40.5;
  if(won){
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
