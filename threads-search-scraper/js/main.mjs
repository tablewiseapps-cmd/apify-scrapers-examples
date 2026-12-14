// Threads Scraper: Threads posts by keyword or hashtag, without login. Every post contains your keyword or carries your hashtag, and each post appears once.
//
// Actor: https://apify.com/tablewise/threads-search-scraper
// Pricing: $3 per 1,000 posts found, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "keywords": [
    "openai",
    "#coffee"
  ],
  "maxPostsPerKeyword": 3
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/threads-search-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  const text = (item.text ?? "").split(/\s+/).join(" ").slice(0, 80);
  console.log(`[${item.keyword}] @${item.author_username} | ${item.created_at.slice(0, 10)} | ${item.like_count ?? 0} likes | ${text}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
