require("dotenv").config();

const express = require("express");
const { App } = require("@slack/bolt");
const server = express();
const PORT = 3000;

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
        console.log("Billie is connected to Slack!");
    } catch (error) {
        console.error("Slack startup failed:", error);
    }
})();
