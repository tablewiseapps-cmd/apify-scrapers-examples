// Facebook Pages Scraper: exact followers, email, phone, website, address, rating and the latest post of any list of Facebook business Pages, without login.
//
// Actor: https://apify.com/tablewise/facebook-pages-scraper
// Pricing: $8 per 1,000 Pages found, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "pageUrls": [
    "katzsdeli",
    "https://www.facebook.com/Scandic",
    "starbucks"
  ],
  "maxResults": 3
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/facebook-pages-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  const followers = item.followers != null ? item.followers.toLocaleString("en-US") : "-";
  console.log(`${item.name} | ${followers} followers | ${item.email ?? "no email"} | ${item.phone ?? "no phone"} | ${item.website ?? "no website"}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
