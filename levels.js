// A level is unlocked when it has a start function. Return a cleanup
// function from start to stop the level's timers, input and rendering.
import { startLevelOne } from './level-1.js';

export const levels = [
  { id: 1, start: startLevelOne, preview:'./route-34.gif' },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 }
];
