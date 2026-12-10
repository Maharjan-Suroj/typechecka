let currentindex = 0;
const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's',
     't', 'u', 'v', 'w', 'x', 'y', 'z']
const target = document.getElementById("target");
const wordEl = document.getElementById("word");
const wpmEL = document.getElementById("wpm");

let timerstart;
let starttime = 30;

let correctChars = 0;

wordEl.innerHTML = "";
const letterSpans = letters.map((CharacterData) =>{
 const span = document.createElement("span");
 span.textContent = CharacterData;
 span.style.marginRight = "9px";
 wordEl.appendChild(span);
 return span;
});

function updateDisplay(){
    target.textContent = letters[currentindex];
    letterSpans.forEach((span, idx) =>{
        span.style.textDecoration = idx === currentindex ? "underline" : "none";
    });
}
updateDisplay();

function updatewpm(){
    let elaspedSeconds = 30 - starttime;
    if(elaspedSeconds <= 0){
        wpmEL.textContent = 0;
    }
    else{
        wpmEL.textContent = Math.round((correctChars / 5)/(elaspedSeconds / 60))
    }
}

document.addEventListener("keydown", (event) => {
    if(starttime <= 0) return;
    if(event.key.length > 1) return;

    if(!timerstart){
    document.getElementById("timer").textContent = starttime;

    timerstart = setInterval(() => {
        starttime--;
        updatewpm();
        document.getElementById("timer").textContent = starttime;
        if(starttime <= 0){
            clearInterval(timerstart);
            timerstart = null;
            document.getElementById("timer").textContent = "Time sakyo!"; 
        }

    }, 1000);
}

 const activeSpan = letterSpans[currentindex];

    console.log(event.key);
    if(event.key === activeSpan.textContent){
        console.log("match!")
        target.style.color = "limegreen";
        activeSpan.style.color = "limegreen";
        currentindex++;
        correctChars++;
        updatewpm();
        updateDisplay();

        if (currentindex >= letters.length) {
            currentindex = 0;

            letterSpans.forEach((span) => {
                span.style.color = "";
            });
        }a
        updateDisplay();
    }
    else{
            console.log("nope");
            activeSpan.style.color = "red";
            target.style.color = "red";
        }
});
