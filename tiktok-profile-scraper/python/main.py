"""TikTok Profile Scraper: exact follower count, likes, bio, link in bio and emails of any list of TikTok usernames, plus the latest videos with views, without login.

Actor: https://apify.com/tablewise/tiktok-profile-scraper
Pricing: $3 per 1,000 profiles found, plus $0.0005 per run.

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
        "duolingo"
    ],
    "maxResults": 3
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/tiktok-profile-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    views = item.get("median_video_views")
    views = f"{views:,.0f}" if views is not None else "-"
    print(f"@{item['username']} | {item['followers_count']:,} followers | {item.get('likes_count') or 0:,} likes | "
          f"median video views {views} | {item.get('videos_per_week') or '-'} videos/week")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
