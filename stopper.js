const playPauseButton = document.getElementById("play-pause-button");
const stopButton = document.getElementById("stop-button");

playPauseButton.addEventListener("click", () => {
    if (playPauseButton.getAttribute("aria-label") === "Play") {
        console.log("mukodik");
        playPauseButton.setAttribute("aria-label", "Pause");
    } else {
        console.log("megallit");
        playPauseButton.setAttribute("aria-label", "Play");
    }
});

stopButton.addEventListener("click", () => {
    console.log("megallit");
    playPauseButton.setAttribute("aria-label", "Play");
});
