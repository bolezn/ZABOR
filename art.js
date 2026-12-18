import { pixelCanvas, randomSource } from './pixel.js';

const ink = '#21162d';

// Letter faces drawn on a 16 × 17 grid. Additional pixels are used for chipped paint.
const titlePaths = [
  [0,0,16,0,16,5,9,12,16,12,16,17,0,17,0,12,7,5,0,5],
  [0,17,0,6,3,0,13,0,16,6,16,17,10,17,10,13,6,13,6,17,
   0,17,6,9,10,9,10,6,9,4,7,4,6,6,6,9],
  [0,0,14,0,16,2,16,7,14,9,16,10,16,15,14,17,0,17,
   0,0,6,4,6,7,10,7,10,4,6,4,0,0,0,17,6,13,10,13,10,10,6,10,6,13,0,17],
  [0,2,2,0,14,0,16,2,16,15,14,17,2,17,0,15,0,2,
   6,4,6,13,10,13,10,4,6,4],
  [0,0,14,0,16,2,16,9,13,11,16,17,10,17,7,11,6,11,6,17,0,17,0,0,
   6,4,6,7,10,7,10,4,6,4]
];

export function logo(canvas) {
  const { ctx, rect } = pixelCanvas(184, 45, canvas);
  const mask = pixelCanvas(184, 45);
  const rand = randomSource(663);
  titlePaths.forEach((path, i) => {
    mask.poly(ink, path.map((n,j) => 2 * n + (j % 2 ? 3 : 4 + 36 * i)));
  });
  const image = mask.ctx.getImageData(0,0,184,45);
  const filled = (x,y) => image.data[4 * (y * 184 + x) + 3];
  // Small cuts give the right angles a less uniform silhouette.
  for (let i=0; i<5; i++) {
    for (const [x,y] of [[4,3],[34,3],[4,35],[34,35]]) {
      mask.ctx.clearRect(x+36*i,y,2,2);
    }
    const a = 9+36*i+rand(14);
    mask.ctx.clearRect(a,3,2,2);
    mask.ctx.clearRect(a+2,3,2,1);
    mask.ctx.clearRect(a+6,35,2,2);
  }
  image.data.set(mask.ctx.getImageData(0,0,184,45).data);
  // One connected dark contour, hard extrusion in two colours, then lettering.
  for (let dy=-3; dy<=8; dy++) {
    for (let dx=-3; dx<=3; dx++) {
      if (Math.abs(dx) + Math.max(0, -dy, dy-5) <= 5) ctx.drawImage(mask.canvas, dx, dy);
    }
  }
  for (const [offset,color] of [[5,'#863342'], [3,'#da552a'], [1,'#ff912e']]) {
    for (let x=2; x<182; x++) for (let y=2; y<38; y++) {
      if (filled(x,y)) rect(!filled(x-1,y) ? '#af4032' : color, x,y+offset);
    }
  }
  const tiers = ['#fff8c4','#fff0a3','#ffe285','#ffd367','#ffc04d','#ffae3f'];
  for (let y=3; y<37; y++) for (let x=3; x<181; x++) {
    if (!filled(x,y)) continue;
    const k = Math.floor((y-3)/6);
    let col = tiers[k];
    if (!filled(x,y-2)) col = '#fffae4';
    if (!filled(x-1,y)) col = '#fff6b8';
    if (!filled(x+1,y)) col = '#f79130';
    if (!filled(x,y+1)) col = '#f07829';
    rect(col,x,y);
    if (rand(72)===0 && filled(x-2,y) && filled(x,y-2)) {
      rect(k<2 ? '#f5cb6b' : '#f89934',x-rand(2),y,1+rand(2),1+rand(2));
    }
  }
}

