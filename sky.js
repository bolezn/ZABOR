import { randomSource } from './pixel.js';

function gradient(p, y0, y1, width, stops) {
  const bg = p.ctx.createLinearGradient(0,y0,0,y1);
  stops.forEach(([at, col])=>bg.addColorStop(at,col));
  p.rect(bg,0,y0,width,y1-y0);
}

// A separate silhouette and two sunlit fringes on each cloud bank.
export function cloud(p, x, y, w, h, palette, seed) {
  const rand = randomSource(seed);
  const lobes=[];
  let center = 0;
  while (center<w) {
    const radius = 3+rand(Math.ceil(h*.76));
    const height = 1+rand(3)+Math.sin(Math.PI*center/w)*(.28+rand(70)/100)*h;
    lobes.push([center, radius, height]);
    center += 3+rand(radius);
  }
  for(let i=0; i<w; i++) {
    let peak = 0;
    for(const [cx,r,t] of lobes) {
      const d = Math.abs(i-cx)/r;
      if(d<1) peak = Math.max(peak,t*Math.sqrt(1-d*d));
    }
    const base=0.1*h*(Math.sin(i*.15)+Math.sin(i*.045));
    const bottom=Math.round(base), top=-Math.floor(peak);
    const colorY = Math.round(top*.6 + Math.sin(i*.35)*h*.1);
    p.rect(palette[0],x+i,y+top,1,Math.max(1,bottom-top+1));
    p.rect(palette[1],x+i,y+colorY,1,Math.max(1,bottom-colorY+1));
    p.rect(palette[2],x+i,y+bottom,1,rand(12)===0?2:1);
  }
  for(let j=0; j<14; j++) {
    const dx=rand(w+24)-12;
    const dy=rand(7)+1;
    p.rect(palette[1+rand(2)],x+dx,y+dy,1+rand(1+Math.ceil(w/5)));
  }
}

function mountains(p,{ w, horizon, sunX }, rand) {
  // Distant mesas to the west and a headland fading into the sea.
  const ridge = [
    [0,24],[.06,22],[.1,29],[.15,27],[.18,13],[.23,17],
    [.26,16],[.27,30],[.32,31],[.33,21],[.35,20],[.355,34],[.39,35],
    [.4,24],[.44,14],[.5,23],[.55,20],[.59,13],[.62,13],[.66,18],
    [.67,23],[.705,24],[.715,15],[.75,9],[.78,8],[.8,4],[.88,2],[.92,5],[.96,9],[1,11]
  ];
  let j=0, noise=0;
  for(let x=0; x<w; x++) {
    const u=x/w;
    if (u>ridge[j+1][0]) j++;
    const [xa,ha]=ridge[j], [xb,hb]=ridge[j+1];
    noise = noise*.85+(rand(3)-1)*.63;
    const height = Math.round(ha+(hb-ha)*(u-xa)/(xb-xa)+noise);
    const dist=Math.abs(x-sunX);
    const top=horizon-height;
    p.rect(dist<41?'#ffaf65':dist<70?'#ed8867':'#ce696b',x,top,1,height+1);
    if (dist>46 && height>20) {
      p.rect('#f4946b',x,top,1,1+rand(4));
    }
  }
  const banks = [
    [[0,19],[.32,15],[.35,20],[.42,16],[.5,4],[.52,10],[.55,11],[.6,6],[.655,9],[.7,7],[.73,3],[.78,0]],
    [[0,13],[.18,16],[.28,5],[.42,10],[.49,4],[.55,7],[.62,5],[.64,1],[.7,0]],
    [[.88,0],[.94,4],[.97,10],[1,14]]
  ];
  for (const [i,bank] of banks.entries()) {
    for(let k=1; k<bank.length; k++) {
      const [x0,h0]=bank[k-1], [x1,h1]=bank[k];
      for(let x=Math.round(x0*w); x<Math.round(x1*w); x++) {
        const height=Math.round(h0+(h1-h0)*(x/w-x0)/(x1-x0));
        noise=noise*.8+(rand(3)-1)*.7;
        p.rect(['#ac546a','#794364','#b85b65'][i],x,horizon-height-Math.round(noise),1,height+Math.round(noise)+i+1);
      }
    }
  }
}

