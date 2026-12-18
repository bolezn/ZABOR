import {glow,wash} from './light.js';
import {ink,letters} from './street-art.js';
import {runner} from './hero.js';

export const DOOR=180;
const glass='#101827', red='#d22c3d', shade='#82182e', chrome='#bfc1cb';

function wheel(p,x,phase){
  const {oval:o,rect:r}=p;
  o(shade,x,-13,16,16);
  o(glass,x,-12,15,14);
  o('#33303d',x,-12,12,12);
  o('#161723',x,-12,10,10);
  o('#716978',x,-12,8,8);
  o(chrome,x,-13,7,6);
  o('#514b5b',x,-12,5,5);
  for(let i=0;i<6;i++){
    const a=phase+i*Math.PI/3;
    r(ink,x-1+Math.cos(a)*5,-13+Math.sin(a)*5,2,2);
  }
  o(chrome,x,-12,3,3);
  r('#fff4d7',x-2,-14,4);
}

function doors(p,x,open,passenger){
  const {rect:r,ctx}=p;
  r(glass,x-14,-65,28,57);
  r('#534455',x-12,-62,24,51);
  r('#272334',x-10,-57,20,36);
  r('#9d8290',x-10,-56,20,14);
  r('#ffe3a2',x-9,-61,18,2);
  for(let i=0;i<3;i++)r('#f4bf74',x-11,-13-4*i,22,2);
  for(const d of [-1,1])r('#ffb233',x+9*d-1,-57,2,36);
  if(passenger){
    ctx.save();
    ctx.translate(x,-17);
    ctx.scale(.68,.68);
    runner(p,0,0,0,'walk');
    ctx.restore();
  }
  for(const d of [-1,1]){
    const a=x+(d<0?-12:1);
    if(open){
      r(ink,x+(d<0?-14:11),-63,3,53);
      r('#72808a',x+13*d,-61,1,46);
      continue;
    }
    r(passenger?'#29344244':'#293442',a,-62,11,51);
    if(!passenger)r('#1a2532',a,-59,11,33);
    r(passenger?'#66839022':'#66839066',a,-58,11,30);
    r(passenger?'#b0c1ba22':'#b0c1ba66',a,-56,11,7);
    r('#bdd7e5',a,-59,10);
    r('#131a28',a,-44,11,2);
    r('#fca944',a+(d<0?8:2),-40,1,12);
    r('#0c1421',a,-27,11,2);
    r('#495361',a+1,-23,9,10);
    r('#9aa3ae',a,-12,11);
  }
}

export function bus(p,x,y,open,phase,passenger=false){
  const {rect:r,oval:o,line:l,poly:q,ctx}=p;
  ctx.save();
  ctx.translate(Math.round(x),Math.round(y));
  glow(p,110,0,126,'#28132be0',.075);
  r('#29172d88',0,-6,221,6);
  q(ink,[0,-8,0,-68,5,-73,25,-73,32,-81,171,-81,181,-73,211,-73,218,-69,224,-36,224,-9]);
  q('#b6223b',[23,-71,33,-80,170,-80,181,-71]);
  r('#ff8790',33,-80,137,2);
  for(const a of [38,67,96,125]){
    for(let i=0;i<2;i++)r('#691733',a,-77+3*i,22,2);
  }
  l('#ff9690',169,-79,177,-72,2);
  r(shade,2,-68,213,59);
  r(red,5,-71,206,6);
  r('#ff8980',6,-71,204,2);
  r('#f44a4d',2,-68,214,3);
  r(glass,10,-66,206,33);
  for(const [a,w] of [[37,49],[116,49],[195,18]]){
    wash(p,a,-63,w,28,['#243447','#4a6672','#95817d','#293341']);
    r('#192333',a,-57,w,2);
    for(let i=0;i<w-10;i+=14){
      r('#2d3342',a+i+2,-43,9,8);
      o('#1c2332',a+i+6,-46,3,4);
      r('#a47d5d',a+i+11,-55,1,20);
    }
    for(let i=0;i<w-13;i+=21){
      q('#c1e3e52e',[a+i,-36,a+i+9,-62,a+i+13,-62,a+i+4,-36]);
      r('#191d2b',a+i+14,-63,2,28);
    }
    r('#bfc8bf',a,-63,w,1);
    r('#8195a3',a,-36,w,1);
  }
  wash(p,2,-33,215,23,['#f54d4e','#d92033','#aa1e34']);
  r('#ff8073',2,-33,213);
  r('#80142a',3,-15,214,2);
  for(const a of [40,77,122,160]){
    r('#8f2235',a,-31,1,15);
    r('#ffc15d',a+2,-19,4,2);
  }
  for(let i=0;i<12;i++)r('#68182b',3,-61+i*3,7,2);
  r('#ff9270',1,-31,4,11);
  r('#ffea85',1,-28,4,3);
  r('#ff243e',1,-20,4,6);
  glow(p,2,-19,11,'#ff3344bb');
  r(glass,59,-63,26,18);
  letters(p,'34',61,-61,'#d7fbff',2);
  for(const cx of [56,145])wheel(p,cx,phase);
  for(const a of [23,101,DOOR])doors(p,a,open,a===DOOR&&passenger);

  q(glass,[194,-66,216,-66,222,-36,194,-33]);
  q('#344352',[197,-55,216,-55,219,-38,197,-36]);
  q('#657880',[198,-54,215,-54,217,-47,198,-43]);
  l('#dae0d2',214,-54,217,-40);
  l(glass,198,-37,213,-42,2);
  letters(p,'34',201,-64,'#cef7ff');
  q(red,[195,-33,222,-36,222,-11,195,-10]);
  l('#ff8072',196,-32,221,-35);
  l(shade,196,-28,221,-31,2);
  r(ink,216,-63,15,3);
  r(glass,228,-62,6,13);
  r('#536373',229,-60,2,9);
  for(const a of [199,218]){
    o(shade,a,-23,4,6);
    o(glass,a,-26,3,2);
    r(chrome,a-1,-27,2);
    o(ink,a,-20,3,3);
    o('#fffddd',a,-20,2,2);
  }
  r(ink,206,-25,5,5);
  r('#a3a9b5',207,-24,3);
  r('#66172a',196,-14,26,3);
  r(chrome,204,-14,10,3);
  q('#ffda6929',[220,-23,292,-9,292,0,220,-17]);
  glow(p,218,-20,23,'#ffbf5088',.55);
  glow(p,218,-20,8,'#fff8cfe0');
  ctx.restore();
}
