import { db } from "./firebase.js";
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
// ==============================
// MEDIUM LEVEL NUMBER GUESSING GAME
// ==============================
if (!navigator.onLine) {
    window.location.href = "offline.html";
}

window.addEventListener("offline", () => {
    window.location.href = "offline.html";
});
// Generate random number between 1 and 100
const secretNumber = Math.floor(Math.random() * 100) + 1;

// Game variables
let attemptsLeft = 7;
let gameOver = false;
let seconds = 0;

// ==============================
// SELECT HTML ELEMENTS
// ==============================
const errorMessage = document.getElementById("errorMessage");
const guessInput = document.getElementById("guessInput");
const attempts = document.getElementById("attempts");
const timeTaken = document.getElementById("timeTaken");

const hintCard = document.getElementById("hint-card");
const hintEmoji = document.getElementById("hint-emoji");
const hintTitle = document.getElementById("hint-title");
const hintMessage = document.getElementById("hint-message");
const hintText = document.getElementById("hint-text");

// ==============================
// HIDE HINT CARD INITIALLY
// ==============================



// ==============================
// START STOPWATCH
// ==============================

const timer = setInterval(function () {

    if (!gameOver) {

        seconds++;

        let minutes = Math.floor(seconds / 60);
        let secs = seconds % 60;

        timeTaken.innerHTML =
            "⏱️ " +
            String(minutes).padStart(2, "0") +
            ":" +
            String(secs).padStart(2, "0");
    }

}, 1000);

// ==============================
// SHOW HINT
// ==============================
function showError(message){

    errorMessage.textContent = "⚠ " + message;

    errorMessage.classList.add("show");

    setTimeout(function(){

        errorMessage.classList.remove("show");

        errorMessage.textContent = "";

    },2500);

}

function showHint(icon, title, message, hint){

    hintCard.classList.remove("hide");
    hintCard.classList.add("show");

    hintEmoji.textContent = icon;
    hintTitle.textContent = title;
    hintMessage.textContent = message;
    hintText.textContent = hint;

}
// ==============================
// CHECK GUESS
// ==============================

 async function checkGuess() {
    guessInput.blur();
    if (gameOver) return;

    let guess = Number(guessInput.value);

    // Empty input
     if (guessInput.value.trim() === "") {

    showError("Please enter a number.");

    guessInput.value = "";
    guessInput.focus();

    return;
}

    // Invalid range
    if (guess < 1 || guess > 100) {

        showError("Enter a number between 1 and 100.");

        guessInput.value="";

        return;
    }

    // Correct Answer
    if (guess === secretNumber) {

    gameOver = true;

    clearInterval(timer);
    try {
    await addDoc(collection(db, "gameResults"), {
    difficulty: "Easy",
    result: "Win",
    secretNumber: secretNumber,
    attemptsUsed: 7 - attemptsLeft,
    timeTaken: timeTaken.textContent,
    date: Date.now()
});
    console.log("Game data saved!");
} catch (error) {
    console.error("Error saving data:", error);
}


    // Save game information
    

    // Wait 1 second, then go to the winner page
    showHint(
    "🎉",
    "Congratulations!",
    "You guessed the correct number!",
    "Loading winner screen..."
);

guessInput.disabled = true;

setTimeout(() => {
    window.location.href = "winner.html";
}, 2000);

    return;
}

    // Reduce attempts
    attemptsLeft--;

    attempts.innerHTML = "❤️ " + attemptsLeft;

    // Too Low
    if (guess < secretNumber) {

        showHint(
            "📈",
            "Too Low!",
            "Try a higher number.",
            "Hint: The number is greater than " + guess
        );

    }

    // Too High
    else {

        showHint(
            "📉",
            "Too High!",
            "Try a lower number.",
            "Hint: The number is less than " + guess
        );

    }

    // No Attempts Left
    if (attemptsLeft === 0) {

        gameOver = true;

        clearInterval(timer);
        await addDoc(collection(db, "gameResults"), {
        secretNumber: secretNumber,
        attemptsUsed: 7,
        timeTaken: timeTaken.textContent,
        result: "Lose",
        date: Date.now()
});

        showHint(
            "💀",
            "Game Over!",
            "You have no attempts left.",
            "The correct number was " + secretNumber
        );

        guessInput.disabled = true;

        setTimeout(() => {
            window.location.href = "lose.html";
        }, 2000);

            return;

    }

    // Clear input
    guessInput.value = "";

    // Focus input again
    guessInput.focus();

}

// Press Enter to Guess

guessInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        event.preventDefault();

        guessInput.blur();
    }

});



// document.querySelectorAll("a").forEach(link => {
//     link.addEventListener("click", playClick);
// });
window.checkGuess = checkGuess;