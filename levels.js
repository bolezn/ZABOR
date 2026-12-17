import { startLevelOne } from './level-1.js';
import { startLevelTwo } from './level-2.js';
import { caption } from './art.js';

function startLevelThree({stage, exit}) {
  stage.innerHTML = `
    <h2 aria-label="Уровень 3"><canvas></canvas></h2>
    <p>Уровень в разработке</p>
    <button id="back">В меню</button>`;
  caption(stage.querySelector('canvas'), 'УРОВЕНЬ 3');
  const back=stage.querySelector('#back');
  back.onclick=exit;
  back.focus({preventScroll:true});
}

export const levels = [
  { id: 1, start: startLevelOne, preview:'./route-34.gif' },
  { id: 2, requires: 1, start: startLevelTwo, preview:'./ocean.gif' },
  { id: 3, requires: 2, start: startLevelThree },
  { id: 4 },
  { id: 5 },
  { id: 6 }
];