export function paintSky(p, scene) {
  const {w,horizon,sunX,sunY,radius} = scene;
  const rand=randomSource(84201);
  gradient(p,0,horizon,w,[
    [0,'#463873'],[.15,'#875396'],[.32,'#d66b93'],[.56,'#ff8368'],
    [.73,'#ffae54'],[.94,'#ffe085'],[1,'#ffb85b']
  ]);
  const glow=p.ctx.createRadialGradient(sunX,sunY,0,sunX,sunY,radius*3.7);
  glow.addColorStop(0,'#fffb94eb');
  glow.addColorStop(.4,'#ffce546e');
  glow.addColorStop(1,'#ffa14d00');
  p.rect(glow,0,0,w,horizon);
  for(let i=0; i<w/4; i++){
    const x=rand(w), y=rand(Math.floor(horizon*.4));
    p.rect(rand(3)?'#f9b99277':'#ffeeb9bb',x,y);
    if(rand(17)===0) {
      p.rect('#f5bcc890',x-1,y,3);
      p.rect('#f5bcc890',x,y-1,1,3);
      p.rect('#fff1bd',x,y);
    }
  }
  const violet=['#573a7c','#854881','#d86a91'];
  const plum=['#954d87','#c15d89','#ff947d'];
  const peach=['#ed7478','#fb856f','#ffbb77'];
  const gold=['#ffac5c','#ffbe65','#ffdb81'];
  cloud(p,-36,Math.round(horizon*.20),Math.round(w*.27),24,violet,4);
  cloud(p,Math.round(w*.8),Math.round(horizon*.24),Math.round(w*.29),27,violet,5);
  cloud(p,Math.round(w*.7),Math.round(horizon*.38),Math.round(w*.2),12,plum,99);
  cloud(p,Math.round(w*.9),Math.round(horizon*.46),Math.round(w*.19),20,plum,839);
  cloud(p,-30,Math.round(horizon*.47),Math.round(w*.29),27,plum,84);
  cloud(p,Math.round(w*.17),Math.round(horizon*.53),Math.round(w*.18),11,peach,17);
  cloud(p,Math.round(w*.63),Math.round(horizon*.6),Math.round(w*.17),9,peach,389);
  cloud(p,Math.round(w*.89),Math.round(horizon*.65),Math.round(w*.15),10,peach,9);
  cloud(p,Math.round(-w*.1),Math.round(horizon*.67),Math.round(w*.33),10,peach,644);
  for(let i=0; i<40; i++) {
    const y = Math.round(horizon*.4)+rand(Math.floor(horizon*.39));
    p.rect(y>horizon*.64?'#ffdf8d82':'#ffb38388',rand(w),y,3+rand(23));
  }

  p.oval('#ffda6f',sunX,sunY,radius+1,radius+1);
  p.oval('#fff9bf',sunX,sunY,radius,radius);
  for(const [dy,x0,x1] of [[.33,-1.7,-.48],[.5,.4,1.3],[.65,-1.3,.17],[.78,-1.1,1.1],[.92,-.9,.8]]) {
    p.rect('#ffce67',sunX+radius*x0,sunY+radius*dy,radius*(x1-x0),dy>.7?2:1);
  }
  cloud(p,Math.round(sunX+radius*.67),sunY+Math.round(radius*.2),Math.round(w*.19),5,gold,466);
  cloud(p,Math.round(w*.54),sunY+Math.round(radius*.35),Math.round(w*.25),6,gold,46);
  mountains(p,scene,rand);
}

export function birds(p, { sunX, sunY, radius }, t) {
  for (const [dx,dy,size,phase] of [[-1.6,-1.65,4,0],[-.9,-1.35,3,2],[.22,-1.67,3,4],[1.44,-.92,2,1]]) {
    const x = Math.round(sunX+dx*radius+Math.sin(t*.23+phase)*8);
    const y = Math.round(sunY+dy*radius+Math.sin(t*.47+phase)*3);
    const wing = Math.round(Math.sin(t*3.6+phase)) - 1;
    for (const d of [-1,1]) {
      p.line('#502a4d',x,y,x+d*(size-1),y+wing);
      p.rect('#502a4d',x+d*size,y+wing+1);
    }
  }
}

export function paintSea(p, scene) {
  const { w,h,horizon,sunX }=scene;
  const rand=randomSource(477);
  gradient(p,horizon,h,w,[
    [0,'#ffb269'],[.035,'#ed8271'],[.17,'#b76080'],[.36,'#724c82'],
    [.63,'#41407a'],[.87,'#2d3263'],[1,'#21264e']
  ]);
  const sparkles=[];
  const height=h-horizon;
  for (let y=0; y<height; y++) {
    const depth=y/height;
    const band=Math.floor(16+28*depth);
    for(let x=0; x<w;) {
      const n=1+rand(band);
      const left = Math.abs(x+n*.5-sunX);
      const color=left<25+14*depth ? '#ff84466b' : rand(3) ? '#44296355':'#f8929255';
      p.rect(color,x,horizon+y,n);
      x+=n+rand(18);
    }
    for (let i=0; i<4; i++) {
      sparkles.push({x:sunX+rand(2*band+24)-band-12,y:horizon+y,
        size:1+rand(13),depth,phase:rand(100),sun:true});
    }
    for(let i=0;i<w/46; i++) {
      sparkles.push({x:rand(w),y:horizon+y,size:1+rand(6+Math.floor(depth*6)),
        depth, phase:rand(100),sun:false});
    }
  }
  return sparkles;
}

export function waves(p,{sunX,sparkles},t) {
  for(const {x,y,depth,size,phase,sun} of sparkles) {
    const a=Math.sin(phase+t*(1.55+phase%5*.28));
    if(a<.14) continue;
    const dx=Math.round(Math.sin(t*1.6+phase)*2);
    const width=Math.round(a*size);
    const k=depth+.36*Math.abs(x-sunX)/27;
    const col = sun
      ? (k<.42?'#fff5b0':k<.79?'#ffcf6e':k<1?'#ff9856':k<1.23?'#ec6e65':'#c35c78')
      : (depth<.18?'#ffb881':depth<.43?'#e98d94':depth<.74?'#a277a1':'#67598e');
    p.rect(col,x-Math.floor(width/2)+dx,y,width);
    if (a>.975 && phase%5===0) {
      p.rect(sun?'#fff5ae':'#ffbb9b',x+dx,y-1,1,3);
      p.rect(sun?'#fff5ae':'#ffbb9b',x+dx-1,y,3);
    }
  }
}
