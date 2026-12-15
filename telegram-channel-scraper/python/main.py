"""Telegram Channel Scraper: messages of public Telegram channels: text, date, views, reactions, links and media.

Actor: https://apify.com/tablewise/telegram-channel-scraper
Pricing: $2 per 1,000 messages, plus $0.0005 per run.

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
    "channels": ["durov", "telegram"],
    "maxMessagesPerChannel": 5
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/telegram-channel-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    print(f"{item['date']} | {item['channel']} | {item.get('views') or 0} views | "
          f"{item.get('reactions_total') or 0} reactions | {(item.get('text') or '(no text)')[:80]!r}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
