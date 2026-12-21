const accuracyEl = document.getElementById("accuracy");

function updateaccuracy(){
    const accuracy = (correctChars/currentindex) * 100;
    accuracyEl.textContent = accuracy;
}
updateaccuracy();