"""Lazada Scraper: Lazada products by keyword in six countries: price, discount, units sold, rating and seller.

Actor: https://apify.com/tablewise/lazada-scraper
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
    "keywords": ["air fryer"],
    "countries": ["SG", "MY"],
    "maxResultsPerSearch": 5
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/lazada-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('country')} {item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    print(f"{item['country']} | {item['currency']} {item['price']} | {item.get('sold') or 0} sold | "
          f"{item.get('rating') or 'no rating'} | {item['seller_name']} | {item['title']}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
