import { busBadge,seaBadge,bossBadge,planeBadge,tigerBadge } from './badges.js';
import { startLevelOne } from './level-1.js';
import { startLevelTwo } from './level-2.js';
import { startLevelThree } from './level-3.js';
import { startLevelFour } from './level-4.js';
import { startLevelFive } from './level-5.js';

import { caption } from './art.js';

function startLevelSix({stage, exit}) {
  stage.innerHTML = `
    <h2 aria-label="Уровень 6"><canvas></canvas></h2>
    <p>Уровень в разработке</p>
    <button id="back">В меню</button>`;
  caption(stage.querySelector('canvas'), 'УРОВЕНЬ 6');
  const back=stage.querySelector('#back');
  back.onclick=exit;
  back.focus({preventScroll:true});
}

export const levels = [
  { id: 1, badge:busBadge, start: startLevelOne, preview:'./route-34.gif' },
  { id: 2, badge:seaBadge, requires: 1, start: startLevelTwo, preview:'./ocean.gif' },
  { id: 3, badge:bossBadge, requires: 2, start: startLevelThree, preview:'./duel.gif' },
  { id: 4, badge:planeBadge, requires: 3, start: startLevelFour, preview:'./flight.gif' },
  { id: 5, badge:tigerBadge, requires: 4, start: startLevelFive, preview:'./border.gif' },
  { id: 6, requires: 5, start: startLevelSix }
];
