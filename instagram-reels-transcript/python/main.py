"""Instagram Reels Transcript: the transcript of public Instagram Reels, with timestamps, SRT and English translation.

Actor: https://apify.com/tablewise/instagram-reels-transcript
Pricing: $9 per 1,000 transcripts, plus $0.0005 per run.

    pip install -r ../../requirements.txt
    export APIFY_TOKEN=<your token>    # PowerShell: $env:APIFY_TOKEN = "<your token>"
    python main.py
"""
import json
import os
from decimal import Decimal

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run_input = {
    "urls": ["https://www.instagram.com/reel/DgtGBJeuvBe/", "https://www.instagram.com/reel/DgyFkEbqDst/"]
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/instagram-reels-transcript").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    print(f"@{item['author_username']} | {item.get('language')} | "
          f"{item.get('word_count') or 0} words | {(item.get('hook') or '')[:80]}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
