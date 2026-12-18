import { pixelCanvas } from './pixel.js';

const dark='#21192f', iron='#40263e', rust='#824044', edge='#e27a45';

export function structure(p) {
  const {rect:r,line:l,poly:q}=p;
  // Stagger the rear braces so they remain visible through the front frame.
  for(const s of [-1,1]) {
    l(rust,s*12,-91,s*17,-2,3);
    for(let i=0;i<3;i++) {
      const y=-89+30*i;
      l(iron,s*(13+i),y,-s*(14+i),y+30,2);
    }
  }
  for(const s of [-1,1]) {
    for(let i=0;i<3;i++) {
      let y=-90+i*31;
      const a=s*(18+i*3), b=-s*(21+i*3);
      l(dark,a,y,b,y+31,3);
      l(rust,a,y,b,y+31);
    }
    const a=18*s, b=26*s;
    l(dark,a-3,-92,b-3,0,6);
    l(rust,a+1,-89,b+1,0,2);
    l(edge,a+3,-89,b+3,0);
    r(dark,b-5,-8,11,8);
  }
  for (const y of [-62,-31]) {
    const w=17-y/16;
    r(dark,-w-3,y,2*w+8,4);
    r(rust,-w-2,y,2*w+6);
    r(iron,-w+1,y+2,2*w);
  }
  for(let y=-91; y<0; y+=4) r(dark,-9,y,8);
  r(dark,-10,-92,2,92);
  r(iron,-2,-92,2,92);
  r(edge,0,-89,1,86);
  l(dark,-31,-91,-18,-74,3);
  l(dark,32,-91,20,-74,3);
  l(rust,34,-91,22,-74);

  // Radio antenna, lamp and flagstaff.
  r(dark,-21,-148,1,21);
  r(dark,-25,-143,9);
  r(dark,-24,-140,7);
  r(dark,-23,-136,5);
  r(iron,-13,-174,2,56);
  r(edge,-11,-173,1,52);
  r(dark,-14,-175,4,3);
  r('#ffcb6b',-13,-175,2);
  r(dark,8,-135,2,14);
  r(iron,6,-135,6,2);
  r(dark,7,-140,4,5);
  r('#fe5534',8,-139,2,3);

  // The cabin has a shaded side, sunset glass and ribbed panels.
  r(dark,-24,-122,40,28);
  r(iron,-22,-120,12,24);
  r(rust,-8,-120,22,24);
  for (let x=-22;x<16;x+=3) {
    r(x<-9?dark:iron,x,-105,1,9);
  }
  r(dark,-25,-119,42,15);
  for(const [x,w,shade] of [[-22,5,true],[-16,4,true],[-8,6,false],[0,6,false],[8,6,false]]) {
    r(shade?'#9c4a4b':'#eb7940',x,-117,w,10);
    r(shade?'#f28544':'#ffb644',x,-115,w,8);
    r(shade?'#ffb44c':'#ffe987',x,-111,w,4);
    if(!shade) {
      l('#ffdd77',x,-111,x+4,-115);
      r('#fff4ab',x+1,-109,2,2);
    }
  }
  r('#ffbe63',15,-118,1,24);
  r(edge,-8,-105,24);
  r(dark,-12,-121,3,26);
  q(dark,[-29,-121,-21,-129,9,-129,20,-121,20,-119,-29,-119]);
  q(rust,[-25,-123,-20,-128,8,-128,16,-123]);
  q(iron,[-26,-123,-20,-128,-9,-128,-13,-123]);
  for(let i=-5;i<10;i+=4) l('#ad4b3b',i,-127,i+2,-123);
  l('#ffae52',9,-128,17,-122,2);
  r('#ffb150',-21,-129,31);
  r(iron,-29,-123,47,2);
  r(edge,-9,-123,28);

  // Small stationary arcade silhouette on the right of the gallery.
  r(dark,21,-100,11,6);
  r(dark,24,-106,5,8);
  r(dark,19,-111,14,9);
  r(dark,21,-113,10,2);
  r(rust,21,-112,10,2);
  r(iron,20,-109,10,5);
  r('#dc7046',32,-110,1,5);
  l(dark,32,-109,44,-112,3);
  l(rust,33,-109,44,-112);
  r(dark,43,-113,4,5);
  r(edge,46,-113,1,4);

  // Walkway, uprights and lights.
  for(let x=-32;x<=36;x+=8) r(dark,x,-103,1,11);
  r(dark,35,-103,1,11);
  r(dark,-33,-103,69,2);
  r('#c36646',-11,-103,47);
  r(dark,-32,-98,68);
  r(dark,-35,-95,73,6);
  r(rust,-34,-94,71,2);
  r('#f8994a',-11,-95,49);
  r(dark,-31,-90,64,3);
  for(const x of [-30,-9,12,33]) r('#ffc65c',x,-93,2,1);
  r('#ffbb55',37,-94,1,4);
}

export function paintTower(land,scene) {
  const { w,ground,scale,cx }=scene;
  const buffer=pixelCanvas(100,182);
  buffer.ctx.translate(45,180);
  structure(buffer);
  // Drooping wires from the post into the left edge.
  for(const sag of [9,16]) {
    const length=cx-24*scale;
    for(let x=0;x<length;x++) {
      const y = ground+scale*(-116-6*(1-x/length)+sag*Math.sin(Math.PI*x/length));
      land.rect(iron,x,y);
    }
  }
  land.ctx.drawImage(buffer.canvas, cx-Math.round(45*scale),ground-Math.round(180*scale),
    Math.round(100*scale),Math.round(182*scale));
  scene.flag=pixelCanvas(42,27);
}

export function flag(p,{ cx,ground,scale,flag },t) {
  flag.ctx.clearRect(0,0,42,27);
  for(let x=0;x<39;x++){
    const wave=Math.sin(x*.195-t*3.1);
    const y0=4+Math.round((wave*2.7+Math.sin(x*.27-t*2)*.9)*(x/39)+Math.sin(x*.17-t*2.5)*1.3);
    const shade=Math.cos(x*.195-t*3.1)<-.2;
    for(let y=0;y<20;y++){
      const canton=x<16 && y<11;
      const stripes=Math.floor(y*(scale < .72 ? 7 : 13)/20)%2;
      const color=canton
        ? (x%3===y%2 && y%3===1 ? '#fff6db' : shade?'#282455':'#333b76')
        : (stripes ? shade?'#dca2a4':'#fff2dc' : shade?'#a7233c':'#e33937');
      flag.rect(color,x,y0+y);
    }
    flag.rect('#7d2641',x,y0+20);
  }
  p.ctx.drawImage(flag.canvas,cx-Math.round(10*scale),ground-Math.round(176*scale),
    Math.round(42*scale),Math.round(27*scale));
  p.rect(Math.sin(t*3)>.32?'#ffe293':'#eb412c',cx+8*scale,ground-139*scale,Math.max(1,2*scale),Math.max(1,2*scale));
}
