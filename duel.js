import { count } from './statistics.js';
import { clamp } from './race.js';

export const READY=5, HP=15;
export const col=i=>60+120*(i%4);
export const row=i=>116+92*Math.floor(i/4);
export const surface=(s,i)=>row(i)+(s.broken.has(i)?20:0);
export const mix=(a,b,f)=>a+(b-a)*clamp(f);
const body=i=>({i,x:col(i),y:row(i)});

export function create(){
  return {time:0,lives:3,hp:HP,hero:body(9),boss:body(11),face:1,
    hurt:-5,hit:-5,fired:-5,impact:-5,round:0,phase:'intro',since:0,
    bullets:[],wood:[],broken:new Set(),outcome:null,done:false};
}

function move(s,offset,fx){
  const h=s.hero,i=h.i+offset;
  if(h.jump||i<0||i>11||Math.abs(i%4-h.i%4)>1) return;
  h.jump={x:h.x,y:h.y,start:s.time,offset};
  h.i=i;
  fx(offset===4?'slide':'jump');
}

function shoot(s,dir,fx){
  s.face=dir;
  if(s.time-s.fired<.72) return;
  s.fired=s.time;
  s.bullets.push({x:s.hero.x+dir*13,y:s.hero.y-27,dir});
  fx('shot');
}

export function act(s,key,fx){
  if(s.time<READY||s.outcome) return;
  if(key==='left'||key==='right') shoot(s,key==='left'?-1:1,fx);
  else move(s,{jump:-4,slide:4,west:-1,east:1}[key],fx);
}

function phase(s,name){
  s.phase=name;
  s.since=s.time;
}

function leap(s,target,carrying){
  const b=s.boss;
  b.from={x:b.x,y:b.y};
  b.i=target;
  phase(s,carrying?'carry':'flight');
}

function choose(s){
  const h=s.hero,b=s.boss;
  const intact=Array.from({length:12},(_,i)=>i).filter(i=>!s.broken.has(i));
  const options=intact.length?intact:[0,1,2,3,4,5,6,7,8,9,10,11];
  const direct=s.round%3===2;
  const floor=Math.floor(h.i/4);
  const side=h.i%4<2?3:0;
  let preferred=direct?h.i:4*floor+side;
  if(s.round%3===1) preferred=4*((floor+2)%3)+(3-side);
  if(preferred===b.i&&!direct) preferred+=preferred%4===3?-1:1;
  function score(i){
    return (i===preferred?10:0)+(row(i)===row(h.i)?4:0)
      +(i!==b.i?3:0)+Math.abs(col(i)-h.x)/160;
  }
  s.target=options.reduce((a,i)=>score(i)>score(a)?i:a);
  s.dive=s.round%2===0;
  phase(s,'warn');
}

function damage(s,fx){
  if(s.time-s.hurt<1.25) return;
  s.hurt=s.time;
  s.lives--;
  fx('hurt');
  if(!s.lives) finish(s,'lost',fx);
}

function finish(s,result,fx){
  s.outcome=result;
  s.ended=s.time;
  s.bullets=[];
  s.wood=[];
  s.boss.fallY=s.boss.y;
  s.hero.fallY=s.hero.y;
  s.hero.jump=null;
  fx(result==='won'?'won':'miss');
}

function smash(s,fx){
  const b=s.boss,h=s.hero;
  b.landingY=b.y;
  if(!s.broken.has(b.i)) count('tables');
  s.broken.add(b.i);
  s.impact=s.time;
  s.crack=b.i;
  phase(s,'grab');
  fx('smash');
  if(Math.abs(h.x-b.x)<52 && Math.abs(h.y-b.y)<37) damage(s,fx);
}

function enemy(s,fx){
  const b=s.boss,h=s.hero,a=s.time-s.since;
  switch(s.phase){
    case 'intro':
      if(s.time>=READY+.85) choose(s);
      break;
    case 'warn':
      if(a>.64){ leap(s,s.target,false); fx('jump'); }
      break;
    case 'flight':
    case 'carry': {
      const carrying=s.phase==='carry';
      const f=clamp(a/(carrying?.72:.85));
      b.x=mix(b.from.x,col(b.i),f);
      b.y=mix(b.from.y,surface(s,b.i),f)-Math.sin(f*Math.PI)*(row(b.i)===116?34:57);
      if(f===1){
        if(carrying) phase(s,'aim');
        else if(s.dive) smash(s,fx);
        else phase(s,'hammer');
      }
      break;
    }
    case 'hammer':
      if(a>.48) smash(s,fx);
      break;
    case 'grab':
      b.y=mix(b.landingY,surface(s,b.i),a/.19);
      if(a>.48){
        const floor=4*Math.floor(h.i/4);
        const dest=floor+(h.i%4<2?3:0);
        if((s.round%2 || row(b.i)!==row(h.i)) && dest!==b.i) { leap(s,dest,true); fx('jump'); }
        else phase(s,'aim');
      }
      break;
    case 'aim':
      if(a>.68){
        const dir=h.x<b.x?-1:1;
        s.wood.push({x:b.x,y:row(b.i)-14,dir,level:b.i});
        fx('throw');
        phase(s,'rest');
      }
      break;
    case 'rest':
      if(a>.81){s.round++;choose(s);}
  }
}

function tick(s,dt,fx){
  s.time+=dt;
  const h=s.hero,b=s.boss;
  if(s.outcome){
    s.done=s.time-s.ended>=(s.lives?5.4:.24);
    return;
  }
  if(s.time-dt<4.4&&s.time>=4.4) fx('start');
  if(s.time<READY) return;
  if(h.jump){
    const j=h.jump,f=clamp((s.time-j.start)/.43);
    h.x=mix(j.x,col(h.i),f);
    h.y=mix(j.y,surface(s,h.i),f)-Math.sin(f*Math.PI)*(j.offset===4?0:26);
    if(f===1) h.jump=null;
  } else h.y=Math.min(surface(s,h.i),h.y+160*dt);
  if(s.held) shoot(s,s.held,fx);
  enemy(s,fx);
  if(s.outcome) return;
  for(const shot of s.bullets){
    shot.x+=shot.dir*480*dt;
    if(Math.abs(shot.x-b.x)<21 && shot.y>=b.y-55 && shot.y<=b.y+2){
      shot.spent=true;
      s.hit=s.time;
      fx('hit');
      if(--s.hp===0){finish(s,'won',fx);return;}
    }
  }
  for(const plank of s.wood){
    plank.x+=plank.dir*202*dt;
    if(Math.abs(plank.x-h.x)<30 && plank.y>=h.y-46 && plank.y<=h.y+5){
      plank.spent=true;
      damage(s,fx);
      if(s.outcome) return;
    }
  }
  const active=item=>!item.spent&&item.x>-32&&item.x<512;
  s.bullets=s.bullets.filter(active);
  s.wood=s.wood.filter(active);
}

export function advance(s,dt,fx){
  while(dt>0&&!s.done){
    const step=Math.min(dt,1/120);
    tick(s,step,fx);
    dt-=step;
  }
}
