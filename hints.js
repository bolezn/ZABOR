const labels={
  ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Space:'Пробел'
};

export function setupHints(box,keys,combat,finale,chase,flight,up,down){
  const sideways=flight?'Бочка':chase?'Смена полосы':finale?'Бег':'Прыжок вбок';
  const actions=[
    ['west','east',sideways],
    ['jump',combat&&!finale?'Этаж вверх':up.replace('▲ ','')],
    ['slide',combat&&!finale?'Этаж вниз':down.replace('▼ ','')],
    ['left','right','Огонь ← →'],
    ['fire','Огонь'],
    ['spray','Баллончик ↑']
  ];
  const list=box.querySelector('dl');
  for(const row of actions){
    const action=row.pop();
    const codes=Object.keys(keys).filter(code=>row.includes(keys[code]));
    if(!codes.length)continue;
    const dt=document.createElement('dt'),dd=document.createElement('dd');
    for(const code of codes){
      const key=document.createElement('kbd');
      key.textContent=labels[code]||code.slice(3);
      dt.append(key);
    }
    dd.textContent=action;
    list.append(dt,dd);
  }
  list.insertAdjacentHTML('beforeend','<dt><kbd>Esc</kbd><kbd>P</kbd></dt><dd>Пауза</dd>');
  const button=box.querySelector('button');
  function toggle(){
    list.hidden=!list.hidden;
    button.setAttribute('aria-expanded',String(!list.hidden));
    button.querySelector('span').textContent=list.hidden?'Подсказки':'Скрыть';
  }
  button.onclick=toggle;
  return toggle;
}
