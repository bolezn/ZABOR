export const INTRO = 4;
export const RUN = 75;
export const FINISH = INTRO + RUN;
export const END = FINISH + 5;
export const SPEED = 108;
export const JUMP = .89;
export const SLIDE = .8;
export const clamp = n => Math.min(1, Math.max(0, n));

// Times are measured at the runner, so resizing the screen never shifts a collision.
const course = [
  [3,'pool'], [6.3,'sit'], [9,'run'], [11.8,'leap'], [14.5,'pool'],
  [17.2,'ride'], [19.9,'sit'], [21.7,'pool'], [24,'leap'], [26,'run'],
  [28.2,'ride'], [30.5,'leap'], [32.1,'pool'], [34,'run'], [36.2,'sit'],
  [38,'leap'], [40.7,'ride'], [43,'pool'], [44.6,'run'], [46.3,'leap'],
  [48,'pool'], [49.5,'sit'], [51.8,'ride'], [54,'leap'], [55.5,'run'],
  [57.3,'pool'], [59.1,'leap'], [61.6,'ride'], [63.6,'run'], [65.3,'leap'],
  [66.9,'pool'], [68.5,'sit'], [70.8,'ride'], [72.8,'pool']
];

export function newRace(random = Math.random) {
  return {
    time:0, lives:3, action:null, impact:null, pending:null,
    obstacles:course.map(([at,type])=>({
      at:at+INTRO, type, crash:type==='ride' && random()<.25,
      hit:false, splashed:false
    }))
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
  let speed = {pool:SPEED, sit:SPEED, ride:172, run:160, leap:164}[item.type];
  const fall=1.28-until;
  const crashed=item.crash && fall>=0;
  let offset=until*speed;
  if (item.crash) offset=until*SPEED + Math.max(0,-fall)*(speed-SPEED);
  const air=item.type==='leap' ? 43*Math.sin(Math.PI*clamp((.59-until)/1.18)) : 0;
  const clearance=crashed?19:({pool:4,sit:21,run:17,ride:43,leap:100})[item.type];
  const radius=crashed?22:({pool:20,sit:12,run:15,ride:14,leap:15})[item.type];
  return {until,offset,fall,crashed,air,clearance,radius};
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
  if(action && now>=action.end) {
    state.action=null;
    if(state.pending) act(state,state.pending,fx);
    state.pending=null;
  }
  for(const item of state.obstacles) {
    if(item.hit || Math.abs(item.at-now)>2) continue;
    const {offset,crashed,clearance,radius}=obstacle(item,now);
    if(crashed && !item.splashed) {
      item.splashed=true;
      fx('splash');
    }
    if(Math.abs(offset)>radius) continue;
    if(item.type==='leap' ? state.action?.kind==='slide' : height(state)>=clearance) continue;
    item.hit=true;
    state.impact={time:now, pool:item.type==='pool'||crashed};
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
