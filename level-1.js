import { startLevel } from './level-shell.js';
import { makeScene } from './route.js';
import { newRace, advance, act, FINISH, END } from './race.js';

export function startLevelOne(context) {
  return startLevel(context, {
    title:'Погоня за автобусом № 34', makeScene, create:newRace, advance, act,
    up:'▲ Прыжок', down:'▼ Подкат', finish:FINISH, end:END
  });
}
