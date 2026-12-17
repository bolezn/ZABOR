import { startLevel } from './level-shell.js';
import { READY, HP, create, advance, act } from './duel.js';
import { makeScene } from './mansion.js';
import { ink,light,letters } from './street-art.js';

function drawMeter(p,s){
  p.rect(ink,0,0,125,13);
  letters(p,'ОЛЕНЬ',2,3,light);
  for(let i=0;i<HP;i++){
    p.rect(i<s.hp?'#df3145':'#4c3649',33+i*6,2,5,9);
    if(i<s.hp) p.rect('#ff973f',33+i*6,2,5,3);
  }
  p.canvas.setAttribute('aria-label','Олень — '+s.hp+' из '+HP);
}

export function startLevelThree(context){
  return startLevel(context,{
    title:'Бой с оленем',combat:true,makeScene,create,advance,act,
    begin:READY,isOver:s=>s.done,drawMeter,win:'ПОБЕДА!',loss:'ПОРАЖЕНИЕ!'
  });
}
