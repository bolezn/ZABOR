import { glow,wash } from './light.js';
import { alphabet } from './art.js';

export const ink='#201d33', light='#fff1cc';

export function letters(p,str,x,y,col=light,size=1) {
  [...str].forEach((ch,i)=>alphabet[ch]?.forEach((row,j)=>{
    for(let k=0;k<5;k++) if(row & (16>>k)) p.rect(col,x+(6*i+k)*size,y+j*size,size,size);
  }));
}

export function sign(p,x,y,text,bg,fg=light) {
  const w=text.length*6+5;
  p.rect(ink,x-1,y-1,w+2,15);
  p.rect(bg,x,y,w,12);
  p.rect('#ffffff42',x,y,w);
  letters(p,text,x+3,y+3,fg);
}

export function shelter(p,x,g) {
  const {rect:r,poly:q}=p;
  const iron='#37445a', blue='#3078a2';
  r(ink,x-4,g-2,85,3);
  r('#6c99aecc',x,g-57,72,49);
  for(let i=0;i<3;i++){
    q('#bbe1e658',[x+3+i*23,g-40,x+17+i*23,g-54,x+23+i*23,g-54,x+4+i*23,g-35]);
    r(iron,x+i*23,g-55,2,47);
  }
  for(const a of [0,70]){
    r(ink,x+a,g-57,4,57);
    r('#5593a6',x+a,g-55,1,54);
  }
  r(ink,x-5,g-63,84,8);
  r(blue,x-4,g-62,82,5);
  r('#8fcae0',x-3,g-62,80,2);
  for(const a of [9,40]) r(iron,x+a,g-12,3,12);
  r(ink,x+6,g-13,42,4);
  r('#c87546',x+6,g-13,42,2);
  r('#ffedbc',x+49,g-49,16,26);
  r('#8e4050',x+51,g-47,12,4);
  for(let j=0;j<6;j++) r('#777581',x+51,g-41+3*j,8+j%3);
  sign(p,x+7,g-67,'ОСТАНОВКА','#236595');
  r(iron,x+89,g-77,3,77);
  r(ink,x+80,g-89,21,29);
  r('#2363ac',x+81,g-88,19,27);
  r('#f2f1e9',x+83,g-86,15,21);
  r(ink,x+85,g-82,11,13);
  r(light,x+86,g-80,9,6);
  for(const i of [86,93]) {
    r(ink,x+i,g-69,2,2);
    r(light,x+i,g-72,2,2);
  }
  sign(p,x+82,g-59,'34','#f9d362',ink);
}

export const DOOR=146;

export function bus(p,x,y,open,phase,passenger=false) {
  const {rect:r,oval:o,line:l}=p;
  p.ctx.save();
  p.ctx.translate(Math.round(x),Math.round(y));
  const scarlet='#e63736', deep='#9c2030';
  glow(p,90,1,116,'#251637e0',.095);
  r('#30223988',-3,-4,184,6);
  r(ink,0,-71,175,63);
  r(ink,3,-74,166,63);
  r(ink,6,-75,158,5);
  r(ink,175,-63,3,54);
  r(ink,176,-54,5,45);
  r(ink,179,-61,5,2);
  r(ink,182,-61,3,9);
  r('#c7bac0',31,-78,83,3);
  r('#fff4d8',32,-78,80);
  r(scarlet,2,-69,171,56);
  r(scarlet,5,-72,163,6);
  r('#ff9267',7,-73,157,2);
  r(deep,1,-17,175,7);
  r('#ff7a47',3,-36,170,2);
  r('#ffefc0',2,-31,174,6);
  r('#c49791',2,-25,174);
  r('#ec4440',174,-53,4,38);
  for(let i=0;i<5;i++){
    r('#8a2a3e',53+i*9,-21,6,2);
    r('#ee7054',53+i*9,-19,6);
  }
  r('#ffb776',1,-68,173,2);
  r('#521f36',51,-14,49,2);
  for(const a of [24,51,100,130]){
    r('#6c2643b0',a,-34,1,19);
    r('#fff7ab',a+1,-28,3);
  }
  r('#3a253c',3,-65,169,30);
  for(const [a,w] of [[5,22],[29,24],[55,24],[81,24],[107,24],[160,10]]){
    r('#416081',a,-63,w,26);
    r('#6396a7',a,-60,w,12);
    r('#9fb5b0',a,-60,w,5);
    for(let j=0;j<2;j++) l('#ffefc359',a+2+j*4,-47,a+10+j*4,-58,2);
    if(w>12 && a%5){
      o('#302943',a+10,-46,4,4);
      o('#302943',a+10,-39,8,4);
    }
    wash(p,a,-63,w,26,['#ffe38399','#c1576155','#34234e77']);
    r('#ffd677',a+1,-62,w-3);
    r('#2c344a',a,-56,w);
    r('#7ba0aa',a,-38,w);
  }
  r(ink,6,-63,27,22);
  letters(p,'34',9,-59,'#ffde6e',2);
  for(let i=0;i<6;i++) r(deep,6,-23+i*2,15);
  r('#ffe874',172,-22,7,5);
  r('#f9763b',172,-24,7,2);
  r('#ffec87',1,-29,3,5);
  r('#ff6242',1,-21,3,6);
  for(const dx of [0,166]) r(ink,dx,-13,15,5);
  for(const cx of [37,115]) {
    o(ink,cx,-12,14,13);
    o('#4d475b',cx,-11,8,8);
    o('#b9aeab',cx,-11,6,6);
    o('#60596b',cx,-11,4,4);
    for(let j=0;j<4;j++) r(ink,cx-1+Math.cos(phase+j*1.57)*4,-12+Math.sin(phase+j*1.57)*4,2,2);
  }
  r(ink,132,-65,27,56);
  r('#523844',134,-61,23,48);
  for(let i=0;i<3;i++) r('#e9ba84',134,-14-i*4,23,2);
  for(const d of [0,1]) {
    const a=134+12*d;
    r('#48667a',a,-62,11,32);
    r('#89adad',a,-60,11,16);
    r('#324059',a,-55,11);
    r('#ffb945',135+19*d,-47,2,21);
  }
  p.poly('#ffca5629',[176,-23,246,-9,245,0,176,-17]);
  glow(p,176,-20,26,'#ffbc43b8',.59);
  glow(p,176,-20,9,'#ffef9ed1');
  glow(p,1,-20,14,'#ff373b95');
  if(passenger) {
    r('#ffba23',136,-44,9,12);
    r('#f29965',137,-51,8,7);
    r('#263552',136,-53,10,4);
    r(ink,142,-48,1,2);
    r('#df3327',135,-44,10,2);
  }
  if(!open) {
    r(ink,145,-64,2,54);
    for(const a of [134,147]){
      r(deep,a,-31,10,18);
      r(scarlet,a,-30,10,15);
      r(light,a,-30,10,5);
    }
  }
  p.ctx.restore();
}
