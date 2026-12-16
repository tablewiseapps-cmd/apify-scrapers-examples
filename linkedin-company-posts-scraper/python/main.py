"""LinkedIn Company Posts Scraper: Recent posts of LinkedIn company pages, with engagement rate.

Actor: https://apify.com/tablewise/linkedin-company-posts-scraper
Pricing: $2 per 1,000 posts, plus $0.0005 per run.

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
    "companyUrls": ["stripe", "https://www.linkedin.com/company/openai/"],
    "maxPostsPerCompany": 5
}

# max_total_charge_usd caps what this run can cost, whatever the input.
run = client.actor("tablewise/linkedin-company-posts-scraper").call(run_input=run_input, max_total_charge_usd=Decimal("1.00"))
print(f"Run {run.id}: {run.status}")

items = client.dataset(run.default_dataset_id).list_items().items
for item in items:
    if item.get("status") != "ok":
        print(f"{item.get('input')}: {item.get('status')} ({item.get('status_message')})")
        continue
    print(f"{item['posted_at'][:10]} | {item['company_name']} | {item['reactions']} reactions, {item['comments']} comments | "
          f"{' '.join((item.get('text') or '')[:60].split())} | {item['post_url']}")

with open("output.json", "w", encoding="utf-8") as f:
    json.dump(items, f, ensure_ascii=False, indent=2)
print(f"Saved {len(items)} rows to output.json")
