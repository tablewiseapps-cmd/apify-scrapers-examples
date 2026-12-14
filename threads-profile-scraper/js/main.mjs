// Threads Profile Scraper: followers, bio, links, emails in the bio and the latest 15 posts of any list of Threads usernames, with engagement rate and days between posts, without login.
//
// Actor: https://apify.com/tablewise/threads-profile-scraper
// Pricing: $4 per 1,000 profiles found, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "usernames": [
    "nasa",
    "natgeo",
    "chatgpt"
  ],
  "maxResults": 3
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/threads-profile-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  const rate = item.engagement_rate != null ? `${item.engagement_rate}%` : "-";
  console.log(`@${item.username} | ${item.followers_count.toLocaleString("en-US")} followers | engagement rate ${rate} | ${item.posts_analyzed ?? 0} posts analyzed | a post every ${item.posting_frequency_days ?? "-"} days`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
