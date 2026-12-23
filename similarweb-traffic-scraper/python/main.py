"""Similarweb Scraper & API: Similarweb monthly visits, rank, traffic sources and AI chatbot traffic for a list of domains, without a Similarweb account.

Actor: https://apify.com/tablewise/similarweb-traffic-scraper
Pricing: $1 per 1,000 domains with data, plus $0.0005 per run.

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
    "domains": [
        "notion.so",
        "airtable.com",
        "monday.com"
    ],
    "maxResults": 3
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/similarweb-traffic-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    rank = item.get("global_rank") or "-"
    ai = item.get("traffic_ai_chatbots") or 0
    print(f"{item['domain']} | global rank {rank} | {item['monthly_visits']:,} visits/month | {ai:.1%} from AI chatbots")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
