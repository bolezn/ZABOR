import { pixelCanvas,randomSource } from './pixel.js';
import { glow,wash } from './light.js';
import { cloud } from './sky.js';
import { structure } from './tower.js';
import { flag } from './marine.js';
import { local } from './character.js';
import { ink,light } from './street-art.js';

const tower=pixelCanvas(100,182);
tower.ctx.translate(45,180);
structure(tower);

export function watch(p,x,y,s,t){
  local(p,x,y);
  p.ctx.scale(s,s);
  p.ctx.drawImage(tower.canvas,-45,-180);
  flag(p,-12,-173,t,1.8);
  glow(p,44,-111,9,'#ff4536bc');
  p.ctx.restore();
}

export function terrain(w,h,H,c,lane){
  const p=pixelCanvas(w,h),rand=randomSource(603);
  const {rect:r,oval:o,poly:q}=p;
  wash(p,0,0,w,H,['#484c9c','#de6b94','#ffa163','#ffdb87']);
  const sun=w*.715;
  glow(p,sun,H-36,110,'#ffb239ff');
  o('#fff490',sun,H-36,26,26);
  o('#ffffd9',sun,H-36,23,23);
  for(let i=0;i<w/28;i++){
    cloud(p,rand(w+70)-50,rand(H-8),26+rand(81),5+rand(9),['#ffdea2','#f79580','#c66483'],i+886);
  }
  for(let i=0;i<3;i++){
    let noise=0;
    for(let x=0;x<w;x++){
      noise=noise*.91+(rand(3)-1)*1.3;
      const a=1-Math.exp(-(((x-sun)/68)**2));
      const n=Math.max(0,Math.round(a*(27-i*9+11*Math.sin(x*.027+i*4)+noise)));
      r(['#dc7576','#a45170','#654063'][i],x,H-n,1,n+1);
      if(n>4&&rand(6)===0)r('#ffb15e80',x,H-n,1,3);
    }
  }
  for(let i=0;i<60;i++){
    const x=c-76+rand(165),y=H-rand(18);
    r('#5f3b61',x,y,13,H-y);
    r('#fa9958',x,y,12);
    r('#ffd179',x+2,y+3,4,2);
  }
  wash(p,0,H,w,h-H,['#ffb165','#cc6b49','#763847']);
  if(!lane){
    wash(p,0,H,w,h-H,['#ffd281','#f57857','#833753']);
    wash(p,0,H,w,h*.36,['#ffdb86','#52bac3','#226898']);
    for(let i=0;i<1300;i++){
      const x=rand(w),y=H+rand(h*.35);
      r(Math.abs(x-sun)<rand(55)?'#fff5bc':'#ffe6c663',x,y,3+rand(14));
    }
    return p.canvas;
  }
  const k=(h-H)/(.74*h-H);
  const edge=c+lane*2.35*k;
  wash(p,c,H,w-c,h-H,['#ffc57d','#28b7c1','#2d70a4','#443779']);
  for(let i=0;i<1300;i++){
    const x=c+rand(w-c),y=H+rand(h-H);
    r(Math.abs(x-sun)<rand(55)?'#fff5bc':'#ffe6c663',x,y,3+rand(14));
  }
  q('#fff4bb',[c,H,edge+20,h,0,h,0,H]);
  q('#ef984f',[c,H,edge,h,0,h,0,H]);
  for(let y=H;y<h;y++){
    const s=(y-H)/(.74*h-H);
    const a=lane*s;
    r('#f8b969',c-a*1.95,y,4.15*a);
    r('#c77a4e',c-a*1.56,y,3.12*a);
    r('#e79451',c-a*1.51,y,3.02*a);
    for(const d of [-1,1]){
      r('#ffc579',c+d*a*1.5,y,3*s);
      r('#963e3844',c+d*a*.5-2*s,y,5*s);
    }
  }
  for(let i=0;i<2500;i++){
    const x=rand(w),y=H+rand(h-H);
    const s=(y-H)/(.74*h-H);
    if(x>c+lane*2.35*s)continue;
    r(i%4?'#6c224021':'#ffd4897e',x,y,1+rand(4)*s);
  }
  for(let i=0;i<70;i++){
    const x=c-rand(w*.52),y=H+rand(42);
    if(x>c-fenceWidth(y))continue;
    o('#984554',x,y,13,6);
    o('#b8584e',x-3,y-3,10,6);
    r('#e97e55',x-9,y-8,11,2);
  }
  function fenceWidth(y){return 1.85*lane*(y-H)/(.74*h-H)}
  wash(p,0,H,w,h-H,['#fff49933','#f74a2e00','#43163a60']);
  return p.canvas;
}

