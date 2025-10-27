
let startTime; 
let elapsedTime = 0; 
let timerInterval; 
let isRunning = false; 

// DOM elements
const display = document.getElementById('display');
const startPauseBtn = document.getElementById('startPauseBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

/**
 * Formats milliseconds into a standard HH:MM:SS format.
 * @param {number} ms - The time in milliseconds.
 * @returns {string} The formatted time string.
 */
function formatTime(ms) {
    
    const totalSeconds = Math.floor(ms / 1000);
    const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0'); 
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    return `${minutes}:${seconds}:${milliseconds}`;
}


function printTime() {
    elapsedTime = Date.now() - startTime;
    display.textContent = formatTime(elapsedTime);
}


function startTimer() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(printTime, 10);
        
        isRunning = true;
        startPauseBtn.textContent = 'Pause';
        startPauseBtn.style.backgroundColor = '#f39c12'; // Change color to orange
    }
}


function pauseTimer() {
    if (isRunning) {
        clearInterval(timerInterval); 
        isRunning = false;
        startPauseBtn.textContent = 'Start';
        startPauseBtn.style.backgroundColor = '#2ecc71';
    }
}


function resetTimer() {
    clearInterval(timerInterval); 
    isRunning = false;
    elapsedTime = 0; 
    display.textContent = '00:00:00'; 
    startPauseBtn.textContent = 'Start';
    startPauseBtn.style.backgroundColor = '#2ecc71';
}


startPauseBtn.addEventListener('click', () => {
    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }
});


stopBtn.addEventListener('click', pauseTimer);


resetBtn.addEventListener('click', resetTimer);