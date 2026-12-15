// Threads Replies Scraper: replies of public Threads posts: text, author, likes, date and nested replies.
//
// Actor: https://apify.com/tablewise/threads-replies-scraper
// Pricing: $2 per 1,000 replies, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "postUrls": ["https://www.threads.com/@zuck/post/Dgps-VkkfXs"],
  "maxRepliesPerPost": 10
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/threads-replies-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`${"  ".repeat(Math.max(0, (item.reply_level ?? 1) - 1))}@${item.author_username} | ${item.like_count ?? 0} likes | ${(item.text ?? "(no text)").replaceAll("\n", " ").slice(0, 80)}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
