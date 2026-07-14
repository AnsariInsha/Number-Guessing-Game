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


async function loadLoseGame() {
  try {
    const q = query(
      collection(db, "gameResults"),
      orderBy("date", "desc"),
      limit(1)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) return;

    const data = snapshot.docs[0].data();

    // Show data safely
    document.getElementById("correctNumber").textContent =
      data.secretNumber ?? "-";

    document.getElementById("attemptsUsed").textContent =
      data.attemptsUsed ?? "-";

    document.getElementById("timeTaken").textContent =
      data.timeTaken ?? "-";

  } catch (error) {
    console.error("Error loading lose data:", error);
  }
}
const loseSound = new Audio("universfield-fail-trombone-229173.mp3");

// Play lose sound when page loads
window.addEventListener("load", () => {
  loseSound.currentTime = 0;
  loseSound.play().catch(error => {
    console.log("Autoplay blocked:", error);
  });
});
loadLoseGame();

// Buttons
window.playAgain = function () {
  window.location.href = "difficulty.html";
};

window.goHome = function () {
  window.location.href = "index.html";
};