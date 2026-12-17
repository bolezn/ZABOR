import { clamp } from './race.js';

export const BEGIN=7.5, FINISH=39, IMPACT=40.8, END=45;
export const BURST=4, RELOAD=2;
const waves=[
  [11.2,' E '],[12.8,'E D'],[14.3,' DM'],[15.8,'ME '],
  [16.45,'M  '],[17.5,'D D'],[18.4,' M '],[19.9,'EME'],[21.6,' DD'],
  [22.2,'  M'],[23.6,'MM '],[24.15,' M '],[25,'D E'],[26.2,' ME'],
  [27.7,'DEM'],[28.27,'  M'],[29,'M D'],[30.4,' MD'],[30.95,' M '],
  [31.75,'M  '],[32.5,'ED '],[33.9,'M E'],[35.3,'DMD'],[36.5,' M '],[37.9,'ME ']
];
const types={
  E:{kind:'eagle',hp:1,speed:.36},
  D:{kind:'drone',hp:3,speed:.43},
  M:{kind:'missile',hp:3,speed:.56}
};

export function create(){
  const targets=[];
  for(const [at,pattern] of waves){
    [...pattern].forEach((ch,lane)=>{
      if(types[ch]) targets.push({...types[ch],at,lane,hit:-1});
    });
  }
  return {time:0,lives:3,lane:1,target:1,angle:0,turn:null,hurt:-2,
    held:false,fired:-1,ammo:BURST,reload:0,targets,shots:[],effects:[]};
}

function fire(s,fx){
  if(!s.ammo||s.time-s.fired<.17||s.turn) return;
  s.shots.push({lane:s.lane,y:.085});
  s.fired=s.time;
  if(!--s.ammo) s.reload=s.time+RELOAD;
  fx('burst');
}

export function act(s,key,fx){
  if(s.time<BEGIN||s.time>=FINISH) return;
  if(key==='fire') fire(s,fx);
  else s.target=Math.max(0,Math.min(2,s.target+(key==='west'?-1:1)));
}

function tick(s,dt,fx){
  const before=s.time;
  s.time=Math.min(END,before+dt);
  const crossed=t=>before<t&&s.time>=t;
  if(crossed(4.35)) fx('engine');
  if(crossed(BEGIN)) fx('start');
  if(crossed(FINISH)) fx('siren');
  if(crossed(IMPACT)) fx('boom');
  if(crossed(44.3)) fx(s.lives?'won':'miss');
  if(s.time<BEGIN) return;
  if(!s.turn && s.target!==s.lane){
    s.turn={start:s.time,from:s.lane,dir:Math.sign(s.target-s.lane)};
    fx('roll');
  }
  if(s.turn){
    const {start,from,dir}=s.turn;
    const f=clamp((s.time-start)/.48);
    const u=f*f*(3-2*f);
    s.lane=from+dir*u;
    s.angle=dir*2*Math.PI*u;
    if(f===1){s.turn=null;s.angle=0;}
  }
  if(!s.ammo && s.time>=s.reload) s.ammo=BURST;
  if(s.held&&s.time<FINISH) fire(s,fx);
  for(const shot of s.shots){
    shot.y+=dt*1.35;
    for(const obj of s.targets){
      if(!obj.hp||obj.lane!==shot.lane) continue;
      const y=(obj.at-s.time)*obj.speed;
      if(Math.abs(y-shot.y)>.055||y>1) continue;
      shot.spent=true;
      obj.hit=s.time;
      if(!--obj.hp){
        s.effects.push({lane:obj.lane,y,at:s.time,kind:obj.kind});
        fx(obj.kind==='eagle'?'bounce':'smash');
      }else fx('hit');
      break;
    }
  }
  s.shots=s.shots.filter(b=>!b.spent&&b.y<1.1);
  s.effects=s.effects.filter(e=>s.time-e.at<.65);
  for(const obj of s.targets){
    if(!obj.hp||Math.abs(obj.at-s.time)*obj.speed>.105||Math.abs(obj.lane-s.lane)>.39) continue;
    obj.hp=0;
    s.effects.push({lane:obj.lane,y:0,at:s.time,kind:obj.kind});
    if(s.lives&&s.time-s.hurt>1.18){
      s.lives--;
      s.hurt=s.time;
      fx('hurt');
    }
  }
}

export function advance(s,dt,fx){
  while(dt>0&&s.time<END){
    const step=Math.min(dt,1/120);
    tick(s,step,fx);
    dt-=step;
  }
}
