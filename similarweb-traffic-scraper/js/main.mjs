// Similarweb Scraper & API: Similarweb monthly visits, rank, traffic sources and AI chatbot traffic for a list of domains, without a Similarweb account.
//
// Actor: https://apify.com/tablewise/similarweb-traffic-scraper
// Pricing: $1 per 1,000 domains with data, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "domains": [
    "notion.so",
    "airtable.com",
    "monday.com"
  ],
  "maxResults": 3
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/similarweb-traffic-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  const rank = item.global_rank ?? "-";
  const ai = ((item.traffic_ai_chatbots ?? 0) * 100).toFixed(1);
  console.log(`${item.domain} | global rank ${rank} | ${item.monthly_visits.toLocaleString("en-US")} visits/month | ${ai}% from AI chatbots`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
