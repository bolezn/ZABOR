import { caption } from './art.js';

export function startLevelOne({ stage, exit }) {
  const title = document.createElement('h2');
  title.setAttribute('aria-label', 'Уровень 1');
  const lettering = document.createElement('canvas');
  caption(lettering, 'УРОВЕНЬ 1');
  title.append(lettering);
  const note = document.createElement('p');
  note.textContent = 'Уровень в разработке';
  const back = document.createElement('button');
  back.id = 'back';
  back.textContent = 'В меню';
  back.onclick = exit;
  stage.append(title, note, back);
  back.focus({ preventScroll: true });
}
