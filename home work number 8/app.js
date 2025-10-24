const timeEl = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

let timerId = null;

function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  timeEl.textContent = `${hh}:${mm}:${ss}`;
}

function startClock() {
  if (timerId !== null) return;
  updateClock();
  timerId = setInterval(updateClock, 1000);
}

function stopClock() {
  clearInterval(timerId);
  timerId = null;
}

startBtn.addEventListener('click', startClock);
stopBtn.addEventListener('click', stopClock);

// Стартуем сразу (если нужно — можешь убрать эту строку)
startClock();
