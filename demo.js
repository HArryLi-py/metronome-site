const range = document.querySelector('#speed');
const toggle = document.querySelector('#toggle');
const dots = [...document.querySelectorAll('#beats b')];
let frame = null, start = 0, last = -1, bpm = +range.value;
function paint(time) {
  const beat = Math.floor(Math.max(0,time-start)*bpm/60000)%4;
  if (beat !== last) {
    dots.forEach((el,i)=>el.classList.toggle('active', i===beat));
    last = beat;
  }
  frame = requestAnimationFrame(paint);
}
function update() {
  const now = performance.now();
  if (frame !== null) start = now - (now-start)*bpm/(+range.value);
  bpm = +range.value;
  document.querySelector('output').textContent = bpm;
  document.querySelector('#less').disabled = bpm <= +range.min;
  document.querySelector('#more').disabled = bpm >= +range.max;
}
range.oninput = update;
document.querySelector('#less').onclick = () => { range.stepDown(); update(); };
document.querySelector('#more').onclick = () => { range.stepUp(); update(); };
toggle.onclick = () => {
  if (frame === null) {
    start = performance.now();
    paint(start);
    toggle.textContent = '停止';
  } else {
    cancelAnimationFrame(frame);
    frame = null;
    last = -1;
    dots.forEach(el=>el.classList.remove('active'));
    toggle.textContent = '开始';
  }
};
update();
