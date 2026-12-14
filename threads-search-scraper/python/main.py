"""Threads Scraper: Threads posts by keyword or hashtag, without login. Every post contains your keyword or carries your hashtag, and each post appears once.

Actor: https://apify.com/tablewise/threads-search-scraper
Pricing: $3 per 1,000 posts found, plus $0.0005 per run.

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
    "keywords": [
        "openai",
        "#coffee"
    ],
    "maxPostsPerKeyword": 3
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/threads-search-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    text = " ".join((item.get("text") or "").split())[:80]
    print(f"[{item['keyword']}] @{item['author_username']} | {item['created_at'][:10]} | "
          f"{item.get('like_count') or 0} likes | {text}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
