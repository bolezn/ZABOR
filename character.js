import { ink,light } from './street-art.js';

export const skin='#ffb176', navy='#324366';

export function local(p,x,y) {
  p.ctx.save();
  p.ctx.translate(Math.round(x),Math.round(y));
}

export function limb(p,from,to,color,width=4) {
  const d=Math.floor(width/2);
  p.line(ink,from[0]-d-1,from[1]-d-1,to[0]-d-1,to[1]-d-1,width+2);
  p.line(color,from[0]-d,from[1]-d,to[0]-d,to[1]-d,width);
}

export function head(p,x,y,cap) {
  p.sprite([
    '...#######....',
    '..#hhccccc#...',
    '.#hcccccccc#..',
    '.#cccccccccc#.',
    '##############',
    '#bbbbbbbddddd#',
    '.###b#sssss#..',
    '..#bs#sss#s#..',
    '..#bsssssssw#.',
    '...#bssssss#..',
    '....#sssss#...',
    '.....#####....'
  ],{'#':ink,s:skin,b:'#602c37',d:'#416080',c:cap,h:'#6b85a1',w:'#ffde9e'},x,y);
}
