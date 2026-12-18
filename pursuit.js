import { count } from './statistics.js';
import { clamp } from './race.js';

export const BEGIN=4, FINISH=45;
export const course=[
  [7,'.d.'],[9,'pl.'],[11,'c.g'],[13,'.qp'],[15.3,'kbk'],
  [17.6,'hc.'],[19.3,'lsd'],[21,'pg.'],[22.7,'dcl'],[24.7,'kbk'],
  [26.7,'q.g'],[28.3,'hhh'],[29.9,'.rd'],[31.5,'plq'],[33.3,'kbk'],
  [35.2,'hc.'],[36.7,'grl'],[38.2,'s.p'],[39.7,'hhh'],[41.5,'kbk'],[43.3,'rgc']
];

export function create(){
  return {time:0,lives:3,lane:1,target:1,action:null,since:-2,hurt:-2,outcome:null,done:false};
}

export function act(s,key,fx){
  if(s.time<BEGIN||s.outcome)return;
  if(key==='west'||key==='east'){
    const next=Math.max(0,Math.min(2,s.target+(key==='west'?-1:1)));
    if(next!==s.target)fx('move');
    s.target=next;
  }else if(!s.action){
    s.action=key;
    s.since=s.time;
    fx(key);
  }
}

export function lift(s){
  return s.action==='jump'?Math.sin(Math.PI*clamp((s.time-s.since)/.96)):0;
}

function end(s,result,fx){
  s.outcome=result;
  s.ended=s.time;
  s.action=null;
  fx(result==='won'?'won':'siren');
}

export function advance(s,dt,fx){
  while(dt>0&&!s.done){
    const step=Math.min(1/120,dt);
    dt-=step;
    const prev=s.time;
    s.time+=step;
    if(s.outcome){
      s.done=s.time-s.ended>=(s.lives?5:3.2);
      continue;
    }
    if(prev<1.6&&s.time>=1.6)fx('siren');
    s.lane+=Math.sign(s.target-s.lane)*Math.min(step*4.8,Math.abs(s.target-s.lane));
    if(s.time-s.since>(s.action==='jump'?.96:.83))s.action=null;
    for(const [at,row] of course){
      if(prev>=at||s.time<at)continue;
      const lane=Math.round(s.lane),type=row[lane];
      if(type==='d'&&s.action==='slide'){
        s.bump={at,lane};
        count('dogs');
        fx('bounce');
        continue;
      }
      if(type==='.'||('bh'.includes(type)?s.action==='slide':'kdgl'.includes(type)&&lift(s)>.32))continue;
      if(type==='g')count('puddles');
      s.hurt=s.time;
      fx(type==='g'?'splash':'hurt');
      if(!--s.lives)end(s,'lost',fx);
    }
    if(s.time>=FINISH)end(s,'won',fx);
  }
}