function cactus(p,x,y,s){
  local(p,x,y);
  p.ctx.scale(s,s);
  const {rect:r,oval:o}=p;
  o('#76354380',-15,0,27,4);
  for(const [a,b,n] of [[-5,-65,65],[-21,-42,21],[12,-53,24]]){
    r('#224249',a,b,11,n);
    o('#224249',a+5,b,5,5);
    r('#31805e',a+2,b-2,8,n);
    r('#92b843',a+7,b-2,2,n-1);
    if(a!==-5)r('#224249',Math.min(a,2),b+n-3,20,7);
    r('#f85849',a+2,b-8,6,6);
    r('#ffcb5b',a+4,b-8,3,2);
  }
  p.ctx.restore();
}

export function track(p,w,h,H,c,lane,t){
  const {rect:r,poly:q,line:l}=p;
  const depth=.74*h-H;
  const fence=lane*1.85;
  if(!lane){
    wash(p,0,H,w,h-H,['#ffd281','#f57857','#833753']);
    wash(p,0,H,w,h*.36,['#ffdb86','#52bac3','#226898']);
    for(let i=0;i<1300;i++){
      const x=rand(w),y=H+rand(h*.35);
      r(Math.abs(x-sun)<rand(55)?'#fff5bc':'#ffe6c663',x,y,3+rand(14));
    }
    return p.canvas;
  }
  const k=Math.max((h-H)/depth,c/fence+1);
  const at=z=>1/(1+z*.91);
  const travel=t*8;
  for(let i=0;i<w*.3;i++){
    const x=c+i*107%(w-c),y=H+(i*29+6*t)%(h-H);
    if(x>c+2.35*lane*(y-H)/depth+20)
      r('#fff9dc88',x,y,3+i%8);
  }
  for(let i=0;i<380;i++){
    const s=at(((i*1.37-t+50)%5)-.54);
    const x=c+((i*179)%427/100-1.95)*lane*s;
    const y=H+depth*s;
    r(i%4?'#8f373944':'#ffe483ad',x,y,Math.max(1,(2+i%8)*s),Math.max(1,s*1.4));
  }
  for(let i=Math.ceil(travel+66);i>=travel-5;i--){
    const z=(i-travel)/8,s=at(z),y=H+depth*s;
    if(i%3===0){
      const f=at(z+.14);
      for(const d of [-1,1])q('#ffdd91',[c+d*lane*s*.5-2*s,y,c+d*lane*s*.5+2*s,y,c+d*lane*f*.5+2*f,H+depth*f,c+d*lane*f*.5-2*f,H+depth*f]);
    }
    if(i%32===0)watch(p,c-(fence+41)*s,y,s*1.65,t);
    if(i%9===0)cactus(p,c+lane*(1.76+.18*Math.sin(i))*s,y,s*(.63+.32*Math.sin(i*7)));
    if(i%4===0){
      const x=c+lane*(1.68+.21*Math.cos(i))*s;
      for(let j=0;j<7;j++){
        l(j%2?'#627535':'#8c9338',x,y,x+(j-3)*3*s,y-(9+7*Math.sin(j*8))*s,2*s);
      }
    }
  }
  const height=Math.min(141,depth*.84);
  const end=c-fence*k;
  q('#452742',[c,H,end,H+depth*k,end,H+(depth-height)*k]);
  for(let i=Math.ceil(travel+80);i>=travel-8;i--){
    const z=(i-travel)/8,s=at(z),x=c-fence*s;
    const dx=c-fence*at(z+.125)-x;
    const y=H+depth*s,top=H+(depth-height)*s;
    if(x+dx<0)break;
    q('#49214540',[x,y,x+dx,y-dx*depth/fence,x+dx+62*s,y+14*s,x+62*s,y+18*s]);
    r('#8a3c40',x,top,dx*.83,y-top);
    if(dx>9){
      r('#6c313f',x+dx*.53,top,dx*.19,y-top);
      r('#fca15c',x+dx*.28,top,1,y-top);
      for(let j=0;j<3;j++){
        r('#49273d',x+dx*.4,top+s*(12+j*47),3*s,3*s);
        r('#ffb45c',x+dx*.4,top+s*(12+j*47),2*s,s);
      }
    }
    r('#ea7641',x,top,Math.max(1,dx*.2),y-top);
    r('#ffbc59',x,top,dx,3*s);
    if(i%4===0){
      r(ink,x,top-18*s,5*s,y-top+18*s);
      r('#fd9041',x,top-18*s,2*s,y-top+18*s);
      r(light,x,top-18*s,5*s,3*s);
    }
  }
  for(const v of [0,14,54,height-6,height+9,height+15]){
    l(ink,c,H,end,H+(depth-v)*k,v>height?1:3);
    if(v<=height)l('#da6945',c,H,end,H+(depth-v)*k);
  }
  glow(p,c,H,52,'#ffb65c88');
}
