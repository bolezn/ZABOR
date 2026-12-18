import { count } from './statistics.js';
import { clamp } from './race.js';

export const READY=1.8,HP=24;
const phases=[
  ['windup',.87],['kick',.97],['rest',.78],['stalk',.62],
  ['pounce',.91],['land',.79],['return',.78],['dance',5.2],['rest',.64]
];
export function create(){
  return {time:0,lives:3,hp:HP,x:-140,y:0,face:1,held:0,move:0,jump:-3,slide:-3,
    sprayed:-3,fired:-3,hurt:-3,hit:-3,phase:'intro',since:0,index:-1,round:0,
    boss:{x:165,y:0,dir:-1},bullets:[],dogs:[],outcome:null,done:false};
}

function shoot(s,fx){
  if(!s.held||s.time-s.fired<.43)return;
  s.face=s.held;
  s.fired=s.time;
  s.bullets.push({x:s.x+19*s.face,y:s.y+(s.low?13:27),dir:s.face});
  fx('shot');
}

export function act(s,key,fx){
  if(s.time<READY||s.outcome)return;
  if(key==='spray'&&s.time-s.sprayed>.6){
    s.sprayed=s.time;fx('spray');
  }
  if(key==='west'||key==='east')s.move=key==='west'?-1:1;
  if(key==='left'||key==='right')shoot(s,fx);
  if(key==='jump'&&!s.y){
    s.slide=-3;s.jump=s.time;fx('jump');
  }
  if(key==='slide'&&!s.y&&s.time-s.slide>.83){
    s.slide=s.time;fx('slide');
  }
}

function finish(s,result,fx){
  s.outcome=result;
  s.ended=s.time;
  s.move=s.held=0;
  s.dogs=[];s.bullets=[];
  fx(result==='won'?'won':'miss');
}

function hurt(s,fx){
  if(s.time-s.hurt<1.38)return;
  s.hurt=s.time;
  fx('hurt');
  if(--s.lives===0)finish(s,'lost',fx);
}

function next(s,fx){
  s.index=(s.index+1)%phases.length;
  if(!s.index)s.round++;
  s.phase=phases[s.index][0];
  s.since=s.time;
  const b=s.boss;
  b.from=b.x;
  if(s.phase==='windup'){
    b.dir=b.x>0?-1:1;
    fx('move');
  }
  if(s.phase==='stalk'){
    b.target=s.x;
    b.dir=b.x>s.x?-1:1;
  }
  if(s.phase==='kick'||s.phase==='pounce')fx('throw');
  if(s.phase==='rest'||s.phase==='land')b.y=0;
  if(s.phase==='land')fx('smash');
  if(s.phase==='return')b.edge=b.x>0?-180:180;
  if(s.phase==='dance'){
    b.dir=b.x>0?-1:1;
    s.spawn=0;
    fx('bark');
  }
}

function dogs(s,dt,fx){
  const age=s.time-s.since;
  if(s.phase==='dance'&&s.spawn<7&&age>=s.spawn*.59){
    const i=s.spawn++;
    const x=i%2?s.x*.42+Math.sin(i*7+s.round)*96:s.x;
    s.dogs.push({x,y:242,start:s.time,dir:x>0?1:-1,look:['ginger','patched','gold','slate','snow'][i%5]});
  }
  for(const d of s.dogs){
    const a=s.time-d.start;
    if(a<1.1){
      d.y=242*(1-(a/1.1)**2);
      if(!d.safe&&s.time-s.sprayed<.42&&Math.abs(d.x-s.x)<34&&d.y>s.y&&d.y<s.y+124){
        d.safe=true;
        count('dogs');
        d.dir=Math.abs(d.x)>170?-Math.sign(d.x):d.x>=s.x?1:-1;
        fx('bounce');
      }
      if(d.safe)d.x+=d.dir*145*dt;
      if(!d.safe&&Math.abs(d.x-s.x)<23&&d.y<s.y+(s.low?19:45)&&d.y+20>s.y){
        d.start=s.time-1.1;
        d.y=0;
        hurt(s,fx);
        if(s.outcome)return;
      }
    }else{
      d.y=0;
      if(a>1.38)d.x+=d.dir*226*dt;
    }
  }
  s.dogs=s.dogs.filter(d=>s.time-d.start<6);
}

function tick(s,dt,fx){
  const prev=s.time;
  s.time+=dt;
  const t=s.time,b=s.boss;
  if(s.outcome){
    const a=t-s.ended;
    if(s.lives){
      if(prev<s.ended+16.65&&t>=s.ended+16.65)count('puddles');
      for(const [at,sound] of [[.62,'smash'],[7.45,'miss'],[9,'siren'],[12.6,'engine'],[16.65,'splash'],[22.3,'record'],[23.4,'shout']])
        if(a>=at&&a-dt<at)fx(sound);
    }
    if(!s.lives)for(const [at,sound] of [[.45,'laugh'],[1.1,'laugh'],[2.15,'engine'],[4.9,'engine']])if(a>=at&&a-dt<at)fx(sound);
    s.done=a>=(s.lives?25.8:10.4);
    return;
  }
  if(t<READY)return;
  if(s.index<0||t-s.since>=phases[s.index][1])next(s,fx);
  const a=t-s.since,f=clamp(a/phases[s.index][1]);
  const jump=clamp((t-s.jump)/.9);
  s.y=464*jump*(1-jump);
  s.low=t-s.slide<.69;
  s.x=Math.max(-213,Math.min(213,s.x+s.move*dt*188));
  if(s.move&&!s.held)s.face=s.move;
  shoot(s,fx);
  b.y=0;
  if(s.phase==='kick'){
    b.x=b.from+(b.dir*180-b.from)*f;
    b.y=35;
    const dx=(s.x-b.x)*b.dir;
    if(dx>=-37&&dx<61&&!s.low&&s.y<81)hurt(s,fx);
  }
  if(s.phase==='pounce'||s.phase==='return'){
    const attack=s.phase==='pounce';
    b.x=b.from+((attack?b.target:b.edge)-b.from)*f;
    b.y=(attack?143:121)*4*f*(1-f);
    if(attack&&f>.62&&Math.abs(b.x-s.x)<37&&b.y<s.y+39&&s.y<b.y+65)hurt(s,fx);
  }
  if(s.phase==='land'&&a<.16&&Math.abs(s.x-b.x)<44&&s.y<22)hurt(s,fx);
  if(s.outcome)return;
  dogs(s,dt,fx);
  if(s.outcome)return;
  for(const shot of s.bullets){
    shot.x+=shot.dir*dt*470;
    if(Math.abs(shot.x-b.x)<27&&shot.y>=b.y&&shot.y<=b.y+83){
      shot.hit=true;
      s.hit=t;
      fx('hit');
      if(--s.hp===0)return finish(s,'won',fx);
    }
  }
  s.bullets=s.bullets.filter(v=>!v.hit&&Math.abs(v.x)<260);
}

export function advance(s,dt,fx){
  while(dt>0&&!s.done){
    const step=Math.min(1/120,dt);
    tick(s,step,fx);
    dt-=step;
  }
}
