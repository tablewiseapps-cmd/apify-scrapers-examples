// TikTok Profile Scraper: exact follower count, likes, bio, link in bio and emails of any list of TikTok usernames, plus the latest videos with views, without login.
//
// Actor: https://apify.com/tablewise/tiktok-profile-scraper
// Pricing: $3 per 1,000 profiles found, plus $0.0005 per run.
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
    "duolingo"
  ],
  "maxResults": 3
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/tiktok-profile-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  const views = item.median_video_views != null ? Math.round(item.median_video_views).toLocaleString("en-US") : "-";
  console.log(`@${item.username} | ${item.followers_count.toLocaleString("en-US")} followers | ${(item.likes_count ?? 0).toLocaleString("en-US")} likes | median video views ${views} | ${item.videos_per_week ?? "-"} videos/week`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
