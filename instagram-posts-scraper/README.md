# Instagram Post Scraper

Recent posts of public Instagram profiles, or single posts and reels by link: caption, likes, comments, video views,
date and engagement rate of each post. No login.

**Use it for:** Compare which posts work for your competitors, report on a campaign from its post links, or get only the new posts of
the accounts you follow.

- Actor page: [apify.com/tablewise/instagram-posts-scraper](https://apify.com/tablewise/instagram-posts-scraper)
- Pricing: $2.50 per 1,000 posts, plus $0.0005 per run; private or missing profiles and posts left out by a filter are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd instagram-posts-scraper
node js/main.mjs
```

Both print one line per post and save every row to `output.json`.

## Input used

```json
{
  "usernames": [
    "glossier",
    "https://www.instagram.com/p/DgYcVO3h8Sf/"
  ],
  "maxPostsPerProfile": 5
}
```

`usernames` takes usernames, profile links and post or reel links. Instagram shows visitors up to 36 posts per
profile. Add `"onlyNewPosts": true` and run it on a schedule to get only the posts since the run before.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `owner_username`, `owner_followers_count` | who published the post and its followers (up to a day old) |
| `post_url`, `posted_at`, `caption`, `hashtags` | link to the post, exact date (UTC) and text |
| `post_type` | `photo`, `video` (reels included) or `carousel` |
| `likes_count`, `comments_count`, `engagement_rate` | counts of the post, and both divided by the followers x 100 |
| `video_views` | views of the latest 12 reels of the profile; empty for older videos |
| `is_paid_partnership`, `sponsors` | paid partnership label, for the latest 6 posts of the profile |
| `status` | `ok` (the only charged rows), or why a line gave nothing (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
