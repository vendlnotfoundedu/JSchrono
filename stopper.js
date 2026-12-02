const playPauseButton = document.getElementById("play-pause-button");
const stopButton = document.getElementById("reset-button");
const timeDisplay = document.getElementById("time-display");
let counter = 0;
let isRunning = false;
let counterInterval;

playPauseButton.addEventListener("click", () => {
    if (!isRunning) {
        console.log("mukodik");
        isRunning = true;
        counterInterval = setInterval(() => {
            counter++;
            timeDisplay.textContent = `00:${counter.toString().padStart(2, "0")}.0`;
        }, 1000);
        return;
    }
    clearInterval(counterInterval);
    isRunning = false;
});

stopButton.addEventListener("click", () => {
    clearInterval(counterInterval);
    console.log("megallit");
    isRunning = false;
    counter = 0;
    timeDisplay.textContent = "00:00.0";
});
