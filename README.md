# Billie Listens 

![main](main.png)

Billie Listens is combination of my 2 previously built projects [SlackBot]() & [WishTree](). 
In Billie Listens -> users can share there thought to Billie on #billie-listens on Hackclub slack and Billie listens it ! 
and posts it on [here]() where your thought are posted publicily. 


## How it works

1. A workspace member runs /listenme in Slack.
2. Billie receives the command through Slack Bolt.
3. The message is saved to Firebase Realtime Database.
4. Billie replies in Slack.
5. The website displays the message in real time.


## Use Billie 

In the Slack, run:
`/listenme <Yourname> <Message>`

Example ->  */listenme Yousuf Hello, Billie!*

The first word is treated as the name. Everything after it becomes the message!! 


## Running locally

### Requirements

- Node.js and npm
- Slack app with Socket Mode enabled
- Firebase project with Realtime Database

1. Clone the repository

`git clone https://github.com/YousufProjs-exe/Billie-Listens.git`
`cd Billie-Listens`
`npm install`

2. Configure environment variables

SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_APP_TOKEN=xapp-your-app-token
PORT= (any)

dont forget to Configure the slash command in your Slack app!

3. Configure Firebase

- Place your Firebase Admin service account key in the project root as:
- serviceAccountKey.json
- The server connects to the Billie Listens Firebase Realtime Database.
- The public Firebase web configuration is in public/script.js.

5. Start the application

- npm start


## Deployment

Billie Listens is hosted on Hack Club Nest!! 

[Website](https://billie-listens.ysh-slackbot.hackclub.app)

## Built with

- Node.js
- Slack Bolt
- Express
- Firebase Realtime Database
- Firebase Admin SDK
- HTML, CSS and JavaScript
