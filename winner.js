console.log("winner.js loaded")
import { db } from "./firebase.js";
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

if (!navigator.onLine) {
    window.location.href = "offline.html";
}

window.addEventListener("offline", () => {
    window.location.href = "offline.html";
});
async function loadLatestGame() {
  try {
    const q = query(
      collection(db, "gameResults"),
      orderBy("date", "desc"),
      limit(1)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      console.log("No data found");
      return;
    }

    const data = snapshot.docs[0].data();

    console.log("Firebase data:", data);

    document.getElementById("correctNumber").textContent =
      data.secretNumber || "0";

    document.getElementById("attemptsUsed").textContent =
      data.attemptsUsed || "0";

    document.getElementById("timeTaken").textContent =
      data.timeTaken || "00:00";

  } catch (error) {
    console.error(error);
  }
}

loadLatestGame();

// buttons (ONLY ONE VERSION)
window.playAgain = () => {
    clickSound.currentTime = 0;

    clickSound.play().then(() => {
        setTimeout(() => {
            window.location.href = "difficulty.html";
        }, 300);
    });
};

window.goHome = () => {
    clickSound.currentTime = 0;

    clickSound.play().then(() => {
        setTimeout(() => {
            window.location.href = "index.html";
        }, 300);
    });
};

const container = document.querySelector(".confetti-container");

const colors = [
    "#ff4d4d",
    "#ffcc00",
    "#00cc66",
    "#3399ff",
    "#cc33ff",
    "#ff66b2"
];
const duration = 4000;
const animationEnd = Date.now() + duration;

const interval = setInterval(() => {

    if (Date.now() > animationEnd) {
        clearInterval(interval);
        return;
    }

    confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
    });

    confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
    });

}, 150);

for(let i = 0; i < 120; i++){

    const confetti = document.createElement("div");

    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";

    confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDelay =
        Math.random() * 2 + "s";

    confetti.style.animationDuration =
        (3 + Math.random() * 2) + "s";

    container.appendChild(confetti);
}

setTimeout(() => {
    container.innerHTML = "";
}, 5000);

confetti({
    particleCount: 180,
    spread: 120,
    origin: { y: 0.2 }
});


const winSound = new Audio("u_o8xh7gwsrj-correct_answer_toy_bi-bling-476370.mp3");
window.addEventListener("load", () => {
  winSound.currentTime = 0;

  winSound.play().catch(error => {
    console.log("Autoplay blocked:", error);
  });
});




window.playAgain = function () {
  window.location.href = "difficulty.html";
};

window.goHome = function () {
  window.location.href = "index.html";
};








// localStorage.setItem("correctNumber", secretNumber);
// localStorage.setItem("attemptsUsed", 9 - attemptsLeft);
// localStorage.setItem("timeTaken", timeTaken.textContent);

// window.location.href = "winner.html";

// // ===============================
// // LOAD GAME DATA
// // ===============================

// const correctNumber = localStorage.getItem("correctNumber");
// const attemptsUsed = localStorage.getItem("attemptsUsed");
// const timeTaken = localStorage.getItem("timeTaken");

// // Display saved data
// document.getElementById("correctNumber").textContent =
//     correctNumber || "-";

// document.getElementById("attemptsUsed").textContent =
//     attemptsUsed || "-";

// document.getElementById("timeTaken").textContent =
//     timeTaken || "00:00";


// // ===============================
// // PLAY AGAIN
// // ===============================

// function playAgain() {

//     // Clear previous game data
//     localStorage.removeItem("correctNumber");
//     localStorage.removeItem("attemptsUsed");
//     localStorage.removeItem("timeTaken");

//     // Go to difficulty page
//     window.location.href = "difficulty.html";
// }


// // ===============================
// // HOME
// // ===============================

// function goHome() {

//     // Clear previous game data
//     localStorage.removeItem("correctNumber");
//     localStorage.removeItem("attemptsUsed");
//     localStorage.removeItem("timeTaken");

//     // Go to home page
//     window.location.href = "index.html";
// }


// // ===============================
// // Reload page if restored from cache
// // ===============================

// window.onpageshow = function (event) {

//     if (event.persisted) {
//         window.location.reload();
//     }

// };
