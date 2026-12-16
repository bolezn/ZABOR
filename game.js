import { levels } from './levels.js';
import { coast } from './coast.js';
import { logo, caption, levelPlate, icon } from './art.js';
import { play } from './audio.js';

const get = id => document.getElementById(id);
const menu = get('menu'), grid = get('levels'), stage = get('stage');
const pages = get('pages'), sound = get('sound'), fullscreen = get('fullscreen');
const pageSize = 6, lastPage = Math.ceil(levels.length / pageSize) - 1;
let page = 0, messageTimer, disposeLevel, chosen, previewing, audible = true;
try { audible = localStorage.getItem('zabor-audio') !== 'off'; } catch {}

const completed = new Set();
const progressKey = id => 'zabor-completed-' + id;
try {
  for (const { id } of levels) {
    if (localStorage.getItem(progressKey(id)) === '1') completed.add(id);
  }
} catch {}

function unlocked(level) {
  return !!level.start && (level.requires == null || completed.has(level.requires));
}

function complete(id) {
  if (completed.has(id)) return;
  completed.add(id);
  try { localStorage.setItem(progressKey(id), '1'); } catch {}
  renderPage(page);
  const next = levels.find(level => level.requires === id && unlocked(level));
  if (next) chosen = next.id;
  return next?.id;
}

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
  background(true);
  menu.hidden = false;
  document.title = 'ZABOR — Выбор уровня';
  const focus = grid.querySelector('[data-id="' + chosen + '"]') ?? grid.firstElementChild;
  focus?.focus({ preventScroll: true });
  fx('back');
}

function clearPreview(){
  if(!previewing) return;
  previewing.querySelector('.preview').remove();
  previewing.setAttribute('aria-label',previewing.dataset.name);
  previewing=undefined;
}

function enter(level, button) {
  if(button!==previewing) clearPreview();
  grid.querySelector('.shake')?.classList.remove('shake');
  if (!unlocked(level)) {
    void button.offsetWidth;
    button.classList.add('shake');
    notice(level.requires ? 'Сначала пройди уровень ' + level.requires : 'Уровень ' + level.id + ' закрыт');
    fx('locked');
    return;
  }
  notice();
  if(level.preview && !previewing) {
    previewing=button;
    button.dataset.name=button.getAttribute('aria-label');
    button.setAttribute('aria-label',button.dataset.name+' — Играть');
    const preview=document.createElement('span');
    preview.className='preview';
    const animation=new Image();
    animation.alt='';
    animation.src=level.preview;
    const label=document.createElement('b');
    label.textContent='▶ ИГРАТЬ';
    preview.append(animation,label);
    button.append(preview);
    button.focus({preventScroll:true});
    fx('move');
    return;
  }
  chosen = level.id;
  clearPreview();
  background(false);
  menu.hidden = true;
  stage.hidden = false;
  document.title = 'ZABOR — Уровень ' + level.id;
  fx('start');
  disposeLevel = level.start({ stage, exit, fx, notice, complete: () => complete(level.id) });
}

function renderPage(number) {
  clearPreview();
  page = number;
  grid.replaceChildren();
  for (const level of levels.slice(page * pageSize, (page + 1) * pageSize)) {
    const button = document.createElement('button');
    const art = document.createElement('canvas');
    const enabled = unlocked(level);
    button.dataset.id = level.id;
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
    if (key === 'Escape' && !stage.querySelector('#race')) exit();
    return;
  }
  if(key==='Escape') clearPreview();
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
const background=coast(get('coast'));
