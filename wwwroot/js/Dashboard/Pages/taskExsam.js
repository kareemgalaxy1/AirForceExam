let totalSecs = 60 * 60;
let currentSecs = totalSecs;
const timerDisplay = document.getElementById('examTimer');
const timerProgress = document.getElementById('timerProgress');
const timerBar = document.querySelector('.timer-sticky-bar');

function update() {
    if (currentSecs <= 0) {
        clearInterval(timerInterval);
        timerDisplay.textContent = "00:00";
        return;
    }

    currentSecs--;
    const mins = Math.floor(currentSecs / 60);
    const secs = currentSecs % 60;
    timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    const pct = (currentSecs / totalSecs) * 100;
    timerProgress.style.width = pct + "%";

    if (pct < 10) {
        timerBar.classList.add('timer-danger');
        timerProgress.style.background = "#ff3b3b";
    }
}

const timerInterval = setInterval(update, 1000);

function confirmSubmit() {
    if (confirm("هل أنت متأكد من تسليم الامتحان؟ لن تتمكن من العودة لتعديل الإجابات.")) {
        window.location.href = "/Dashboard/Exams";
    }
}