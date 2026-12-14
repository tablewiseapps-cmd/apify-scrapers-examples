# Threads Profile Scraper

Followers, bio, links, emails in the bio and the latest 15 posts of any list of Threads usernames, with engagement rate and days between posts, without login.

**Use it for:** Vet creators and influencers on Threads, compare the engagement rate of brands or publishers, track a Threads followers count over time, or collect the bio links and emails of a list of accounts.

- Actor page: [apify.com/tablewise/threads-profile-scraper](https://apify.com/tablewise/threads-profile-scraper)
- Pricing: $4 per 1,000 profiles found, plus $0.0005 per run, with the latest posts included; usernames that do not exist, blocked requests and invalid inputs are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd threads-profile-scraper
node js/main.mjs
```

Both print one line per profile and save every row to `output.json`.

## Input used

```json
{
  "usernames": [
    "nasa",
    "natgeo",
    "chatgpt"
  ],
  "maxResults": 3
}
```

`usernames` also takes `@nasa`, a profile link such as
`https://www.threads.com/@nasa` or an Instagram profile link. Set `maxPosts`
(1 to 25, default 15) to read fewer or more posts per profile. No Threads or
Instagram account, cookies or API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `username`, `full_name`, `biography` | the profile as Threads shows it |
| `status` | `ok` (the only charged rows), or why there is no data (`status_message`) |
| `followers_count`, `threads_id` | followers, and the numeric user ID that does not change with the username |
| `external_urls`, `bio_emails` | links in the bio, emails written in the bio |
| `avg_likes`, `avg_replies`, `avg_reposts`, `engagement_rate` | averages of the latest posts (pinned post and thread continuations left out); engagement rate = (likes + replies + reposts) / followers × 100 |
| `posting_frequency_days`, `last_post_at` | days between posts, and when the newest post was published |
| `latest_posts` | the posts read, newest first, each with text, likes, replies, reposts, media and link |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
