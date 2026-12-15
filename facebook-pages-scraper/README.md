# Facebook Pages Scraper

Exact followers, email, phone, website, address, rating and the latest post of any list of Facebook business Pages, without login.

**Use it for:** Build a lead list of local businesses with the contact details they publish, track Facebook page followers over time with the exact count, or compare the Pages of several brands in one table.

- Actor page: [apify.com/tablewise/facebook-pages-scraper](https://apify.com/tablewise/facebook-pages-scraper)
- Pricing: $8 per 1,000 Pages found, plus $0.0005 per run; links that Facebook does not show, personal profiles, blocked requests and invalid inputs are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd facebook-pages-scraper
node js/main.mjs
```

Both print one line per Page and save every row to `output.json`.

## Input used

```json
{
  "pageUrls": [
    "katzsdeli",
    "https://www.facebook.com/Scandic",
    "starbucks"
  ],
  "maxResults": 3
}
```

`pageUrls` takes Page links or names, in any of the forms Facebook uses. Turn
on `includePageTransparency` to add the creation date of each Page and whether it
is running ads now. No Facebook account, cookies or API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `name`, `username`, `category`, `intro` | the Page as Facebook shows it |
| `status` | `ok` (the only charged rows), or why there is no data (`status_message`) |
| `followers`, `page_id` | the exact follower count, and the numeric ID that does not change if the Page is renamed |
| `email`, `phone`, `website`, `address` | contact details the business publishes on its Page; `null` when it publishes none |
| `rating`, `rating_percent`, `rating_count`, `price_range` | recommendations and price range |
| `post_url`, `post_date`, `post_reactions`, `post_comments`, `post_shares` | the latest post Facebook shows to visitors without login |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
