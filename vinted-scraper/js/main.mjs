// Vinted Scraper: Vinted listings from 27 countries, newest first, with prices in euros.
//
// Actor: https://apify.com/tablewise/vinted-scraper
// Pricing: $1.50 per 1,000 listings, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "searchQueries": ["levis 501"],
  "countries": ["fr", "uk", "us"],
  "maxPrice": 30,
  "maxResults": 5
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/vinted-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`${item.country} | ${item.price} ${item.currency} (EUR ${item.price_eur}) | ${item.size ?? "-"} | ${item.title.slice(0, 60)} | ${item.url}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
