"""YouTube Email Finder: public email of YouTube, Instagram and TikTok creators, with proof.

Actor: https://apify.com/tablewise/creator-contact-finder
Pricing: $10 per 1,000 creators with an email, plus $0.0005 per run.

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
    "profiles": ["https://www.youtube.com/@Pvolvefitness", "https://www.instagram.com/europeanspaceagency/", "https://www.tiktok.com/@crocs", "https://www.tiktok.com/@premierleague"]
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/creator-contact-finder").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    print(f"{item['platform']} | {item['username']} | {item.get('followers') or '?'} followers | "
          f"{item['email']} | {item['email_sources'][0]['source']}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
