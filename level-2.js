import { progress } from './route.js';
import { makeBarrel } from './barrel.js';
import { startLevel } from './level-shell.js';
import { makeScene } from './ocean.js';
import { create, advance, act, BEGIN, FINISH, END } from './voyage.js';

export function startLevelTwo(context) {
  const barrel=makeBarrel();
  function marker(p,x){
    p.ctx.drawImage(barrel,x,0,11,12);
    p.rect('#2685ab',x-1,11,13,2);
    p.rect('#98fffb',x+2,11,7);
  }
  return startLevel(context, {
    title:'На бочке через океан', makeScene, create, advance, act,
    up:'▲ Вверх', down:'▼ Вниз', win:'НА БЕРЕГУ!', loss:'ЗАДЕРЖАН!',
    begin:BEGIN, finish:FINISH, end:END,
    drawMeter:(p,s)=>progress(p,s.time,8,FINISH,marker)
  });
}
