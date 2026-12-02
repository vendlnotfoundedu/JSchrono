const playPauseButton = document.getElementById("play-pause-button");
const stopButton = document.getElementById("stop-button");
const timeDisplay = document.getElementById("time-display");
let counter = 0;

playPauseButton.addEventListener("click", () => {
    if (playPauseButton.getAttribute("aria-label") === "Play") {
        console.log("mukodik");
        setTimeout(() => {
            counter++;
            timeDisplay.textContent = `00:${counter.toString().padStart(2, "0")}.0`;
        }, 1000);
        playPauseButton.setAttribute("aria-label", "Pause");
        timeDisplay.textContent = "00:00.0";
    } else {
        console.log("megallit");
        playPauseButton.setAttribute("aria-label", "Play");
    }
});

stopButton.addEventListener("click", () => {
    console.log("megallit");
    playPauseButton.setAttribute("aria-label", "Play");
});
