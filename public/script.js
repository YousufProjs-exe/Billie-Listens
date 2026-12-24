
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDvJIxll73px51L1uhrfcKuWHZFmDgQT_A",
    authDomain: "billie-listens.firebaseapp.com",
    databaseURL: "https://billie-listens-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "billie-listens",
    storageBucket: "billie-listens.firebasestorage.app",
    messagingSenderId: "681259797944",
    appId: "1:681259797944:web:aa5621a3258e8d23ea534d"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const messages = document.getElementById("messages");

onValue(ref(db, "message"), (snapshot) => {
    messages.innerHTML = "";

    if (!snapshot.exists()) {
        messages.innerHTML = `
            <div class="empty">
                <h3>Its quiet here</h3>
                <p>No messages yet. Maybe say something to Billie on
                <a href="https://hackclub.enterprise.slack.com/archives/C0CUZJQTE5D">#Billie-Listens</a></p>
            </div>
        `;
        return;
    }

    const data = Object.values(snapshot.val()).reverse();

    data.forEach((item) => {
        const card = document.createElement("article");
        card.className = "message";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const time = document.createElement("time");
        time.dateTime = new Date(item.timestamp).toISOString();
        time.textContent = new Date(item.timestamp).toLocaleString(undefined, {
            dateStyle: "medium",
            timeStyle: "short"
        });

        const message = document.createElement("p")
        message.textContent = item.message;

        card.append(name, time, message);
        messages.appendChild(card);

    });
});
