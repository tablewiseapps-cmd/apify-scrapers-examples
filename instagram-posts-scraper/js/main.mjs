// Instagram Post Scraper: recent posts of public Instagram profiles, with the engagement rate of each post.
//
// Actor: https://apify.com/tablewise/instagram-posts-scraper
// Pricing: $2.50 per 1,000 posts, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "usernames": ["glossier", "https://www.instagram.com/p/DgYcVO3h8Sf/"],
  "maxPostsPerProfile": 5
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/instagram-posts-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  const rate = item.engagement_rate == null ? "-" : `${item.engagement_rate.toFixed(2)}%`;
  console.log(`${item.posted_at.slice(0, 10)} | ${item.owner_username} | ${item.post_type} | ${item.likes_count ?? "hidden"} likes, ${item.comments_count} comments | engagement ${rate} | ${item.post_url}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
