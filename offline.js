// const retryBtn = document.getElementById("retryBtn");

// retryBtn.addEventListener("click", () => {

//     if (navigator.onLine) {

//         window.location.href = "index.html";

//     } else {

//         alert("No internet connection. Please try again.");

//     }

// });

// function checkInternet() {
//     if (!navigator.onLine) {
//         window.location.href = "offline.html";
//     }
// }

// // Check every 2 seconds
// setInterval(checkInternet, 2000);

// // Also listen for the offline event
// window.addEventListener("offline", checkInternet);






document.getElementById("retryBtn").addEventListener("click", () => {
    console.log("Retry clicked");
    console.log("navigator.onLine =", navigator.onLine);

    if (navigator.onLine) {
        window.location.href = "index.html";
    } else {
        document.querySelector("p").textContent =
            "Still no internet connection. Please check your Wi-Fi or mobile data and try again.";
    }
});







// document.getElementById("retryBtn").addEventListener("click", () => {
//     if (navigator.onLine) {
//         window.location.href = "index.html";
//     } else {
//         document.querySelector("p").textContent =
//             "Still no internet connection. Please check your Wi-Fi or mobile data and try again.";
//     }
// });

// // Automatically return when internet comes back
// window.addEventListener("online", () => {
//     window.location.href = "index.html";
// });