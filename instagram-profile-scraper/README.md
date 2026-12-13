# Instagram Profile Scraper

Followers, bio, links and the latest reels with views of any list of Instagram usernames, plus engagement rate, without login.

**Use it for:** Vet influencers before paying them, benchmark competitor brands, check whether an account is still active, or track followers count over time.

- Actor page: [apify.com/tablewise/instagram-profile-scraper](https://apify.com/tablewise/instagram-profile-scraper)
- Pricing: $3.50 per 1,000 profiles found, plus $0.0005 per run; usernames that do not exist and restricted accounts are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd instagram-profile-scraper
node js/main.mjs
```

Both print one line per profile and save every row to `output.json`.

## Input used

```json
{
  "usernames": [
    "nasa",
    "natgeo",
    "zachking"
  ],
  "maxResults": 3
}
```

`usernames` also takes `@nasa` or a profile link such as
`https://www.instagram.com/nasa/`. No Instagram account, cookies or API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `username`, `full_name`, `biography` | the profile as Instagram shows it |
| `status` | `ok` (the only charged rows), or why there is no data (`status_message`) |
| `followers_count`, `following_count`, `posts_count` | account stats (`posts_count` is rounded for large accounts) |
| `external_urls`, `bio_emails`, `facebook_page_url` | links in the bio, emails written in the bio, linked Facebook page |
| `avg_reel_views`, `median_reel_views` | views of the recent reels, pinned ones left out |
| `engagement_rate` | (average likes + average comments) / followers × 100 |
| `last_reel_at`, `reels_per_week` | when the newest reel was posted, and how often the account posts |
| `latest_reels` | the 12 reels the profile shows, each with views, likes, comments and date |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
