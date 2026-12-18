import { count } from './statistics.js';
export const BEGIN=11, FINISH=37, END=45;
const encounters=[
  [14.5,1,'back'],[14.5,2,'leap'],[16,0,'boat'],[17,2,'swim'],
  [19.6,1,'gun'],[19.8,2,'back'],[22,0,'swim'],[22,2,'leap'],
  [24.7,2,'gun'],[24.7,1,'boat'],[27,0,'back'],[27,2,'swim'],
  [29.6,1,'gun'],[30,0,'leap'],[32.3,2,'boat'],[32.3,1,'back'],
  [35.1,0,'gun'],[35.3,2,'swim']
];

export function create(){
  const hazards=[];
  for(const [at,lane,type] of encounters){
    const speed={leap:.34,back:.34,swim:.36,boat:.36,gun:.36}[type];
    hazards.push({at,lane,type,speed});
    if(type==='gun'){
      for(let i=0;i<3;i++){
        const fire=at-2.55+i*.32;
        const speedShot=.57;
        hazards.push({at:fire+(at-fire)*speed/speedShot,fire,lane,type:'shot',speed:speedShot});
      }
    }
  }
  return {time:0,lives:3,lane:1,target:1,hurt:-2,hazards};
}

export function act(s,kind,fx){
  if(s.time<BEGIN || s.time>=FINISH) return;
  const next=s.target+(kind==='jump'?-1:1);
  if(next<0||next>2) return;
  s.target=next;
  fx('move');
}

const cues=[[1,'horn'],[2.25,'bounce'],[2.95,'splash'],[6.9,'jump'],[8,'splash'],
  [11,'start'],[39,'splash'],[39.8,'jump']];

export function advance(s,dt,fx){
  const before=s.time;
  s.time=Math.min(END,before+dt);
  const crossed=t=>before<t && s.time>=t;
  for(const [t,name] of cues) if(crossed(t)) fx(name);
  if(crossed(2.95)) count('puddles');
  if(crossed(41)&&!s.lives) fx('siren');
  if(crossed(44)) fx(s.lives?'won':'miss');
  for(const h of s.hazards){
    if(h.type==='shot'&&crossed(h.fire)) fx('shot');
    if(h.type==='leap'&&(crossed(h.at-.75)||crossed(h.at+.38))) fx('splash');
  }
  if(s.time>=FINISH) s.target=1;
  for(let t=before;t<s.time;){
    const step=Math.min(1/90,s.time-t);
    t+=step;
    s.lane+=Math.sign(s.target-s.lane)*Math.min(step*4.6,Math.abs(s.target-s.lane));
    if(!s.lives || t-s.hurt<1.35) continue;
    for(const h of s.hazards){
      const window=h.type==='shot'?.095:.33;
      if(!h.hit && Math.abs(t-h.at)<window && Math.abs(s.lane-h.lane)<.47){
        h.hit=true;
        s.lives--;
        s.hurt=t;
        fx('hurt');
        break;
      }
    }
  }
}
