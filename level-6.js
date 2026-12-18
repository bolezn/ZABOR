import { startLevel } from './level-shell.js';
import { READY,HP,create,advance,act } from './kungfu.js';
import { makeScene } from './showdown.js';
import { ink,light,letters } from './street-art.js';

function drawMeter(p,s){
  p.rect(ink,0,0,125,13);
  letters(p,'ТИГР',2,3,light);
  for(let i=0;i<HP;i++){
    p.rect(i<s.hp?'#db3933':'#534056',28+i*4,2,3,9);
    if(i<s.hp)p.rect('#ffb233',28+i*4,2,3,3);
  }
  p.canvas.setAttribute('aria-label','Тигр — '+s.hp+' из '+HP);
}

export function startLevelSix(context){
  return startLevel(context,{
    title:'Последний бой',combat:true,finale:true,makeScene,create,advance,act,
    begin:READY,isOver:s=>s.done,drawMeter,win:'КОНЕЦ',loss:'ПОРАЖЕНИЕ!'
  });
}
