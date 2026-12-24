require("dotenv").config();

const express = require("express");
const { App } = require("@slack/bolt");
const server = express();
const PORT = process.env.PORT || 3001;
const { initializeApp, cert } = require("firebase-admin/app");
const { getDatabase } = require("firebase-admin/database");
const serviceAccount = require("../serviceAccountKey.json");
const { Timestamp } = require("firebase-admin/firestore");

initializeApp({
    credential: cert(serviceAccount),
    databaseURL: "https://billie-listens-default-rtdb.asia-southeast1.firebasedatabase.app"
});

const db = getDatabase();

const slack = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true
});

slack.command("/listenme", async ({ command, ack, respond }) => {
    await ack();

    const parts = command.text.trim().split(/\s+/);
    const name = parts.shift();
    const message = parts.join(" ");

    if(!name || !message) {
        await respond({
            response_type: "ephemeral",
            text: "Usage -> `/listenme YourName Your Message` "
        });
    
        return;
    }

    await db.ref("message").push({
        name,
        message,
        timestamp: Date.now()
    });

    await respond({
        response_type: "in_channel",
        text: `*${name}* says: \n${message}`
    });
});

server.use(express.static("public"));
server.listen(PORT, () => {
    console.log(`Billie is listening at PORT ${PORT}`);
});

(async () => {
    try {
        await slack.start();
        console.log("Billie is listening !");
    } catch (error) {
        console.error("Slack startup failed:", error);
    }
})();
