import { boss2 } from './boss2.js';
import { pixelCanvas } from './pixel.js';
import { bus } from './street-art.js';
import { makeBarrel } from './barrel.js';
import { boss1 } from './boss1.js';
import { plane } from './aircraft.js';

function medal(p,color){
  p.oval('#ffed87',47,21,13,13);
  p.oval('#852f30',47,20,13,13);
  p.oval('#24213d',47,20,12,12);
  p.oval(color,47,19,11,10);
}

export function busBadge(p){
  medal(p,'#8a4461');
  const img=pixelCanvas(192,96);
  bus(img,3,86,false,0);
  p.rect('#281b32',32,14,30,11);
  p.ctx.drawImage(img.canvas,31,12,32,16);
}

export function seaBadge(p){
  medal(p,'#136c89');
  p.ctx.drawImage(makeBarrel(),39,10,16,19);
  for(const [x,y,w] of [[35,25,7],[40,27,13],[52,26,8],[42,29,8],[55,23,3],[37,22,2]]){
    p.rect('#167ea8',x,y,w,2);
    p.rect('#9ffff8',x,y,w);
  }
}

export function bossBadge(p){
  medal(p,'#652644');
  const img=pixelCanvas(66,60);
  boss1(img,33,101,0);
  p.ctx.drawImage(img.canvas,32,6,30,27);
}

export function planeBadge(p){
  medal(p,'#176194');
  const img=pixelCanvas(84,66);
  plane(img,42,32,0,0,false);
  p.ctx.drawImage(img.canvas,32,8,31,24);
}

export function fenceBadge(p){
  medal(p,'#e56a53');
  const {rect:r,oval:o}=p;
  const iron='#241932';
  o('#fff493',50,16,5,5);
  for(let x=33;x<=58;x+=5){
    const top=x===33||x===58?10:15;
    r(iron,x,top,4,30-top);
    r('#914346',x+1,top+1,2,28-top);
    r('#ff9749',x+2,top+1,1,28-top);
  }
  r(iron,34,12,26);
  for(const x of [38,46,54])r(iron,x,11,1,3);
  for(const y of [17,25]){
    r(iron,32,y,31,3);
    r('#c7623a',33,y,29);
    for(let x=34;x<=59;x+=5)r('#ffce72',x,y+1);
  }
}

export function tigerBadge(p){
  medal(p,'#1f675e');
  const img=pixelCanvas(68,53);
  boss2(img,34,103,0);
  p.ctx.drawImage(img.canvas,31,8,32,25);
}
