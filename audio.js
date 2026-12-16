const sounds = {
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
