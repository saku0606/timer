const timer = document.getElementById("timer");
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");

let time = 30;
let intervalId;
let isRunning = false;

start.addEventListener("click", () => {
    intervalId = setInterval(() => {
        if (time > 0) {
            time = time - 1;
            timer.textContent = time;
            isRunning = true;
        } else {
            timer.textContent = "終わり";
            clearInterval(intervalId)
            isRunning = false;
        }
    }, 1000);
});

stop.addEventListener("click", () => {
    clearInterval(intervalId);
    isRunning = false;
});

reset.addEventListener("click", () => {
    // タイマーを止める
    // timeを30に戻す
    // 画面を30に戻す
    clearInterval(intervalId)
    time = 30
    timer.textContent = 30
    isRunning = false;
});