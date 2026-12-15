# Craigslist Scraper

Craigslist listings of a city, a state or the whole United States in one search: title, price, description, attributes, photos, address and dates, newest first. No login.

**Use it for:** Look for one item in every US city at once, get alerts with only the new listings of a search, or compare asking prices and rents.

- Actor page: [apify.com/tablewise/craigslist-scraper](https://apify.com/tablewise/craigslist-scraper)
- Pricing: $2 per 1,000 listings, plus $0.0005 per run; reposts, listings from other cities, removed listings and searches with no results are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd craigslist-scraper
node js/main.mjs
```

Both print one line per listing and save every row to `output.json`.

## Input used

```json
{
  "cities": [
    "United States"
  ],
  "searchQueries": [
    "herman miller aeron"
  ],
  "maxResults": 10
}
```

`cities` takes cities, states or countries. You can also paste Craigslist search links
with their filters in `startUrls`. Add `"onlyNew": true` and run it on a schedule to get
only what was posted since the run before.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `title`, `price`, `currency`, `url` | the listing |
| `posted_at`, `first_posted_at`, `updated_at` | when it was posted or renewed, first posted and edited (UTC) |
| `city_name`, `state`, `location`, `address` | where it is |
| `description`, `attributes` | full text, and every attribute that Craigslist shows |
| `condition`, `make_model`, `year`, `odometer`, `bedrooms`, `sqft`, `salary` | own columns for items, vehicles, housing and jobs |
| `image_urls`, `image_count` | all the photos |
| `status` | `ok` (the only charged rows), or why a search gave nothing (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
