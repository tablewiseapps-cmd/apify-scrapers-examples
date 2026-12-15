"""Facebook Pages Scraper: exact followers, email, phone, website, address, rating and the latest post of any list of Facebook business Pages, without login.

Actor: https://apify.com/tablewise/facebook-pages-scraper
Pricing: $8 per 1,000 Pages found, plus $0.0005 per run.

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
    "pageUrls": [
        "katzsdeli",
        "https://www.facebook.com/Scandic",
        "starbucks"
    ],
    "maxResults": 3
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/facebook-pages-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    followers = f"{item['followers']:,}" if item.get("followers") is not None else "-"
    print(f"{item['name']} | {followers} followers | {item.get('email') or 'no email'} | "
          f"{item.get('phone') or 'no phone'} | {item.get('website') or 'no website'}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
