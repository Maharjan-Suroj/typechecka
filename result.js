const raw = localStorage.getItem("TypingResult");
const result = raw ? JSON.parse(raw) : null;

if (raw) {

  const totalTyped = Number(result.TotalType) || 0;
  const correctChars = Number(result.correctChars) || 0;
  const incorrectChars = Math.max(0, totalTyped - correctChars);
  
  document.getElementById("wpm").textContent = result.wpm ?? "---";
  document.getElementById("accuracy").textContent = result.accuracy ?? "---";
  document.getElementById("total").textContent = totalTyped;
  document.getElementById("Correct").textContent = correctChars;
  document.getElementById("inCorrect").textContent = incorrectChars;
}
document.getElementById("Best").textContent = localStorage.getItem("BestWpm") || 0;

document.addEventListener("keydown",(event) =>{
    if(event.key === "Tab"){
        event.preventDefault();
        window.location.href = "index.html";
        return;
    }
})

const completesound = new Audio("yay.mp3");
  completesound.play();
  
function headingchange(result){
    const Heading = document.getElementById("myH1");
    
    if(!Heading || !result) return;

    const wpm = Number(result.wpm);
    if (wpm < 40) {
    Heading.textContent = "Bro was typing with elbows";
  } else if (wpm < 50) {
    Heading.textContent = "Damn you slow ash";
  } else if (wpm < 80) {
    Heading.textContent = "Okay you lowk quick with it";
  } else {
    Heading.textContent = "Okay calm down keyboard warrior";
  }
  
  const completesound = new Audio("yay.mp3");
  completesound.play();
}

headingchange(result);