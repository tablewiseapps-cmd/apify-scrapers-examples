# Threads Replies Scraper

Replies (comments) of public Threads posts, without login: text, author, date, likes and nested replies, with the likes, reply count and views of the post in every row.

**Use it for:** Export the comments of a launch or a campaign to CSV or Excel, run sentiment analysis on them, or follow the new replies to the posts of a brand on a schedule.

- Actor page: [apify.com/tablewise/threads-replies-scraper](https://apify.com/tablewise/threads-replies-scraper)
- Pricing: $2 per 1,000 replies, plus $0.0005 per run; the post itself, posts without replies, repeated replies and links that do not exist are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd threads-replies-scraper
node js/main.mjs
```

Both print one line per reply and save every row to `output.json`.

## Input used

```json
{
  "postUrls": [
    "https://www.threads.com/@zuck/post/Dgps-VkkfXs"
  ],
  "maxRepliesPerPost": 10
}
```

`postUrls` takes post links, share links, and `@username` for the newest posts of an
account. Threads shows visitors without login only a part of the replies: compare the
rows with `post_reply_count`. Add `"onlyNewReplies": true` and run it on a schedule to
get only what is new. No Threads account or API key.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `post_url`, `post_like_count`, `post_reply_count`, `post_view_count` | the post, with its numbers |
| `reply_url`, `text`, `created_at` | the reply (dates in UTC) |
| `author_username`, `author_is_verified` | who wrote it |
| `reply_level`, `reply_to_username`, `reply_to_id` | 1 for an answer to the post, 2 for an answer to a reply, and so on |
| `like_count`, `reply_count`, `repost_count` | engagement of the reply |
| `image_urls`, `video_urls`, `links`, `mentions` | what the reply contains |
| `status` | `ok` (the only charged rows), or why a link gave no replies (`status_message`) |

`sample_output.json` has real rows from a run of this example, with the names of
the people who replied replaced. The Actor
page lists every input option and output field.
