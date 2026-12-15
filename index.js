let currentindex = 0;

const wordsBank = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
  "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
  "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
  "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know",
  "take", "people", "into", "year", "your", "good", "some", "could",
  "them", "see", "other", "than", "then", "now", "look", "only", "come",
  "its", "over", "think", "also", "back", "after", "use", "two", "how",
  "our", "work", "first", "well", "way", "even", "new", "want", "because",
  "any", "these", "give", "day", "most", "us", "man", "thing", "many",
  "world", "still", "great", "small", "where", "old", "under", "name",
  "part", "between", "must", "state", "never", "become", "during",
  "another", "much", "before", "turn", "again", "show", "while",
  "through", "high", "each", "few", "country", "place", "since",
  "against", "ask", "line", "seem", "end", "word", "eyes", "open",
  "study", "learn", "around", "school", "system", "family", "city",
  "life", "long", "night", "home", "move", "left", "right", "read",
  "need", "home", "water", "door", "hand", "head", "house", "room",
  "table", "chair", "book", "page", "letter", "number", "letter",
  "light", "dark", "sound", "voice", "voice", "heart", "face", "body",
  "foot", "leg", "arm", "eye", "ear", "nose", "mouth", "finger",
  "hair", "skin", "bone", "blood", "tooth", "tongue", "shoulder",
  "knee", "elbow", "chest", "belly", "back", "neck", "waist", "hip",
  "heel", "toe", "thumb", "wrist", "ankle", "shoulder", "elbow",
  "rope", "nail", "string", "button", "lock", "key", "wire", "rope",
  "glass", "metal", "wood", "stone", "rock", "sand", "dirt", "mud",
  "clay", "brick", "tile", "paper", "cloth", "thread", "rubber",
  "plastic", "steel", "iron", "gold", "silver", "copper", "lead",
  "coal", "oil", "gas", "fire", "smoke", "ash", "dust", "steam",
  "rain", "snow", "wind", "cloud", "fog", "mist", "ice", "frost",
  "thunder", "lightning", "storm", "sun", "moon", "star", "sky",
  "sea", "lake", "river", "hill", "mountain", "valley", "field",
  "farm", "forest", "tree", "flower", "grass", "leaf", "root",
  "branch", "bark", "seed", "fruit", "berry", "nut", "grain",
  "wheat", "corn", "rice", "sugar", "salt", "spice", "pepper",
  "butter", "cheese", "bread", "meat", "fish", "egg", "milk",
  "honey", "jam", "cake", "pie", "soup", "stew", "roast", "bake",
  "cook", "stir", "mix", "pour", "spill", "drip", "drop", "splash",
  "spray", "pour", "fill", "empty", "clean", "dirty", "dry", "wet",
  "hot", "cold", "warm", "cool", "fresh", "stale", "sweet", "sour",
  "bitter", "salty", "spicy", "tender", "hard", "soft", "rough",
  "smooth", "flat", "round", "square", "thin", "thick", "wide",
  "narrow", "deep", "shallow", "tall", "short", "long", "broad",
  "fast", "slow", "quick", "rapid", "swift", "hurry", "rush",
  "walk", "run", "jump", "hop", "skip", "slide", "crawl", "climb",
  "fall", "fly", "swim", "dive", "float", "sink", "push", "pull",
  "lift", "drop", "throw", "catch", "hit", "kick", "punch", "slap",
  "tap", "knock", "bang", "crash", "smash", "break", "crack", "tear",
  "cut", "slice", "chop", "peel", "stir", "shake", "spin", "roll",
  "turn", "bend", "twist", "fold", "wrap", "tie", "hook", "loop",
  "knot", "clip", "pin", "zip", "buckle", "stitch", "seam", "edge",
  "corner", "side", "front", "top", "bottom", "middle", "center",
  "start", "end", "begin", "finish", "stop", "go", "come", "leave",
  "stay", "wait", "rest", "sleep", "wake", "rise", "sit", "stand",
  "lie", "lean", "bend", "stretch", "reach", "grasp", "hold",
  "grip", "pinch", "squeeze", "press", "rub", "wipe", "clean",
  "wash", "dry", "iron", "mend", "fix", "build", "make", "create",
  "draw", "paint", "write", "read", "speak", "talk", "tell", "ask",
  "answer", "reply", "call", "shout", "whisper", "sing", "hum",
  "laugh", "smile", "cry", "weep", "frown", "nod", "shake", "wave",
  "point", "signal", "gesture", "touch", "feel", "smell", "taste",
  "hear", "listen", "watch", "observe", "notice", "see", "look",
  "glance", "stare", "peep", "peek", "examine", "inspect", "check"
];

