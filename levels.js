import { startLevelOne } from './level-1.js';
import { startLevelTwo } from './level-2.js';
import { startLevelThree } from './level-3.js';
import { caption } from './art.js';

function startLevelFour({stage, exit}) {
  stage.innerHTML = `
    <h2 aria-label="Уровень 4"><canvas></canvas></h2>
    <p>Уровень в разработке</p>
    <button id="back">В меню</button>`;
  caption(stage.querySelector('canvas'), 'УРОВЕНЬ 4');
  const back=stage.querySelector('#back');
  back.onclick=exit;
  back.focus({preventScroll:true});
}

export const levels = [
  { id: 1, start: startLevelOne, preview:'./route-34.gif' },
  { id: 2, requires: 1, start: startLevelTwo, preview:'./ocean.gif' },
  { id: 3, requires: 2, start: startLevelThree, preview:'./duel.gif' },
  { id: 4, requires: 3, start: startLevelFour },
  { id: 5 },
  { id: 6 }
];
