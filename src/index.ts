import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!
});


(async () => {
app.event('member_joined_channel', async ({ event, say, client }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        const result =    await say(`Hi! Welcome to the channel! <@${event.user}>`);
        if (result.channel && result.ts) {
                await client.reactions.add({
                    channel: result.channel,
                    timestamp: result.ts,
                    name: "sparkles"
                });

            }
    }

});

app.command("/snowfact", async ({  ack, respond }) => {
    await ack();
    const facts = [
        "snow leopards are a symbol of kazakhstan",
        "snow leopards cannot roar, they just purr instead",
        "snow leopards use theur tale as a warm scarf in freezing weather",
    ];
    const randomFact = facts[Math.floor(Math.random() * facts.length)];
    await respond({
        response_type: "in_channel",
        text:  `Snow leopard fact:${randomFact}`
    });
});
await app.start(process.env.PORT || 3000);

app.logger.info('Your Slack Bot is running!');
})();

