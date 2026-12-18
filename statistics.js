const totals={dogs:0,riders:0,tables:0,puddles:0};
const key=name=>'zabor-total-'+name;

function read(name){
  try{
    const n=Number(localStorage.getItem(key(name)));
    if(Number.isSafeInteger(n)&&n>=0)totals[name]=Math.max(n,totals[name]);
  }catch{}
  return totals[name];
}

export function count(name){
  totals[name]=read(name)+1;
  try{localStorage.setItem(key(name),totals[name]);}catch{}
}

export function resetStatistics(){
  for(const name of Object.keys(totals)){
    totals[name]=0;
    try{localStorage.removeItem(key(name));}catch{}
  }
}

export function showCredits(panel){
  const dogs=read('dogs');
  const rank=dogs===0?'Бакалавр':dogs<=2?'Магистр':'Доктор';
  panel.querySelector('h2').insertAdjacentHTML('afterend',`
    <section id="credits" aria-label="Статистика игры">
      <ol>
        <li>Собак сшиблено: <b>${dogs}</b></li>
        <li>Самокатчиков сшиблено: <b>${read('riders')}</b></li>
        <li>Сломано столов: <b>${read('tables')}</b></li>
        <li>Поклонов луже: <b>${read('puddles')}</b></li>
        <li>Получено дипломов ПАТАУ: <b>10</b></li>
      </ol>
      <strong>Оценка: ${rank} ПАТАУ</strong>
    </section>`);
}
