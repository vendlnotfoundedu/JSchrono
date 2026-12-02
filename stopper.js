const playPauseButton = document.getElementById("play-pause-button");
const stopButton = document.getElementById("reset-button");
const timeDisplay = document.getElementById("time-display");
const playPausePath = document.getElementById("playPausePath");

const INTERVAL = 100; // 100 milliseconds for tenths of a second
const CLICK_EVENT = "click";
const SECONDS_MODULO = 60;
const TENTHS_MODULO = 10;
const MINUTES_MODULO = 60;

let counter = 0;
let isRunning = false;
let counterInterval;

const padder = (num) => num.toString().padStart(2, "0");

const parseTime = (time) => {
    const tenths = counter % TENTHS_MODULO;
    const seconds = Math.floor(counter / TENTHS_MODULO) % SECONDS_MODULO;
    const minutes = Math.floor(counter / (SECONDS_MODULO * TENTHS_MODULO)) % MINUTES_MODULO;

    return `${padder(minutes)}:${padder(seconds)}.${tenths}`;
};

playPauseButton.addEventListener(CLICK_EVENT, () => {
    if (!isRunning) {
        isRunning = true;
        counterInterval = setInterval(() => {
            counter++;
            timeDisplay.textContent = parseTime();
        }, INTERVAL);
        const d =
            "M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z";
        playPausePath.setAttribute("d", d);
        return;
    }
    clearInterval(counterInterval);
    isRunning = false;
});

stopButton.addEventListener("click", () => {
    clearInterval(counterInterval);
    isRunning = false;
    counter = 0;
    timeDisplay.textContent = parseTime();
});
