import { count } from './statistics.js';
export const INTRO = 4;
export const RUN = 33;
export const FINISH = INTRO + RUN;
export const END = FINISH + 5;
export const SPEED = 108;
export const JUMP = .89;
export const SLIDE = .8;
export const clamp = n => Math.min(1, Math.max(0, n));

// Times are measured at the runner, so resizing the screen never shifts a collision.
const course = [
  [3,'pool'], [5,'sit','ginger'], [7.3,'ride','cap'],
  [9.25,'leap','black'], [11,'double'], [13.1,'ride','tiger'],
  [14.9,'run','snow'], [16.4,'pool'], [18.5,'ride','braid'],
  [20.35,'leap','gold'], [22,'sit','patched'], [24.1,'ride','deer'],
  [25.9,'double'], [27.4,'run','slate'], [29.5,'ride','beard'],
  [31.25,'leap','snow']
];

export function newRace(random = Math.random) {
  const obstacles=course.map(([at,type,look])=>({
    at:at+INTRO, type, look, crash:type==='ride' && random()<.25,
    hit:false, splashed:false, bumpedAt:null
  }));
  const riders=obstacles.filter(o=>o.type==='ride');
  const available=riders.filter(o=>!o.crash);
  const pick=pool=>pool.splice(Math.floor(random()*pool.length),1)[0];
  const chased=pick(available.length ? available : riders);
  chased.crash=false;
  chased.chase=true;
  if(available.length) pick(available).wheelie=true;
  if(available.length>1 && random()<.45) pick(available).wheelie=true;
  return {
    time:0, lives:3, action:null, impact:null, pending:null,
    obstacles
  };
}

export function act(state, kind, fx) {
  const {time,action}=state;
  if (time<INTRO-.5 || time>=FINISH) return;
  if (action) {
    if (action.end-time < .14) state.pending=kind;
    return;
  }
  state.action={kind, start:time, end:time+(kind==='jump'?JUMP:SLIDE)};
  fx(kind);
}

export function height(state) {
  const {action,time}=state;
  if (action?.kind!=='jump') return 0;
  const f=clamp((time-action.start)/JUMP);
  return 264*f*(1-f);
}

export function obstacle(item, time) {
  const until=item.at-time;
  const speed = {pool:SPEED, double:SPEED, sit:SPEED, ride:172, run:160, leap:164}[item.type];
  const fall=1.28-until;
  const crashed=item.crash && fall>=0;
  let offset=until*speed;
  if (item.crash) offset=until*SPEED + Math.max(0,-fall)*(speed-SPEED);
  const overhead=item.type==='leap'||!!item.wheelie;
  const air=overhead ? 43*Math.sin(Math.PI*clamp((.78-until)/1.38)) : 0;
  const tilt=item.wheelie ? .52*clamp((1.06-until)/.32)*clamp((until+.74)/.35) : 0;
  const clearance=crashed?19:({pool:4,double:4,sit:21,run:17,ride:43,leap:100})[item.type];
  const radius=crashed?22:({pool:20,double:32,sit:12,run:15,ride:14,leap:15})[item.type];
  return {until,offset,fall,crashed,air,clearance,radius,overhead,tilt};
}

export function travel(time) {
  const t=time-INTRO;
  if(t<0) return .5*SPEED*Math.max(0,t+1)**2;
  const brake=clamp(t-RUN+1);
  return SPEED*(.5+Math.min(RUN,t)-.5*brake*brake);
}

function tick(state, dt, fx) {
  const {time:prev, action}=state;
  state.time=Math.min(END,prev+dt);
  const now=state.time;
  if(prev<1.4 && now>=1.4) fx('horn');
  if(prev<FINISH+2 && now>=FINISH+2) fx(state.lives?'won':'miss');
  if(!state.lives && prev<FINISH+2.03 && now>=FINISH+2.03) count('puddles');
  if(action && now>=action.end) {
    state.action=null;
    if(state.pending) act(state,state.pending,fx);
    state.pending=null;
  }
  for(const item of state.obstacles) {
    if(item.hit || item.bumpedAt!==null || Math.abs(item.at-now)>2) continue;
    if(item.chase){
      if(prev<item.at-.95 && now>=item.at-.95) fx('bark');
      continue;
    }
    const {offset,crashed,overhead,clearance,radius}=obstacle(item,now);
    if(crashed && !item.splashed) {
      item.splashed=true;
      fx('splash');
    }
    if(Math.abs(offset)>radius) continue;
    const slide=state.action?.kind==='slide';
    if(slide && (item.type==='sit'||crashed)){
      item.bumpedAt=now;
      count(crashed?'riders':'dogs');
      fx(crashed?'splash':'bounce');
      continue;
    }
    if(overhead ? slide : height(state)>=clearance) continue;
    item.hit=true;
    state.impact={time:now, pool:item.type==='pool'||item.type==='double'||crashed};
    if(state.impact.pool) count('puddles');
    if(state.lives) {
      state.lives--;
      fx('hurt');
    }
  }
}

export function advance(state, seconds, fx) {
  while(seconds>0 && state.time<END) {
    const dt=Math.min(1/120,seconds);
    tick(state,dt,fx);
    seconds-=dt;
  }
}
