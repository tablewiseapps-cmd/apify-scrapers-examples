# Lazada Scraper

Lazada products from a keyword, category or shop in six countries (Singapore, Malaysia, Thailand, the Philippines, Indonesia and Vietnam): price, discount, units sold, rating and seller.

**Use it for:** Compare the same search across Southeast Asia, track the prices of your competitors' shops, or do product research with the units sold of every product.

- Actor page: [apify.com/tablewise/lazada-scraper](https://apify.com/tablewise/lazada-scraper)
- Pricing: $3 per 1,000 products, plus $0.0005 per run; searches without products, blocked pages and repeated products are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd lazada-scraper
node js/main.mjs
```

Both print one line per product and save every row to `output.json`.

## Input used

```json
{
  "keywords": [
    "air fryer"
  ],
  "countries": [
    "SG",
    "MY"
  ],
  "maxResultsPerSearch": 5
}
```

`keywords` also takes the link of a Lazada search, category or shop. Each
keyword runs once in every country of `countries` (`SG`, `MY`, `TH`, `PH`,
`ID`, `VN`). No Lazada account, cookies or API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `country`, `currency` | the Lazada site of the row and the currency of its prices (they are not converted) |
| `item_id`, `title`, `url`, `image` | the product |
| `price`, `original_price`, `discount_percent` | the price on the search results, before and after the discount |
| `voucher_applied` | `true` when that price already includes a voucher |
| `sold`, `rating`, `reviews` | units sold, stars and number of ratings |
| `seller_name`, `brand`, `is_lazmall` | who sells it |
| `status` | `ok` (the only charged rows), or why a search gave no products (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
