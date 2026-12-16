import { pixelCanvas } from './pixel.js';

export function makeBarrel() {
  const {canvas,rect:r,oval:o}=pixelCanvas(28,34);
  const wood=['#371b2b','#643037','#ac4b2e','#da7035','#ffae4a'];
  for(let y=4;y<34;y++) {
    const inset=Math.round(3*((y-17)/15)**2);
    r('#201729',0+inset,y,28-2*inset);
    for(let i=0;i<24;i++) {
      const col=[0,0,1,1,0,1,1,1,1,2,0,1,2,2,2,2,0,2,3,3,3,2,3,4][i];
      r(wood[col],2+inset+i*(23-2*inset)/23,y);
    }
    if(y===9||y===12||y===23||y===26) r('#23192d',inset,y,28-2*inset);
    if([10,11,24,25].includes(y)) {
      r('#453349',inset+1,y,26-2*inset);
      r('#796078',inset+13,y,11-2*inset);
      r('#f69a59',24-inset,y,2);
      r('#bc8990',17,y);
    }
  }
  o('#21182d',14,4,12,4);
  o('#ffc065',14,4,10,3);
  o('#7e3831',14,4,9,2);
  o('#ca602e',14,5,8,1);
  r('#4c2633',9,4,3);
  r('#ffa143',20,16,1,5);
  r('#eb8a36',14,15,1,3);
  return canvas;
}

export function barrel(p,{w,h,ground,barrelImage,narrow},t) {
  const x = Math.round(w*(.71-.055*narrow)+Math.sin(t*.7)*3);
  const y = Math.round(ground+(h-ground)*.52+Math.sin(t*2.15)*1.8);
  const angle = -.24+.09*Math.sin(t*1.72);
  p.oval('#282244',x,y+1,19,3);
  // Snap each sliver to the low-resolution grid to preserve the pixel edges.
  p.ctx.save();
  p.ctx.beginPath();
  p.ctx.rect(x-28,y-40,56,41);
  p.ctx.clip();
  p.ctx.translate(x,y);
  p.ctx.rotate(angle);
  p.ctx.drawImage(barrelImage,-14,-24);
  p.ctx.restore();
  for(let j=0; j<10; j++) {
    const dx=Math.cos(t*2+j*3)*2;
    p.rect(j%3?'#3e2b4c':'#713646',x-11+j+dx,y+3+j*1.3,18-j);
  }
  for(const d of [-1,1]){
    for(let j=0;j<7;j++){
      const dx=Math.round(3*Math.sin(j+t*2.4));
      p.rect(j%2?'#ffc093':'#b7718b',x+(9+2*j)*d+dx-3,y+j%4-1,3+j%3);
    }
  }
  p.rect('#ffdf9a',x+8+Math.sin(t*3)*2,y,9);
  p.rect('#dd8081',x-8+Math.cos(t*3)*2,y+2,9);
}
