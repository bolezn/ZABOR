import { startLevel } from './level-shell.js';
import { makeScene } from './border.js';
import { act,advance,create,BEGIN,FINISH } from './pursuit.js';
import { progress } from './route.js';
import { ink,light } from './street-art.js';

function marker({rect:r,oval:o},x){
  o(ink,x+5,6,6,6);
  r('#ffb324',x+2,5,7,5);
  r('#84bcec',x+3,2,5,2);
  r(light,x+4,3,2);
  r('#ef3535',x,5,9,2);
}

export function startLevelFive(context){
  return startLevel(context,{
    title:'Погоня у границы',makeScene,act,advance,create,chase:true,
    begin:BEGIN,finish:FINISH,isOver:s=>s.done,win:'УШЕЛ!',loss:'ЗАДЕРЖАН!',
    drawMeter:(p,s)=>progress(p,s.time,BEGIN,FINISH,marker)
  });
}
