const sounds = {
  laugh:[330,196,330,196],shout:[220,330,262,440,196],
  spray:[1470,1175,988], ring:[784,1047,784,1047],
  engine:[110,131,165,196,220,262], roll:[523,659,784,523], burst:[147,82], boom:[110,65,49,41,33],
  smash:[147,82,55,49], throw:[294,220,147], hit:[880,440],
  shot:[131,65], siren:[440,659,440,659],
  bark:[196,131,220,147], bounce:[262,440,659],
  jump:[392,587,784], slide:[294,196], splash:[523,330,147], horn:[220,220,165],
  hurt:[196,131,82], won:[523,659,784,1047,1319], miss:[392,330,262,196,131],
  on: [523, 784], move: [392], locked: [165, 131],
  start: [523, 659, 784, 1047], back: [659, 523]
};
let context;
export function play(sound) {
  if (!window.AudioContext) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') context.resume();
  sounds[sound].forEach((frequency, index) => {
    const start = context.currentTime + 0.075 * index;
    const wave = context.createOscillator(), gain = context.createGain();
    wave.type = 'square';
    wave.frequency.value = frequency;
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.045, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
    wave.connect(gain).connect(context.destination);
    wave.start(start);
    wave.stop(start + 0.13);
  });
}
