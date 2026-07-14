
// const clickSound = new Audio("u_o8xh7gwsrj-correct_answer_toy_bi-bling-476370.mp3");

// function playClick() {
//     clickSound.currentTime = 0;
//     clickSound.play();
// }

// const startBtn = document.getElementById("start");

// if (startBtn) {
//     startBtn.addEventListener("click", function (event) {
//         event.preventDefault();

//         playClick();

//         setTimeout(() => {
//             window.location.href = "difficulty.html";
//         }, 200);
//     });
// }













// // // ===== Button Click =====
// // const clickSound = new Audio("sounds/click.mp3");

// // // ===== Correct Guess =====
// // const correctSound = new Audio("sounds/correct.mp3");

// // // ===== Wrong Guess =====
// // const wrongSound = new Audio("sounds/wrong.mp3");

// // // ===== Win =====
// // const winSound = new Audio("sounds/win.mp3");

// // // ===== Lose =====
// // const loseSound = new Audio("sounds/lose.mp3");

// // // ===== Background Music =====
// // const bgMusic = new Audio("sounds/bg.mp3");
// // bgMusic.loop = true;
// // bgMusic.volume = 0.3;

// // // ---------- Functions ----------

// // function playClick() {
// //     clickSound.currentTime = 0;
// //     clickSound.play();
// // }

// // function playCorrect() {
// //     correctSound.currentTime = 0;
// //     correctSound.play();
// // }

// // function playWrong() {
// //     wrongSound.currentTime = 0;
// //     wrongSound.play();
// // }

// // function playWin() {
// //     winSound.currentTime = 0;
// //     winSound.play();
// // }

// // function playLose() {
// //     loseSound.currentTime = 0;
// //     loseSound.play();
// // }

// // function startMusic() {
// //     bgMusic.play();
// // }

// // function stopMusic() {
// //     bgMusic.pause();
// //     bgMusic.currentTime = 0;
// // }

// // document.querySelectorAll("button").forEach(button => {
// //     button.addEventListener("click", playClick);
// // });

const clickSound = new Audio("universfield-bubble-pop-03-320977.mp3");

// START GAME BUTTON
const startBtn = document.getElementById("start");

if (startBtn) {
    startBtn.addEventListener("click", function (event) {
        event.preventDefault();

        clickSound.currentTime = 0;
        clickSound.play();

        setTimeout(() => {
            window.location.href = "difficulty.html";
        }, 200);
    });
}


// DIFFICULTY LEVEL BUTTONS
const levels = document.querySelectorAll(".level");

levels.forEach(level => {
    level.addEventListener("click", function () {

        clickSound.currentTime = 0;
        clickSound.play();

        const page = this.dataset.page;

        setTimeout(() => {
            window.location.href = page;
        }, 300);

    });
});

const guessBtn = document.querySelector(".guess-btn");

if (guessBtn) {
    guessBtn.addEventListener("click", function () {
        clickSound.currentTime = 0;
        clickSound.play();
    });
}

const winnerButtons = document.querySelectorAll(".play-btn, .home-btn");

winnerButtons.forEach(button => {
    button.addEventListener("click", function (event) {

        event.preventDefault();

        clickSound.currentTime = 0;
        clickSound.play();

        setTimeout(() => {
            if (button.classList.contains("play-btn")) {
                playAgain();
            }

            if (button.classList.contains("home-btn")) {
                goHome();
            }
        }, 200);

    });
});
// const loseSound = new Audio("universfield-fail-trombone-229173.mp3");

// // Play lose sound when page loads
// window.addEventListener("load", () => {
//   loseSound.currentTime = 0;
//   loseSound.play().catch(error => {
//     console.log("Autoplay blocked:", error);
//   });
// });