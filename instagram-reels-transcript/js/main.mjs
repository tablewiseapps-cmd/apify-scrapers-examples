// Instagram Reels Transcript: the transcript of public Instagram Reels, with timestamps, SRT and English translation.
//
// Actor: https://apify.com/tablewise/instagram-reels-transcript
// Pricing: $9 per 1,000 transcripts, plus $0.0005 per run.
//
//   npm install                          (once, in the examples folder)
//   export APIFY_TOKEN=<your token>      (PowerShell: $env:APIFY_TOKEN = "<your token>")
//   node main.mjs
import { writeFileSync } from "node:fs";
import { ApifyClient } from "apify-client";

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });

const input = {
  "urls": ["https://www.instagram.com/reel/DgtGBJeuvBe/", "https://www.instagram.com/reel/DgyFkEbqDst/"]
};

// maxTotalChargeUsd caps what this run can cost, whatever the input.
// log: null keeps the Actor's own log out of your terminal.
const run = await client.actor("tablewise/instagram-reels-transcript").call(input, { maxTotalChargeUsd: 1, log: null });
console.log(`Run ${run.id}: ${run.status}`);

const { items } = await client.dataset(run.defaultDatasetId).listItems();
for (const item of items) {
  if (item.status !== "ok") {
    console.log(`${item.input}: ${item.status} (${item.status_message})`);
    continue;
  }
  console.log(`@${item.author_username} | ${item.language} | ${item.word_count ?? 0} words | ${(item.hook ?? "").slice(0, 80)}`);
}

writeFileSync("output.json", JSON.stringify(items, null, 2));
console.log(`Saved ${items.length} rows to output.json`);