const target = document.getElementById("target");
const wordEl = document.getElementById("word");
const wpmEL = document.getElementById("wpm");

const caret = document.createElement("span");
caret.className = "caret";

let timerstart;
let starttime = 30;
let startTimeMs = null;

let correctChars = 0;


let currentWordWrap = document.createElement("span");
currentWordWrap.style.whiteSpace = "nowrap"
wordEl.appendChild(currentWordWrap);

const activewords = [];

for(let i=1; i<=150; i++){
    const randomWords = wordsBank[Math.floor(Math.random() * wordsBank.length)];
    activewords.push(randomWords);
}
console.log(activewords);

const targetchars = activewords.join(" ").split("");


const letterSpans = targetchars.map((CharacterData) =>{
 const span = document.createElement("span");
 span.textContent = CharacterData === " " ? "\u00A0" : CharacterData;
 span.style.marginRight = "6px";
 if(CharacterData === " "){
    wordEl.appendChild(span);
    currentWordWrap = document.createElement("span");
    currentWordWrap.style.whiteSpace = "nowrap";
    wordEl.appendChild(currentWordWrap);
 }
 else{
    currentWordWrap.appendChild(span);
 }
 return span;
});

function updateDisplay(){
    const currentchars = targetchars[currentindex];
    target.textContent = currentchars === " " ? "space" : currentchars;

    letterSpans.forEach((span, idx) =>{
        span.style.textDecoration = idx === currentindex ? "underline" : "none";
        if(idx === currentindex){
            span.appendChild(caret);
            span.scrollIntoView({behavior:"instant", block: "center" , inline: "center"});
        }
        else if(span.contains(caret)){
            span.removeChild(caret);
        }
    });
}
updateDisplay();

function updatewpm(){
    if(!startTimeMs){
        wpmEL.textContent = 0;
        return;
    }

    const elaspedSeconds = (Date.now() - startTimeMs) / 1000;

    if(elaspedSeconds <= 2){
        wpmEL.textContent = 0;
        return;
    }
        wpmEL.textContent = Math.round((correctChars / 5)/(elaspedSeconds / 60));
}

document.addEventListener("keydown", (event) => {

    if(event.key === "Tab"){
        event.preventDefault();
        location.reload();
        return;
    }
      if(event.key === "Backspace"){
        event.preventDefault();
        if(currentindex > 0){
            currentindex--;
            const prevSpan = letterSpans[currentindex];
            if(prevSpan.style.color === "limegreen"){
                correctChars--;
            }
            prevSpan.style.color = "";
            updateDisplay();
            updatewpm();
        }
        return;
    }
    if (event.key === " ") {
        event.preventDefault();
    }
    if(starttime <= 0) return;
    if(event.key.length > 1) return;

    if(!timerstart){
        startTimeMs = Date.now();
    document.getElementById("timer").textContent = starttime;

    timerstart = setInterval(() => {
        starttime--;
        updatewpm();
        document.getElementById("timer").textContent = starttime;
        if(starttime <= 0){
            clearInterval(timerstart);
            timerstart = null;
            startTimeMs = null;
            document.getElementById("timer").textContent = "Time sakyo!"; 
        }

    }, 1000);
}

 const activeSpan = letterSpans[currentindex];

    console.log(event.key);
    const isSpaceMatch = event.key === " " && activeSpan.textContent === "\u00A0";
    if(event.key === activeSpan.textContent || isSpaceMatch){
        target.style.color = "limegreen";
        activeSpan.style.color = "limegreen";
        currentindex++;
        correctChars++;
        updatewpm();
        updateDisplay();
        
        if (currentindex >= targetchars.length) {
            currentindex = 0;

            letterSpans.forEach((span) => {
                span.style.color = ""; 
            });
        }
        updateDisplay();
    }
    else{
        activeSpan.style.color = "red";
        target.style.color = "red";
        currentindex++;
        updateDisplay();
        updatewpm();
    }
});
document.getElementById("Reset-btn").addEventListener("click", () => {
  location.reload();
});