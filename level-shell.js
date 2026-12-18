import { showCredits } from './statistics.js';
import { setupHints } from './hints.js';
import { pixelCanvas } from './pixel.js';
import { caption, icon } from './art.js';
import { hearts, progress } from './route.js';

export function startLevel({ stage, exit, fx, resetProgress, complete, playNext }, {
  title, makeScene, create, advance, act, finish=Infinity, end, begin=0,
  combat=false, finale=false, flight=false, chase=false, drawMeter, isOver=s=>s.time>=end,
  up='Прыжок', down='Подкат', win='УСПЕЛ!', loss='ОПОЗДАЛ!', meterStart=4
}) {
  stage.innerHTML = `
    <canvas id="race" aria-label="${title}"></canvas>
    <div id="lives" role="status"><canvas></canvas></div>
    <div id="distance"><canvas></canvas></div>
    <aside id="hints" aria-label="Управление">
      <dl id="keyList"></dl>
      <button type="button" aria-controls="keyList" aria-expanded="true" aria-keyshortcuts="1"><kbd>1</kbd> <span>Скрыть</span></button>
    </aside>
    <div id="actions">
      <button id="slide">${down}</button>
      <button id="jump">${up}</button>
    </div>
    <div id="panel" hidden>
      <h2><canvas></canvas></h2>
      <p id="unlocked" role="status" hidden></p>
      <div>
        <button id="continue">Продолжить</button>
        <button id="nextLevel" hidden>Следующий уровень</button>
        <button id="restart">Заново</button>
        <button id="back">В меню</button>
        <button id="resetProgress" hidden>Сбросить прогресс</button>
      </div>
    </div>`;
  const get=id=>document.getElementById(id);
  const pause=document.createElement('button');
  pause.innerHTML='<canvas aria-hidden="true"></canvas>';
  pause.setAttribute('aria-label','Пауза');
  pause.title='Пауза';
  get('options').prepend(pause);
  icon(pause,'pause');
  const hints=get('hints');
  const panel=get('panel'), actions=get('actions');
  if(combat){
    actions.className='combat';
    actions.innerHTML=`
      <button id="left">Q ◀ Огонь</button><button id="right">Огонь ▶ E</button>
      <button id="west" aria-label="Прыгнуть влево">← A</button>
      <button id="east" aria-label="Прыгнуть вправо">D →</button>
      <button id="jump">▲ Вверх</button><button id="slide">▼ Вниз</button>`;
  }
  if(finale){
    actions.classList.add('finale');
    actions.insertAdjacentHTML('beforeend','<button id="spray">F ▲ Баллончик</button>');
    get('west').setAttribute('aria-label','Влево');
    get('east').setAttribute('aria-label','Вправо');
    get('jump').textContent='▲ Прыжок';
    get('slide').textContent='▼ Подкат';
  }
  if(chase){
    actions.className='chase';
    actions.innerHTML=`
      <button id="west" aria-label="Влево">◀ A</button>
      <button id="east" aria-label="Вправо">D ▶</button>
      <button id="slide">▼ Подкат</button>
      <button id="jump">▲ Прыжок</button>`;
  }
  if(flight){
    actions.className='flight';
    actions.innerHTML=`
      <button id="west">◀ A</button>
      <button id="fire">Огонь</button>
      <button id="east">D ▶</button>`;
  }
  const lifeBar=pixelCanvas(48,14,get('lives').firstChild);
  const meter=pixelCanvas(125,13,get('distance').firstChild);
  const scene=makeScene(get('race'));
  const listeners=new AbortController();
  const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal:listeners.signal});
  let state=create(), paused=false, request, previous, shownLives=-1;

  function draw(){
    scene.draw(state);
    if(finale)get('distance').hidden=get('lives').hidden=state.outcome==='won';
    if(shownLives!==state.lives){
      shownLives=state.lives;
      get('lives').setAttribute('aria-label','Жизни — '+shownLives+' из 3');
      hearts(lifeBar,state.lives);
    }
    meter.ctx.clearRect(0,0,125,13);
    if(drawMeter) drawMeter(meter,state);
    else progress(meter,state.time,meterStart,finish);
    hints.hidden=paused || !!state.outcome || state.time>=finish;
    actions.hidden=paused || !!state.outcome || state.time<begin || state.time>=finish;
  }

  function showPanel(){
    paused=true;
    state.held=0;
    if(finale)state.move=0;
    cancelAnimationFrame(request);
    hints.hidden=actions.hidden=true;
    const finished=isOver(state);
    const title=finished?(state.lives?win:loss):'ПАУЗА';
    get('credits')?.remove();
    const credits=finale&&finished&&state.lives>0;
    get('resetProgress').hidden=!credits;
    if(credits)showCredits(panel);
    panel.hidden=false;
    panel.classList.toggle('finished',finished);
    panel.querySelector('h2').setAttribute('aria-label',title);
    caption(panel.querySelector('canvas'),title);
    const next = finished && state.lives > 0 && complete();
    get('unlocked').hidden = !next;
    if (next) get('unlocked').textContent = 'Уровень ' + next + ' открыт!';
    get('continue').hidden=finished;
    get('nextLevel').hidden=!(finished && state.lives && playNext);
    pause.hidden=true;
    get(!finished?'continue':get('nextLevel').hidden?'restart':'nextLevel').focus({preventScroll:true});
  }

  function frame(now){
    const dt=Math.max(0,Math.min(.2,(now-previous)/1000));
    previous=now;
    advance(state,dt,fx);
    draw();
    if(isOver(state)) showPanel();
    else request=requestAnimationFrame(frame);
  }

  function resume(){
    panel.hidden=true;
    pause.hidden=false;
    paused=false;
    previous=performance.now();
    draw();
    request=requestAnimationFrame(frame);
  }

  function command(kind){
    if(paused || state.outcome) return;
    if(kind==='fire') state.held=true;
    if(kind==='left'||kind==='right') state.held=kind==='left'?-1:1;
    act(state,kind,fx);
  }

  get('continue').onclick=resume;
  if(playNext) get('nextLevel').onclick=playNext;
  get('restart').onclick=()=>{
    state=create();
    fx('start');
    resume();
  };
  get('resetProgress').onclick=resetProgress;
  get('back').onclick=exit;
  pause.onclick=showPanel;
  function release(name){
    if(finale&&((name==='west'&&state.move===-1)||(name==='east'&&state.move===1)))state.move=0;
    if(name==='fire') state.held=false;
    if((name==='left'&&state.held===-1)||(name==='right'&&state.held===1)) state.held=0;
  }
  for(const b of actions.querySelectorAll('button')){
    const name=b.id;
    b.onpointerdown=e=>{
      if(e.button===0) {
        e.preventDefault();
        if((combat||flight) && e.isTrusted && !b.hasPointerCapture(e.pointerId)) b.setPointerCapture(e.pointerId);
        command(name);
      }
    };
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>release(name);
    b.onclick=e=>{if(e.detail===0){command(name);release(name);}};
  }
  const keys=flight?{KeyA:'west',ArrowLeft:'west',KeyD:'east',ArrowRight:'east',Space:'fire'}:{ArrowUp:'jump',KeyW:'jump',Space:'jump',ArrowDown:'slide',KeyS:'slide'};
  if(finale)keys.KeyF='spray';
  if(combat) Object.assign(keys,{ArrowLeft:'west',KeyA:'west',ArrowRight:'east',KeyD:'east',KeyQ:'left',KeyE:'right'});
  if(chase){
    Object.assign(keys,{ArrowLeft:'west',KeyA:'west',ArrowRight:'east',KeyD:'east'});
    const track=get('race');
    let swipe;
    listen(track,'pointerdown',e=>{
      swipe=e;
      track.setPointerCapture(e.pointerId);
    });
    listen(track,'pointermove',e=>{
      if(swipe?.pointerId!==e.pointerId)return;
      const x=e.clientX-swipe.clientX,y=e.clientY-swipe.clientY;
      if(Math.max(Math.abs(x),Math.abs(y))<23)return;
      swipe=null;
      command(Math.abs(x)>Math.abs(y)?(x<0?'west':'east'):(y<0?'jump':'slide'));
    });
    listen(track,'lostpointercapture',()=>{swipe=null;});
  }
  const toggleHints=setupHints(hints,keys,combat,finale,chase,flight,up,down);
  listen(document,'keyup',e=>release(keys[e.code]));
  listen(window,'blur',()=>{state.held=0;if(finale)state.move=0;});
  listen(document,'keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey) return;
    if(e.code==='Digit1'||e.code==='Numpad1'){
      e.preventDefault();
      if(!e.repeat&&!hints.hidden)toggleHints();
      return;
    }
    if(e.code==='Escape'||e.code==='KeyP'){
      e.preventDefault();
      if(e.repeat) return;
      if(!paused) showPanel();
      else if(isOver(state)) exit();
      else resume();
      return;
    }
    if(paused) return;
    const action=keys[e.code];
    if(!action) return;
    e.preventDefault();
    if(!e.repeat) command(action);
  });
  listen(document,'visibilitychange',()=>{
    if(document.hidden && !paused) showPanel();
  });
  const observer=new ResizeObserver(()=>{scene.fit();draw();});
  observer.observe(stage);
  resume();
  return ()=>{
    listeners.abort();
    observer.disconnect();
    cancelAnimationFrame(request);
    pause.remove();
  };
}
