# Vinted Scraper

Vinted listings from 27 countries by keyword or link: title, brand, size, condition, price (also in euros), photo and link, newest first. No login.

**Use it for:** Get alerts with the new listings and the price drops of a search, or compare what the same item sells for in several countries.

- Actor page: [apify.com/tablewise/vinted-scraper](https://apify.com/tablewise/vinted-scraper)
- Pricing: $1.50 per 1,000 listings, plus $0.0005 per run; repeated listings and searches with no results are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd vinted-scraper
node js/main.mjs
```

Both print one line per listing and save every row to `output.json`.

## Input used

```json
{
  "searchQueries": [
    "levis 501"
  ],
  "countries": [
    "fr",
    "uk",
    "us"
  ],
  "maxPrice": 30,
  "maxResults": 5
}
```

`countries` takes the 2-letter code of each Vinted site. You can also paste Vinted search
links with their filters in `startUrls`. Add `"onlyNew": true` and run it on a schedule to
get only the new listings and the price drops since the run before.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `title`, `brand`, `size`, `condition`, `url` | the listing |
| `price`, `currency`, `total_price` | the price of the site, and the total with buyer protection |
| `price_eur`, `total_price_eur` | the same prices in euros, to compare countries |
| `change`, `previous_price` | with `onlyNew`: whether the listing is new or dropped in price, and the price before |
| `photo_url`, `favourite_count`, `is_business_seller` | main photo, likes and whether the seller is a business |
| `status` | `ok` (the only charged rows), or why a search gave nothing (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
