"""TikTok Shop Scraper: TikTok Shop products (US) by keyword or link: price, discount, units sold, rating and shop.

Actor: https://apify.com/tablewise/tiktok-shop-scraper
Pricing: $3 per 1,000 products, plus $0.0005 per run.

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
    "keywords": ["lip gloss"],
    "maxResults": 10
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/tiktok-shop-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    print(f"USD {item['price']} | {item.get('sold_count') or 0} sold | "
          f"+{'?' if item.get('sold_since_last_run') is None else item['sold_since_last_run']} since last run | "
          f"{item.get('rating') or 'no rating'} | {item['shop_name']} | {item['title']}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
