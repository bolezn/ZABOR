export function wash(p,x,y,w,h,colors,horizontal=false){
  const g=p.ctx.createLinearGradient(x,y,x+(horizontal?w:0),y+(horizontal?0:h));
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
  p.rect(g,x,y,w,h);
}

export function glow(p,x,y,r,color,aspect=1){
  const {ctx}=p;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(1,aspect);
  const g=ctx.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,color);
  g.addColorStop(1,color.slice(0,7)+'00');
  ctx.fillStyle=g;
  ctx.fillRect(-r,-r,r*2,r*2);
  ctx.restore();
}

export function glint(p,x,y,n,color='#fff9ce'){
  p.rect(color,x-n,y,2*n+1);
  p.rect(color,x,y-n-1,1,2*n+3);
  p.rect('#ffffff',x,y);
}

export function vignette(p,w,h,tint='#150f345c'){
  const {ctx}=p;
  ctx.save();
  ctx.scale(w,h);
  const g=ctx.createRadialGradient(.5,.46,.32,.5,.5,.73);
  g.addColorStop(0,tint.slice(0,7)+'00');
  g.addColorStop(.58,tint.slice(0,7)+'15');
  g.addColorStop(1,tint);
  ctx.fillStyle=g;
  ctx.fillRect(0,0,1,1);
  ctx.restore();
}
