import { levels } from './levels.js';
import { coast } from './coast.js';
import { logo, caption, levelPlate, icon } from './art.js';
import { play } from './audio.js';

const get = id => document.getElementById(id);
const menu = get('menu'), grid = get('levels'), stage = get('stage');
const pages = get('pages'), sound = get('sound'), fullscreen = get('fullscreen');
const pageSize = 6, lastPage = Math.ceil(levels.length / pageSize) - 1;
let page = 0, messageTimer, disposeLevel, chosen, audible = true;
try { audible = localStorage.getItem('zabor-audio') !== 'off'; } catch {}

function fx(event) { if (audible) play(event); }

function notice(message = '') {
  clearTimeout(messageTimer);
  get('message').textContent = message;
  if (message) messageTimer = setTimeout(() => notice(), 1700);
}

function exit() {
  disposeLevel?.();
  disposeLevel = undefined;
  stage.replaceChildren();
  stage.hidden = true;
  menu.hidden = false;
  document.title = 'ZABOR — Выбор уровня';
  chosen?.focus({ preventScroll: true });
  fx('back');
}

function enter(level, button) {
  grid.querySelector('.shake')?.classList.remove('shake');
  if (!level.start) {
    void button.offsetWidth;
    button.classList.add('shake');
    notice('Уровень ' + level.id + ' закрыт');
    fx('locked');
    return;
  }
  chosen = button;
  notice();
  menu.hidden = true;
  stage.hidden = false;
  document.title = 'ZABOR — Уровень ' + level.id;
  fx('start');
  disposeLevel = level.start({ stage, exit, fx, notice });
}

function renderPage(number) {
  page = number;
  grid.replaceChildren();
  for (const level of levels.slice(page * pageSize, (page + 1) * pageSize)) {
    const button = document.createElement('button');
    const art = document.createElement('canvas');
    const enabled = !!level.start;
    button.className = enabled ? 'playable' : 'locked';
    button.setAttribute('aria-label', 'Уровень ' + level.id + (enabled ? '' : ', закрыт'));
    button.setAttribute('aria-disabled', !enabled);
    button.onclick = () => enter(level, button);
    art.setAttribute('aria-hidden', 'true');
    levelPlate(art, level.id, enabled);
    button.append(art);
    grid.append(button);
  }
  pages.hidden = !lastPage;
  pages.querySelector('output').value = (page + 1) + ' / ' + (lastPage + 1);
  get('prev').disabled = page === 0;
  get('next').disabled = page === lastPage;
}

function changePage(delta) {
  if (page + delta < 0 || page + delta > lastPage) return;
  renderPage(page + delta);
  notice();
  grid.firstElementChild.focus();
  fx('move');
}

function paintSound() {
  sound.setAttribute('aria-pressed', audible);
  sound.title = audible ? 'Выключить звук' : 'Включить звук';
  icon(sound, audible ? 'sound' : 'muted');
}
sound.onclick = () => {
  audible = !audible;
  paintSound();
  try { localStorage.setItem('zabor-audio', audible ? 'on' : 'off'); } catch {}
  fx('on');
};

if (document.fullscreenEnabled) {
  fullscreen.hidden = false;
  icon(fullscreen,'expand');
  fullscreen.onclick = async () => {
    fx('move');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await get('game').requestFullscreen();
    } catch { notice('Полный экран недоступен'); }
  };
  document.addEventListener('fullscreenchange', () => {
    const full = !!document.fullscreenElement;
    fullscreen.title = full ? 'Выйти из полноэкранного режима' : 'На весь экран';
    fullscreen.setAttribute('aria-label', fullscreen.title);
    icon(fullscreen, full ? 'shrink' : 'expand');
  });
}

get('prev').onclick = () => changePage(-1);
get('next').onclick = () => changePage(1);
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
  const key = event.key;
  if (!stage.hidden) {
    if (key === 'Escape') exit();
    return;
  }
  if (key === 'PageDown') return changePage(1);
  if (key === 'PageUp') return changePage(-1);
  const buttons = [...grid.children];
  const i = buttons.indexOf(document.activeElement);
  if (key === 'Enter' && document.activeElement === document.body) {
    event.preventDefault();
    buttons[0].click();
    return;
  }
  const delta = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-3, ArrowDown:3}[key];
  if (!delta) return;
  event.preventDefault();
  const next = i < 0 ? 0 : i + delta;
  if (buttons[next]) {
    buttons[next].focus();
    fx('move');
  }
});

logo(get('logo'));
caption(get('caption'),'ВЫБОР УРОВНЯ');
icon(get('prev'),'prev');
icon(get('next'),'next');
paintSound();
renderPage(0);
coast(get('coast'));
