"""1688 Image Search Scraper: 1688.com suppliers that match an Amazon product or a photo.

Actor: https://apify.com/tablewise/1688-image-search-scraper
Pricing: $1.50 per 1,000 offers, plus $0.0005 per run.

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
    "imageUrls": ["https://www.amazon.com/dp/B0CSYC751H"],
    "maxResults": 10
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/1688-image-search-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    print(f"USD {item['price_usd']} | MOQ {item.get('moq') or '-'} | x{item.get('price_ratio') or '-'} | "
          f"{item.get('business_type') or '-'}, {item.get('city') or '-'} | {item['offer_url']}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
