# 1688 Image Search Scraper

1688.com suppliers that match an Amazon product or any product photo: price in CNY and USD, minimum order, units sold, repurchase rate, supplier and city. No login and no ads.

**Use it for:** Find who makes a product you saw on Amazon, AliExpress or Shopify, and compare suppliers by price, minimum order and units sold.

- Actor page: [apify.com/tablewise/1688-image-search-scraper](https://apify.com/tablewise/1688-image-search-scraper)
- Pricing: $1.50 per 1,000 offers, plus $0.0005 per run; ads, photos with no matches and photos that cannot be read are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd 1688-image-search-scraper
node js/main.mjs
```

Both print one line per offer and save every row to `output.json`.

## Input used

```json
{
  "imageUrls": [
    "https://www.amazon.com/dp/B0CSYC751H"
  ],
  "maxResults": 10
}
```

`imageUrls` takes Amazon product links, ASINs and links to any JPG, PNG or WEBP photo, one
per product. Add `"manufacturersOnly": true` or `"maxMoq": 10` to keep only factories or
low minimum orders.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `title`, `offer_url`, `image_url` | the offer on 1688 (titles are in Chinese) |
| `price_cny`, `price_usd` | lowest wholesale price shown, in yuan and in US dollars |
| `moq`, `sold_quantity`, `repurchase_rate` | minimum order, units sold and percent of buyers who ordered again |
| `supplier_name`, `supplier_years`, `business_type`, `city` | who sells it, years on 1688, factory or wholesaler, and where |
| `amazon_price_usd`, `price_ratio` | for Amazon inputs: its price there and how many times the 1688 price it is |
| `status` | `ok` (the only charged rows), or why a photo gave nothing (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
