import { startLevelOne } from './level-1.js';
import { startLevelTwo } from './level-2.js';

export const levels = [
  { id: 1, start: startLevelOne, preview:'./route-34.gif' },
  { id: 2, requires: 1, start: startLevelTwo, preview:'./ocean.gif' },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 }
];
