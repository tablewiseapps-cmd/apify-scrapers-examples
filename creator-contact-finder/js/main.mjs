// YouTube Email Finder: public email of YouTube, Instagram and TikTok creators, with proof.
//
// Actor: https://apify.com/tablewise/creator-contact-finder
// Pricing: $10 per 1,000 creators with an email, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "profiles": ["https://www.youtube.com/@Pvolvefitness", "https://www.instagram.com/europeanspaceagency/", "https://www.tiktok.com/@crocs", "https://www.tiktok.com/@premierleague"]
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/creator-contact-finder").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`${item.platform} | ${item.username} | ${item.followers ?? "?"} followers | ${item.email} | ${item.email_sources[0].source}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
