// Instagram Profile Scraper: followers, bio, links and the latest reels with views of any list of Instagram usernames, plus engagement rate, without login.
//
// Actor: https://apify.com/tablewise/instagram-profile-scraper
// Pricing: $3.50 per 1,000 profiles found, plus $0.0005 per run.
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
    "zachking"
  ],
  "maxResults": 3
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/instagram-profile-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  const views = item.median_reel_views != null ? Math.round(item.median_reel_views).toLocaleString("en-US") : "-";
  const rate = item.engagement_rate != null ? `${item.engagement_rate}%` : "-";
  console.log(`@${item.username} | ${item.followers_count.toLocaleString("en-US")} followers | median reel views ${views} | engagement rate ${rate} | ${item.reels_per_week ?? "-"} reels/week`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
