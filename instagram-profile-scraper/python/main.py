"""Instagram Profile Scraper: followers, bio, links and the latest reels with views of any list of Instagram usernames, plus engagement rate, without login.

Actor: https://apify.com/tablewise/instagram-profile-scraper
Pricing: $3.50 per 1,000 profiles found, plus $0.0005 per run.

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
    "usernames": [
        "nasa",
        "natgeo",
        "zachking"
    ],
    "maxResults": 3
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/instagram-profile-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    views = item.get("median_reel_views")
    views = f"{views:,.0f}" if views is not None else "-"
    rate = item.get("engagement_rate")
    rate = f"{rate}%" if rate is not None else "-"
    print(f"@{item['username']} | {item['followers_count']:,} followers | median reel views {views} | "
          f"engagement rate {rate} | {item.get('reels_per_week') or '-'} reels/week")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
