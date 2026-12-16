# LinkedIn Company Posts Scraper

Recent public posts of LinkedIn company pages: full text, exact date, reactions, comments, media and engagement rate, plus a free comparison of the companies. No login.

**Use it for:** Compare how often your competitors post and what works for them, or get only the new posts of the companies you follow every week.

- Actor page: [apify.com/tablewise/linkedin-company-posts-scraper](https://apify.com/tablewise/linkedin-company-posts-scraper)
- Pricing: $2 per 1,000 posts, plus $0.0005 per run; companies with no posts, posts left out by a filter and the comparison are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd linkedin-company-posts-scraper
node js/main.mjs
```

Both print one line per post and save every row to `output.json`.

## Input used

```json
{
  "companyUrls": [
    "stripe",
    "https://www.linkedin.com/company/openai/"
  ],
  "maxPostsPerCompany": 5
}
```

`companyUrls` takes company page links or the name in the link. LinkedIn shows visitors about
70 posts or 12 months per company. Add `"onlyNewPosts": true` and run it on a schedule to get
only the posts since the run before. The comparison of the companies is the record
`COMPANY_COMPARISON` of the run's key-value store.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `company_name`, `company_followers`, `company_industry` | the company page |
| `post_url`, `posted_at`, `text` | link to the post, exact date (UTC) and full text |
| `post_type`, `author_name` | `own`, `repost` or `collaboration`, and who wrote it |
| `reactions`, `comments`, `engagement_rate` | counts on the page, and both divided by the followers x 100 |
| `times_company_median` | how many times the company's usual engagement the post got |
| `media_type`, `image_urls`, `video_url`, `document_title` | what the post carries |
| `status` | `ok` (the only charged rows), or why a company gave nothing (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
