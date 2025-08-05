let [hours, minutes, seconds] = [0, 0, 0];
let timer = null;
let isRunning = false;

function updateDisplay() {
  const display = document.getElementById('display');
  let h = hours < 10 ? '0' + hours : hours;
  let m = minutes < 10 ? '0' + minutes : minutes;
  let s = seconds < 10 ? '0' + seconds : seconds;
  display.innerText = `${h}:${m}:${s}`;
}

function stopwatch() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
  }
  updateDisplay();
}

function startStop() {
  if (!isRunning) {
    timer = setInterval(stopwatch, 1000);
    isRunning = true;
    document.querySelector('.buttons button').innerText = 'Pause';
  } else {
    clearInterval(timer);
    isRunning = false;
    document.querySelector('.buttons button').innerText = 'Start';
  }
}

function reset() {
  clearInterval(timer);
  [hours, minutes, seconds] = [0, 0, 0];
  updateDisplay();
  isRunning = false;
  document.querySelector('.buttons button').innerText = 'Start';
  document.getElementById('laps').innerHTML = '';
}

function recordLap() {
  if (isRunning) {
    const lapTime = document.getElementById('display').innerText;
    const lapItem = document.createElement('li');
    lapItem.innerText = `Lap: ${lapTime}`;
    document.getElementById('laps').appendChild(lapItem);
  }
}
