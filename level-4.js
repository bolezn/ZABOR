import { startLevel } from './level-shell.js';
import { create,advance,act,BEGIN,FINISH,END,BURST,RELOAD } from './flight.js';
import { makeScene } from './airspace.js';
import { ink,light } from './street-art.js';

function instruments(p,s){
  p.rect(ink,0,1,125,11);
  p.rect('#38516a',2,3,121,3);
  p.rect('#67f3cf',2,3,121*Math.min(1,s.time/FINISH),3);
  for(let i=0;i<BURST;i++){
    const loaded=s.ammo?i<s.ammo:(s.reload-s.time)<RELOAD*(1-i/BURST);
    p.rect(loaded?(s.ammo?'#ffb03d':light):'#4e435e',3+i*20,7,18,3);
  }
}

export function startLevelFour(context){
  return startLevel(context,{
    title:'Перелёт в Мексику',makeScene,create,advance,act,flight:true,
    begin:BEGIN,finish:FINISH,end:END,drawMeter:instruments,win:'БЕРЕГ!',loss:'СБИТ!'
  });
}
