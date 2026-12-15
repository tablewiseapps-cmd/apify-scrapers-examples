// Telegram Channel Scraper: messages of public Telegram channels: text, date, views, reactions, links and media.
//
// Actor: https://apify.com/tablewise/telegram-channel-scraper
// Pricing: $2 per 1,000 messages, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "channels": ["durov", "telegram"],
  "maxMessagesPerChannel": 5
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/telegram-channel-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`${item.date} | ${item.channel} | ${item.views ?? 0} views | ${item.reactions_total ?? 0} reactions | ${(item.text ?? "(no text)").replaceAll("\n", " ").slice(0, 80)}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
