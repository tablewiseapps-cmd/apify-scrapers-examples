# TikTok Profile Scraper

Exact follower count, likes, bio, link in bio and emails of any list of TikTok usernames, plus the latest videos with views, without login.

**Use it for:** Track the follower count of brands or creators over time, vet influencers by the real views of their latest videos, benchmark competitor accounts, or collect the bio links and business emails of a list of accounts.

- Actor page: [apify.com/tablewise/tiktok-profile-scraper](https://apify.com/tablewise/tiktok-profile-scraper)
- Pricing: $3 per 1,000 profiles found, plus $0.0005 per run, never per video; usernames that do not exist, restricted and blocked accounts are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd tiktok-profile-scraper
node js/main.mjs
```

Both print one line per profile and save every row to `output.json`.

## Input used

```json
{
  "usernames": [
    "nasa",
    "natgeo",
    "duolingo"
  ],
  "maxResults": 3
}
```

`usernames` also takes `@nasa`, a profile link such as
`https://www.tiktok.com/@nasa`, a video link or a short share link
(`vm.tiktok.com`). No TikTok account, cookies or API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `username`, `nickname`, `bio` | the profile as TikTok shows it |
| `status` | `ok` (the only charged rows), or why there is no data (`status_message`) |
| `followers_count`, `following_count`, `likes_count`, `videos_count` | exact account stats, not rounded like the app's 2.7M |
| `bio_link`, `bio_emails`, `business_category` | the link in bio, emails written in the bio, category of business accounts |
| `avg_video_views`, `median_video_views`, `views_to_followers` | views of the latest videos, pinned ones left out |
| `last_video_at`, `videos_per_week` | when the newest video was posted, and how often the account posts |
| `latest_videos` | the latest videos (usually 10), each with views, date, description and link |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
