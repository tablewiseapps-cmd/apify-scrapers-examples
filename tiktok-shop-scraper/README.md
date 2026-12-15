# TikTok Shop Scraper

TikTok Shop products (US store) from keywords or store, category and product links: price, discount, units sold, rating and shop, plus the units each product sold since your last run.

**Use it for:** Find the best-selling products of a niche, follow the sales of a competitor's store day by day, or list the shops that rank for a keyword.

- Actor page: [apify.com/tablewise/tiktok-shop-scraper](https://apify.com/tablewise/tiktok-shop-scraper)
- Pricing: $3 per 1,000 products, plus $0.0005 per run; searches without products, blocked pages, removed products and repeated products are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd tiktok-shop-scraper
node js/main.mjs
```

Both print one line per product and save every row to `output.json`.

## Input used

```json
{
  "keywords": [
    "lip gloss"
  ],
  "maxResults": 10
}
```

`keywords` also takes the link of a TikTok Shop US store, category, product or
search. `maxResults` is the total of the run. No TikTok account, cookies or
API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `product_id`, `title`, `url`, `image_url` | the product |
| `price`, `original_price`, `discount_pct` | the price now, and the crossed-out price when TikTok Shop shows one |
| `sold_count` | units sold since the product was listed |
| `sold_since_last_run`, `previous_sold_count`, `previous_price` | the change since the last run that saw the product in your Apify account; empty the first time |
| `rating`, `review_count` | stars and number of reviews |
| `shop_name`, `seller_id`, `shop_url` | who sells it |
| `status` | `ok` (the only charged rows), or why an input gave no products (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