export const alphabet = {
  '?':[14,17,1,2,4,0,4],
  Ц:[18,18,18,18,18,31,1],
  I:[31,4,4,4,4,4,31], W:[17,17,17,21,21,21,10], L:[16,16,16,16,16,16,31],
  E:[31,16,16,30,16,16,31], C:[15,16,16,16,16,16,15], O:[14,17,17,17,17,17,14],
  M:[17,27,21,21,17,17,17], T:[31,4,4,4,4,4,4], X:[17,17,10,4,10,17,17],
  A:[14,17,17,31,17,17,17],
  Х:[17,17,10,4,10,17,17],
  Г:[31,16,16,16,16,16,16], Д:[6,10,10,10,10,31,17], Ж:[21,21,21,14,21,21,21],
  И:[17,17,19,21,25,17,17], Й:[10,4,17,19,21,25,17], Л:[7,9,9,9,9,9,17],
  П:[31,17,17,17,17,17,17], С:[15,16,16,16,16,16,15], Ч:[17,17,17,15,1,1,1],
  Ш:[21,21,21,21,21,21,31], Э:[30,1,1,15,1,1,30], '!':[4,4,4,4,4,0,4],
  '№':[17,25,21,19,17,17,17], '—':[0,0,0,31,0,0,0],
  В:[30,17,17,30,17,17,30], Ы:[17,17,17,29,21,21,29],
  Б:[31,16,16,30,17,17,30], О:[14,17,17,17,17,17,14],
  Р:[30,17,17,30,16,16,16], У:[17,17,17,15,1,1,30],
  Н:[17,17,17,31,17,17,17], Я:[15,17,17,15,5,9,17],
  Ь:[16,16,16,30,17,17,30], Е:[31,16,16,30,16,16,31],
  М:[17,27,21,21,17,17,17], Ю:[18,21,21,29,21,21,18],
  З:[14,17,1,6,1,17,14], А:[14,17,17,31,17,17,17],
  К:[17,18,20,24,20,18,17], Т:[31,4,4,4,4,4,4],
  '0':[14,17,19,21,25,17,14], '1':[4,12,4,4,4,4,14],
  '2':[14,17,1,2,4,8,31], '3':[30,1,1,14,1,1,30],
  '4':[2,6,10,18,31,2,2], '5':[31,16,16,30,1,1,30],
  '6':[14,16,16,30,17,17,14], '7':[31,1,2,4,8,8,8],
  '8':[14,17,17,14,17,17,14], '9':[14,17,17,15,1,1,14]
};

export function caption(canvas, text) {
  const length = text.length * 14 - 3;
  const w = length + 104;
  const { ctx } = pixelCanvas(w, 22, canvas);
  const mask = pixelCanvas(w,22);
  [...text].forEach((ch,i) => {
    alphabet[ch]?.forEach((bits,y) => {
      for (let x=0; x<5; x++) if (bits & (16>>x)) mask.rect(ink,52+14*i+2*x,3+2*y,3,2);
    });
  });
  for (const x of [25,w-40]) {
    mask.sprite(['...#...','...#...','#######','.#####.','..###..','.##.##.','.#...#.'],{'#':ink},x,3,2);
  }
  for (const x of [2,w-21]) mask.rect(ink,x,9,19,2);
  for (let i=-2; i<=2; i++) for (let j=-2; j<=4; j++) {
    ctx.drawImage(mask.canvas,i,j);
  }
  mask.ctx.globalCompositeOperation = 'source-atop';
  mask.rect('#fff3cc',0,0,w,22);
  for (const x of [0,w-46]) mask.rect('#ffce61',x,0,46,22);
  ctx.drawImage(mask.canvas,0,0);
}

const digits = [
  ['01110','11011','11011','11011','11011','11011','01110'],
  ['00110','01110','11110','00110','00110','00110','11111'],
  ['11110','00011','00011','01110','11000','11000','11111'],
  ['11110','00011','00011','01110','00011','00011','11110'],
  ['11011','11011','11011','11111','00011','00011','00011'],
  ['11111','11000','11000','11110','00011','00011','11110'],
  ['01111','11000','11000','11110','11011','11011','01110'],
  ['11111','00011','00110','00110','01100','01100','01100'],
  ['01110','11011','11011','01110','11011','11011','01110'],
  ['01110','11011','11011','01111','00011','00011','11110']
];

