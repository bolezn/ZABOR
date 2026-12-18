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
