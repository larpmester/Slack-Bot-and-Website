import {App} from "@slack/bolt";
import { cert, initializeApp } from "firebase-admin/app";
import { getDatabase } from "firebase-admin/database";
import { VercelReceiver } from "@vercel/slack-bolt";
const receiver = new VercelReceiver();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});
const serviceAccount = JSON.parse(
    process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON!
);

const firebaseApp = initializeApp({
    credential: cert(serviceAccount),
    databaseURL: "https://christmastree-212a6-default-rtdb.europe-west1.firebasedatabase.app"
});

const db = getDatabase(firebaseApp);
function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
app.command("/gift", async ({command, ack, respond}) => {
    await ack();
    const args = command.text;
    console.log("User:", command.user_name);
    console.log("Arguments", args);
    if (!args.trim()) {
        await respond({
            response_type: "ephemeral",
            text:
                "*Gift command help*\n\n" +
                "Usage: `/gift username \"message\" giftNumber`\n\n" +
                "(giftNumber is either 1 or 2.)\n" +
                "Example:\n" +
                "`/gift Player123 \"Happy Birthday!\" 1`"
        });
        return;
    }
    let spaces = args.split(/[“”"]/);
    console.log(spaces);
    if (spaces.length < 3) {
        await respond({
            response_type: "ephemeral",
            text: 'Not enough arguments, or you need to include a " symbol around your message!'
        });
        return;
    }
    let argList = (spaces[0]!) + (spaces[2]!);
    if(argList.length < 3) {
        await respond({
            response_type: "ephemeral",
            text: 'Not enough arguments. Format: /gift <username> <"message"> <giftNumber>. giftNumber can be 1 or 2.'
        });
        return;
    }
    let x = randomInt(1,100);
    let y;
    if (x<=25) {
        y = randomInt(100-x,100);
    } else if (x<=75) {
        y = randomInt(10,85);
    } else {
        y = randomInt(x,100);
    }
    await db.ref("gifts").push({
        name: spaces[0]?.trim(),
        message: spaces[1]?.trim(),
        picture: "gift"+spaces[2]?.trim()+".png",
        x: x,
        y: y
    });
    await respond({
        response_type: "ephemeral",
        text: `Received your gift command!\nThank you! <3`
    });
    return;
});

export default {fetch: receiver.fetch};