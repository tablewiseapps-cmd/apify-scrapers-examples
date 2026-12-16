// LinkedIn Company Posts Scraper: Recent posts of LinkedIn company pages, with engagement rate.
//
// Actor: https://apify.com/tablewise/linkedin-company-posts-scraper
// Pricing: $2 per 1,000 posts, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "companyUrls": ["stripe", "https://www.linkedin.com/company/openai/"],
  "maxPostsPerCompany": 5
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/linkedin-company-posts-scraper").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`${item.posted_at.slice(0, 10)} | ${item.company_name} | ${item.reactions} reactions, ${item.comments} comments | ${(item.text ?? "").slice(0, 60).replace(/\s+/g, " ")} | ${item.post_url}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
