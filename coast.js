import { flag, paintTower } from './tower.js';
import { paintShore, rocks } from './shore.js';
import { makeBarrel, barrel } from './barrel.js';
import { pixelCanvas } from './pixel.js';
import { paintSky, paintSea, waves, birds } from './sky.js';

function layout(canvas) {
  const ratio = canvas.clientWidth / canvas.clientHeight;
  const w = Math.max(256, Math.round(270*ratio));
  const h = Math.round(w/ratio);
  const narrow = Math.min(1,Math.max(0,(1.48-ratio)/.7));
  const horizon = Math.round(h*(.713+.065*narrow));
  const radius = Math.round(25 - 8*narrow);
  const sunX=Math.round(w*(.839-.045*narrow));
  const sunY=horizon-radius-10;
  const ground=Math.round(h*(.79+.046*narrow));
  // Portrait stacks the tower under the grid. In landscape it sits beside it.
  const portrait=ratio < .95;
  const scale=portrait ? Math.min(1,(ground-.535*h)/176) : Math.min(1,w/460);
  const cx=Math.round(w*(portrait ? .192 : .119));
  const shore=Math.round(w*(.49-.027*narrow));
  return {w,h,horizon,radius,sunX,sunY,ground,narrow,scale,cx,shore};
}

export function coast(canvas) {
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let scene, p, sky, land;
  let request=0, last=0, active=true;
  function paint(t) {
    p.ctx.drawImage(sky.canvas,0,0);
    birds(p,scene,t);
    waves(p,scene,t);
    p.ctx.drawImage(land.canvas,0,0);
    flag(p,scene,t);
    rocks(p,scene,t);
    barrel(p,scene,t);
  }
  function frame(now) {
    if(now-last>1000/18) {
      paint(now*.001);
      last=now;
    }
    request=requestAnimationFrame(frame);
  }
  function refresh() {
    cancelAnimationFrame(request);
    if(document.hidden || !active) return;
    if(motion.matches) paint(0);
    else request=requestAnimationFrame(frame);
  }
  function resize() {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    scene=layout(canvas);
    const {w,h}=scene;
    p=pixelCanvas(w,h,canvas);
    sky=pixelCanvas(w,h);
    land=pixelCanvas(w,h);
    paintSky(sky,scene);
    scene.sparkles=paintSea(sky,scene);
    paintTower(land,scene);
    paintShore(land,scene);
    scene.barrelImage=makeBarrel();
    paint(0);
    refresh();
  }
  new ResizeObserver(resize).observe(canvas);
  document.addEventListener('visibilitychange',refresh);
  motion.addEventListener('change',refresh);
  resize();
  return enabled=>{ active=enabled; refresh(); };
}
