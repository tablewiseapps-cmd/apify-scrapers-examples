# Threads Scraper

Threads posts by keyword or hashtag, without login. Every post contains your keyword or carries your hashtag, and each post appears once.

**Use it for:** Monitor mentions of a brand or competitor, export posts for a hashtag, find creators talking about a topic, or collect posts for research and sentiment analysis.

- Actor page: [apify.com/tablewise/threads-search-scraper](https://apify.com/tablewise/threads-search-scraper)
- Pricing: $3 per 1,000 posts found, plus $0.0005 per run; posts without your keyword, repeated posts and blocked searches are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd threads-search-scraper
node js/main.mjs
```

Both print one line per post and save every row to `output.json`.

## Input used

```json
{
  "keywords": [
    "openai",
    "#coffee"
  ],
  "maxPostsPerKeyword": 3
}
```

`keywords` also takes a Threads search link such as
`https://www.threads.com/search?q=openai`. With `#` you get only posts that
carry that hashtag or Threads topic. Add `postedAfter` (a date or a period
like `7 days`) or `minLikes` to filter. No Threads or Instagram account,
cookies or API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `keyword`, `search_query`, `search_tab` | the keyword of your input, the search that found the post and which Threads results it came from |
| `status` | `ok` (the only charged rows), or why a keyword gave no post (`status_message`) |
| `post_id`, `post_url`, `created_at` | stable id to drop repeats across runs, link to the post, date in UTC |
| `text`, `hashtags`, `topic_tag`, `mentions`, `links` | the post as Threads shows it |
| `like_count`, `reply_count`, `repost_count`, `quote_count` | engagement when the post was scraped |
| `author_username`, `author_full_name`, `author_is_verified` | who posted it |
| `is_reply`, `reply_to_username`, `media_type`, `image_urls`, `video_urls` | replies and media |

`sample_output.json` has three real rows from our test run of 14 December
2026 (posts by ChatGPT, The Hollywood Reporter and ProPublica). The Actor
page lists every input option and output field.
