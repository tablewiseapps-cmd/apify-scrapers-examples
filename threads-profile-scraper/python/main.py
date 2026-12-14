"""Threads Profile Scraper: followers, bio, links, emails in the bio and the latest 15 posts of any list of Threads usernames, with engagement rate and days between posts, without login.

Actor: https://apify.com/tablewise/threads-profile-scraper
Pricing: $4 per 1,000 profiles found, plus $0.0005 per run.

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
        "chatgpt"
    ],
    "maxResults": 3
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/threads-profile-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    rate = item.get("engagement_rate")
    rate = f"{rate}%" if rate is not None else "-"
    print(f"@{item['username']} | {item['followers_count']:,} followers | engagement rate {rate} | "
          f"{item.get('posts_analyzed') or 0} posts analyzed | a post every {item.get('posting_frequency_days') or '-'} days")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
