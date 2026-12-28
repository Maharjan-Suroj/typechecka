let currentindex = 0;

const target = document.getElementById("target");
const wordEl = document.getElementById("word");
const wpmEL = document.getElementById("wpm");
const timerEl = document.getElementById("timer");

document.getElementById("best").textContent = localStorage.getItem("BestWpm") || 0;

const caret = document.createElement("span");
caret.className = "caret";

let timerstart;
let starttime = 30;
let startTimeMs = null;

let correctChars = 0;

let currentWordWrap = document.createElement("span");
currentWordWrap.style.whiteSpace = "nowrap";
wordEl.appendChild(currentWordWrap);

const activewords = [];

const mobileInput = document.getElementById("mobileInput");
const typingArea = document.querySelector(".words") || wordEl;

typingArea?.addEventListener("pointerdown", () => {
    mobileInput?.focus();
});

for (let i = 1; i <= 150; i++) {
    const randomWords = wordsBank[Math.floor(Math.random() * wordsBank.length)];
    activewords.push(randomWords);
}

const targetchars = activewords.join(" ").split("");

const letterSpans = targetchars.map((char) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;

    if (char === " ") {
        wordEl.appendChild(span);
        currentWordWrap = document.createElement("span");
        currentWordWrap.style.whiteSpace = "nowrap";
        wordEl.appendChild(currentWordWrap);
    } else {
        currentWordWrap.appendChild(span);
    }
    return span;
});

function updateDisplay() {
    const currentchars = targetchars[currentindex];
    target.textContent = currentchars === " " ? "space" : currentchars;

    letterSpans.forEach((span, idx) => {
        span.style.textDecoration = idx === currentindex ? "underline" : "none";
        if (idx === currentindex) {
            span.appendChild(caret);
            span.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
        } else if (span.contains(caret)) {
            span.removeChild(caret);
        }
    });
}
updateDisplay();

function updatewpm() {
    if (!startTimeMs) {
        wpmEL.textContent = 0;
        return;
    }

    const elapsedSeconds = (Date.now() - startTimeMs) / 1000;

    if (elapsedSeconds <= 2) {
        wpmEL.textContent = 0;
        return;
    }

    wpmEL.textContent = Math.round((correctChars / 5) / (elapsedSeconds / 60));
}

function startTimerIfNeeded() {
    if (timerstart) return;

    startTimeMs = Date.now();
    timerEl.textContent = starttime;

    timerstart = setInterval(() => {
        starttime = Math.max(0, 30 - Math.floor((Date.now() - startTimeMs) / 1000));
        updatewpm();
        timerEl.textContent = starttime;

        if (starttime <= 0) {
            const finalwpm = Number(wpmEL.textContent) || 0;
            const accuracy = currentindex > 0 ? Math.round((correctChars / currentindex) * 100) : 0;

            mobileInput?.blur();

            if (finalwpm > Number(localStorage.getItem("BestWpm"))) {
                localStorage.setItem("BestWpm", finalwpm);
            }

            localStorage.setItem("TypingResult", JSON.stringify({
                wpm: finalwpm,
                accuracy,
                correctChars,
                TotalType: currentindex,
                duration: 30,
                TestType: "English"
            }));

            clearInterval(timerstart);
            timerstart = null;
            startTimeMs = null;
            window.location.href = "result.html";
        }
    }, 1000);
}

function handleBackspace() {
    if (currentindex <= 0) return;

    currentindex--;
    const prevSpan = letterSpans[currentindex];
    if (prevSpan.style.color === "limegreen") {
        correctChars--;
    }
    prevSpan.style.color = "";
    updateDisplay();
    updatewpm();
}

function handleCharacter(key) {
    if (starttime <= 0 || key.length !== 1) return;

    startTimerIfNeeded();

    const activeSpan = letterSpans[currentindex];
    const isSpaceMatch = key === " " && activeSpan.textContent === "\u00A0";

    if (key === activeSpan.textContent || isSpaceMatch) {
        target.style.color = "limegreen";
        activeSpan.style.color = "limegreen";
        currentindex++;
        correctChars++;
    } else {
        activeSpan.style.color = "red";
        target.style.color = "red";
        currentindex++;
    }

    if (currentindex >= targetchars.length) {
        currentindex = 0;
        letterSpans.forEach((span) => {
            span.style.color = "";
        });
    }

    updatewpm();
    updateDisplay();
}

mobileInput?.addEventListener("input", (e) => {
    if (e.inputType === "deleteContentBackward") {
        handleBackspace();
    } else if (e.data) {
        for (const ch of e.data) {
            handleCharacter(ch);
        }
    }
    mobileInput.value = "";
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
        event.preventDefault();
        location.reload();
        return;
    }

    if (event.target === mobileInput) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (starttime <= 0) return;

    if (event.key === "Backspace") {
        event.preventDefault();
        handleBackspace();
        return;
    }

    if (event.key === " ") {
        event.preventDefault();
    }

    handleCharacter(event.key);
});

document.getElementById("Reset-btn").addEventListener("click", () => {
    location.reload();
});