function plate(p, w, h, active, icon) {
  const { rect } = p;
  const [base,dark,rim,edge,face,low,glint] = active
    ? ['#9e4026','#d76a25','#ffb22e','#fff596','#ffce46','#ffb42c','#fffaaf']
    : ['#31243c','#403047','#746178','#a69096','#4b405e','#433854','#c0a3a0'];
  function bevel(color, offset, bottom, cut) {
    const x=offset, y=offset, height=h-y-bottom, width=w-2*offset;
    rect(color,x+cut,y,width-2*cut,height);
    rect(color,x,y+cut,width,height-2*cut);
    if (cut>1) rect(color,x+1,y+1,width-2,height-2);
  }
  bevel('#21182f',0,0,icon?2:3);
  bevel(base,2,2,1);
  bevel(dark,2,3,1);
  bevel(rim,2,icon?3:5,1);
  bevel(edge,2,icon?5:7,1);
  bevel(icon?face:rim,3,icon?4:6,1);
  if (icon) return;
  bevel(active?'#d5882d':'#372a49',4,7,1);
  bevel(face,5,8,1);
  rect(low,5,h/2,w-10,h/2-9);
  rect(low,6,h-9,w-12);
  rect(glint,4,2,9);
  rect(glint,w-18,2,4);
  rect(active?'#ffed82':'#86758c',6,h-8,w-12);
  for (const dx of [6,w-9]) for (const dy of [6,h-12]) {
    rect(active?'#ffe77b':'#79677c',dx,dy+2,3,2);
    rect(active?'#b7602a':'#2a203b',dx,dy,3,3);
    rect(active?'#f7a932':'#625573',dx,dy,2,2);
    rect(glint,dx,dy);
  }
}

const lock = [
 '...####...','..#wwww#..','.#ws..sw#.','.#w#..#w#.','.#s#..#s#.',
 '##########','#wwwwwwww#','#sss##sss#','#sss##sss#','#sss##sss#',
 '#ssssssss#','#bbbbbbbb#','##########'
];

export function levelPlate(canvas, id, available, badge) {
  const p = pixelCanvas(72,44,canvas);
  plate(p,72,44,available,false);
  if (available && badge) badge(p);
  const label = String(id);
  const size = label.length < 3 ? 3 : 2;
  let x = Math.round((72 - (label.length*6-1)*size)/2);
  if (available && badge) x=13;
  if (!available) x -= 6;
  const y = Math.floor((41 - 7*size)/2);
  for (const digit of label) {
    const rows = digits[digit];
    p.sprite(rows, {1:available?'#ffea70':ink}, x, y+2, size);
    p.sprite(rows, {1:available?'#392037':'#b2a1b7'}, x, y, size);
    x += 6*size;
  }
  if (!available) p.sprite(lock,{'#':ink,w:'#f7d8b2',s:'#c6a68e',b:'#927487'},48,18);
}

const icons = {
  pause:Array(10).fill('www..www'),
  sound:['.....w......','....ww....w.','...www..w..w','wwwwww...w.w','wwwwww...w.w','wwwwww...w.w','wwwwww...w.w','...www..w..w','....ww....w.','.....w......'],
  muted:['.....w......','....ww......','...www......','wwwwww.w...w','wwwwww..w.w.','wwwwww...w..','wwwwww..w.w.','...www.w...w','....ww......','.....w......'],
  expand:['wwww....wwww','wwww....wwww','ww........ww','ww........ww','............','............','ww........ww','ww........ww','wwww....wwww','wwww....wwww'],
  shrink:['..ww....ww..','..ww....ww..','wwww....wwww','wwww....wwww','............','............','wwww....wwww','wwww....wwww','..ww....ww..','..ww....ww..'],
  prev:['.....ww.','....ww..','...ww...','..ww....','.ww.....','.ww.....','..ww....','...ww...','....ww..','.....ww.']
};
icons.next=icons.prev.map(row=>[...row].reverse().join(''));

export function icon(button, name) {
  const p = pixelCanvas(24,24,button.querySelector('canvas'));
  const glyph = icons[name], x = (24-glyph[0].length)/2;
  plate(p,24,24,false,true);
  p.sprite(glyph,{w:ink},x,7);
  p.sprite(glyph,{w:'#fff0c8'},x,6);
}
