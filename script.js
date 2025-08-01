//Getting all DOM elements
    const timerDisplay = document.getElementById("display-watch");
    const startBtn = document.getElementById("start-btn");
    const stopBtn = document.getElementById("pause-btn");
    const resetBtn = document.getElementById("reset-btn");

//Setting default timer
    let startTime = 0;
    let halfTime = 0;
    let timerBreak;

//Declaring function for start timer
function TimerBegins() {
    startTime = Date.now() - halfTime;

    timerBreak = setInterval(() => {
        halfTime = Date.now() - startTime;
        timerDisplay.textContent = formatTime(halfTime);
    }, 10);
    
    startBtn.disabled = true;
    stopBtn.disabled = false;
}

//Converting time
function formatTime(halfTime) {
    const milliseconds = Math.floor((halfTime % 1000) / 10);
    const seconds = Math.floor((halfTime % (1000 * 60)) / 1000);
    const minutes = Math.floor((halfTime % (1000 * 60 * 60)) / (1000 * 60));
    const hours = Math.floor(halfTime / (1000 * 60 * 60));

    return (
    (hours > 9 ? hours : "0" + hours) +
    ":" +
    (minutes > 9 ? minutes : "0" + minutes) +
    ":" +
    (seconds > 9 ? seconds : "0" + seconds) +
    "." +
    (milliseconds > 9 ? milliseconds : "0" + milliseconds)
    );
}
//Declaring function to stop timer
function stopTimer(){
    clearInterval(timerBreak);
    startBtn.disabled = false;
    stopBtn.disabled = true;
}

//Declaring function to reset timer
function resetTimer(){
    clearInterval(timerBreak)

    halfTime = 0;
    timerDisplay.textContent = "00:00:00.00";

    startBtn.disabled = false;
    stopBtn.disabled = true;
}

//Fuctional buttons actions
    startBtn.addEventListener("click", TimerBegins);
    stopBtn.addEventListener("click", stopTimer);
    resetBtn.addEventListener("click", resetTimer);