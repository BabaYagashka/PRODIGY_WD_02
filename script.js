let startTime;
let elapsedTime = 0;
let timerInterval;

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stopBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");

function timeToString(time) {
  let diffInHrs = time / 3600000;
  let hh = Math.floor(diffInHrs);
  let diffInMin = (diffInHrs - hh) * 60;
  let mm = Math.floor(diffInMin);
  let diffInSec = (diffInMin - mm) * 60;
  let ss = Math.floor(diffInSec);
  let diffInMs = (diffInSec - ss) * 100;
  let ms = Math.floor(diffInMs);

  return {
    mm: mm.toString().padStart(2, "0"),
    ss: ss.toString().padStart(2, "0"),
    ms: ms.toString().padStart(2, "0"),
  };
}

function print(time) {
  const { mm, ss, ms } = timeToString(time);
  document.getElementById("minutes").innerText = mm;
  document.getElementById("seconds").innerText = ss;
  document.getElementById("milliseconds").innerText = ms;
}

function start() {
  startTime = Date.now() - elapsedTime;
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    print(elapsedTime);
  }, 10);
  toggleButtons("RUNNING");
}

function pause() {
  clearInterval(timerInterval);
  toggleButtons("PAUSED");
}

function stop() {
  clearInterval(timerInterval);
  toggleButtons("STOPPED");
}

function reset() {
  clearInterval(timerInterval);
  print(0);
  elapsedTime = 0;
  document.getElementById("lapsList").innerHTML = "";
  toggleButtons("RESET");
}

function lap() {
  const lapsList = document.getElementById("lapsList");
  const li = document.createElement("li");
  const { mm, ss, ms } = timeToString(elapsedTime);
  li.innerHTML = `<span>Lap ${
    lapsList.children.length + 1
  }</span> <span>${mm}:${ss}:${ms}</span>`;
  lapsList.prepend(li);
}

function toggleButtons(state) {
  if (state === "RUNNING") {
    startBtn.style.display = "none";
    pauseBtn.style.display = "block";
    stopBtn.disabled = false;
    lapBtn.disabled = false;
  } else if (state === "PAUSED") {
    startBtn.style.display = "block";
    pauseBtn.style.display = "none";
    stopBtn.disabled = false;
    lapBtn.disabled = true;
  } else if (state === "STOPPED") {
    startBtn.style.display = "block";
    pauseBtn.style.display = "none";
    stopBtn.disabled = true;
    lapBtn.disabled = true;
  } else {
    // RESET
    startBtn.style.display = "block";
    pauseBtn.style.display = "none";
    stopBtn.disabled = true;
    lapBtn.disabled = true;
  }
}

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);
