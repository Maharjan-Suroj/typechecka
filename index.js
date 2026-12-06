let currentIndex = 0;
const target = document.getElementById("target");


document.addEventListener("keydown", (event) => {
    console.log(event.key);

    if(event.key === target.innerHTML){
        console.log("match!")
        target.style.color = "limegreen"
    }
    else{
            console.log("nope")
            target.style.color = "red"
        }
})
