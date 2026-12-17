import { startLevel } from './level-shell.js';
import { makeScene } from './ocean.js';
import { create, advance, act, BEGIN, FINISH, END } from './voyage.js';

export function startLevelTwo(context) {
  return startLevel(context, {
    title:'На бочке через океан', makeScene, create, advance, act,
    up:'▲ Вверх', down:'▼ Вниз', win:'НА БЕРЕГУ!', loss:'ЗАДЕРЖАН!',
    begin:BEGIN, finish:FINISH, end:END, meterStart:8
  });
}
