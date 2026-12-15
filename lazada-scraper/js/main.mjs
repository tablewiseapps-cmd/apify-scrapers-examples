// Lazada Scraper: Lazada products by keyword in six countries: price, discount, units sold, rating and seller.
//
// Actor: https://apify.com/tablewise/lazada-scraper
// Pricing: $3 per 1,000 products, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "keywords": ["air fryer"],
  "countries": ["SG", "MY"],
  "maxResultsPerSearch": 5
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/lazada-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.country} ${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`${item.country} | ${item.currency} ${item.price} | ${item.sold ?? 0} sold | ${item.rating ?? "no rating"} | ${item.seller_name} | ${item.title}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
