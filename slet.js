import {ink} from './street-art.js';
import {local,limb,skin} from './character.js';
export function face(p,x,y){
 local(p,x,y);
 const {oval:o,rect:r,ctx}=p;
 o(ink,0,-8,10,10);o('#8c4331',1,-7,8,8);
 o(skin,2,-7,7,7);r('#ffd18c',2,-8,7,4);
 r(ink,-10,-10,5,6);r('#c47236',-9,-10,4,5);r(skin,-8,-7,3,3);
 r('#843b29',-4,-3,3,3);r('#95452a',-3,-1,10,2);
 r(ink,0,-4,8,2);r('#fffde5',1,-4,6);r('#ffb26a',2,-2,4);
 r('#d6733f',5,-7,3,2);
 r('#ffcb51',-8,-10,19);
 for(const [a,w] of [[-4,9],[6,6]]){
   r('#fca32d',a,-11,w,5);r('#ffc953',a+1,-6,w-2);
   r('#170f23',a,-10,w,3);r('#231c32',a+1,-7,w-2);
   r('#636482',a+1,-10,2,2);
 }
 r('#ffbf43',-4,-11,16);r('#ffcf50',5,-10,1,3);r('#fff',8,-11,1,3);r('#fff',7,-10,3);
 o('#10101c',-1,-14,10,6);r('#11111b',-11,-15,21,5);
 r('#10101c',-7,-19,17,7);r('#37324b',-8,-18,5,2);r('#504766',-9,-16,2,4);
 r('#141320',-6,-12,21,2);r('#534655',-5,-12,18);
 if(ctx.getTransform().a<0){ctx.translate(3,0);ctx.scale(-1,1)}
 p.sprite(['111.1...111.111','1...1...1....1.','111.1...11...1.','..1.1...1....1.','111.111.111..1.'],{'1':'#fff9e6'},-6,-18);
 ctx.restore();
}
export function shirt(p,x,y,hip){
 const {rect:r,line:l,poly:q}=p;
 limb(p,[x,y],[0,hip],'#702e93',13);
 limb(p,[x+1,y],[1,hip],'#af52d4',10);
 l('#ffa4b6',x-6,y+5,-6,hip,3);
 l('#ffcc8d',x-6,y+6,-6,hip+1,2);
 q('#fffbdd',[x,y-3,x+7,y-3,6,hip+2,1,hip+2]);
 l('#ffc444',x,y-2,x+4,y+2,2);l('#e08a23',x+4,y+2,x+7,y-2);
 l('#fff399',x,y-2,x+3,y+1);
 l('#e17bf4',x-1,y,0,hip+3,2);
 l('#301139',-4,hip-4,-3,hip+2);
 p.sprite(['.d...d.','..d.d..','ddddd.d','d..d.dd','...d...'],{d:'#321243'},-7,hip-7);
 r('#50225f',-5,hip+2,5,2);
 for(const [a,b] of [[-5,hip-3],[x+7,y+6]]){
 l('#37153f',a,b,a+1,b+5);
 for(const d of [-1,1]){l('#37153f',a,b,a+d*2,b-2);l('#37153f',a,b,a+d*3,b+1)}
 }
 r('#794830',1,hip+2,6,2);r('#ffdc73',3,hip+2,2,2);
}
