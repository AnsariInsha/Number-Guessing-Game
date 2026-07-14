import { db } from "./firebase.js";

import {
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
const input = document.getElementById("playerName");
const saveBtn = document.getElementById("saveBtn");
const message = document.getElementById("message");

saveBtn.addEventListener("click", async () => {

    const name = input.value.trim();

    if (name === "") {
        message.textContent = "Please enter a name.";
        return;
    }

    try {
        await setDoc(doc(db, "player", "profile"), {
            name: name
        });

        message.textContent = "✅ Name saved successfully!";
    }
    catch (error) {
        console.error(error);
        message.textContent = "❌ Failed to save.";
    }

});
async function loadPlayer() {

    const docRef = doc(db, "player", "profile");
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        input.value = docSnap.data().name;
    }

}

loadPlayer();