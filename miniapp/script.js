const textElement = document.getElementById("text");
const input = document.getElementById("input");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const timeEl = document.getElementById("time");
const restartBtn = document.getElementById("restart");

const sampleText = "The quick brown fox jumps over the lazy dog.";
let timer = null;
let timeLeft = 60;
let started = false;

// Load sample text
function loadText() {  // show the text on the screen it split the text into char and put  inside span tag //
    textElement.innerHTML = "";
    sampleText.split("").forEach((char, i) => {
        const span = document.createElement("span");
        span.innerText = char;
        textElement.appendChild(span);
    });
}
loadText();

// Start timer
function startTimer() {  //The timer starts only when the user begins typing.It counts down from 60 seconds to 0.

   if (started) return;
    started = true;

    timer = setInterval(() => {
        timeLeft--;
        timeEl.innerText = timeLeft;

        if (timeLeft <= 0) endTest();
    }, 1000);
}

// Handle typing input    This runs every time the user types something.

// The code compares:

// what the user typed

// with the actual text

// If the character matches → make it green

// If wrong → make it red
input.addEventListener("input", () => {
    startTimer();

    const typed = input.value.split("");
    const spans = textElement.querySelectorAll("span");

    let correct = 0;

    spans.forEach((span, i) => {
        const typedChar = typed[i];

        if (typedChar == null) {
            span.classList.remove("correct", "incorrect");
        } else if (typedChar === span.innerText) {
            span.classList.add("correct");
            span.classList.remove("incorrect");
            correct++;
        } else {
            span.classList.add("incorrect");
            span.classList.remove("correct");
        }
    });

    const accuracy = Math.round((correct / typed.length) * 100) || 100;
    accuracyEl.innerText = accuracy + "%";

    // WPM calculation
    let wordsTyped = input.value.trim().split(" ").length;
    let timeSpent = 60 - timeLeft;
    let wpm = timeSpent > 0 ? Math.round(wordsTyped / (timeSpent / 60)) : 0;
    wpmEl.innerText = wpm;
});

// Finish test
function endTest() {  //Stops the timer.
// disables the typing box   Shows final WPM and accuracy.

    clearInterval(timer);
    input.disabled = true;
}

// Restart again to type and test;
restartBtn.addEventListener("click", () => {
    input.value = "";
    input.disabled = false;
    started = false;
    timeLeft = 60;
    timeEl.innerText = 60;
    wpmEl.innerText = 0;
    accuracyEl.innerText = "100%";
    loadText();
});
