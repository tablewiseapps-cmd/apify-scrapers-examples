// TikTok Shop Scraper: TikTok Shop products (US) by keyword or link: price, discount, units sold, rating and shop.
//
// Actor: https://apify.com/tablewise/tiktok-shop-scraper
// Pricing: $3 per 1,000 products, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "keywords": ["lip gloss"],
  "maxResults": 10
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/tiktok-shop-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`USD ${item.price} | ${item.sold_count ?? 0} sold | +${item.sold_since_last_run ?? "?"} since last run | ${item.rating ?? "no rating"} | ${item.shop_name} | ${item.title}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
