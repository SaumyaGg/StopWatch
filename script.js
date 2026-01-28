let hours = 0;
let minutes = 0;
let seconds = 0;
let intervalId;
let running = false;

// Initialize Current Date
document.addEventListener('DOMContentLoaded', () => {
    const datePicker = document.getElementById('datePicker');
    const today = new Date().toISOString().split('T')[0];
    datePicker.value = today;
});  


// Update stopwatch display
function updateDisplay() {
  const display = document.getElementById('stopwatch');
  display.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Start stopwatch
async function startStopwatch() {
  if (running) return;
  running = true;
  
  await new Promise((resolve) => {
    intervalId = setInterval(() => {
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 1000);
    resolve();
  });
}

// Stop/pause stopwatch
function stopStopwatch() {
  if (intervalId) {
    clearInterval(intervalId);
    running = false;
  }
}

// Reset stopwatch
function resetStopwatch() {
  clearInterval(intervalId);
  running = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateDisplay();
}


document.getElementById('startBtn').addEventListener('click', () => {
  startStopwatch();
});

document.getElementById('stopBtn').addEventListener('click', () => {
  stopStopwatch();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  resetStopwatch();
});
