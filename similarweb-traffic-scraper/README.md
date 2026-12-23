# Similarweb Scraper & API

Similarweb monthly visits, rank, traffic sources and AI chatbot traffic for a list of domains, without a Similarweb account.

**Use it for:** Check the website traffic of competitors, leads or link-building targets in bulk, and see how many visits come from ChatGPT and other AI chatbots.

- Actor page: [apify.com/tablewise/similarweb-traffic-scraper](https://apify.com/tablewise/similarweb-traffic-scraper)
- Pricing: $1 per 1,000 domains with data, plus $0.0005 per run; domains without data are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd similarweb-traffic-scraper
node js/main.mjs
```

Both print one line per result and save every row to `output.json`.

## Input used

```json
{
  "domains": [
    "notion.so",
    "airtable.com",
    "monday.com"
  ],
  "maxResults": 3
}
```

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `domain` | the domain |
| `status` | `ok`, or why there is no data (`status_message`) |
| `monthly_visits`, `visits_month` | estimated visits in the latest month, and which month |
| `global_rank`, `country_rank`, `category_rank` | Similarweb ranks (1 is the most visited) |
| `traffic_direct`, `traffic_search_organic`, `traffic_referrals`, ... | share of visits from each source, 0 to 1 |
| `traffic_ai_chatbots`, `ai_chatbot_visits`, `ai_chatbot_referrals` | traffic from ChatGPT, Claude, Gemini and other chatbots |
| `top_countries`, `top_keywords` | up to 5 countries and 5 search keywords |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
