# YouTube Email Finder

Public email of YouTube, Instagram and TikTok creators, from a list of profiles or a YouTube keyword search, with the
page where each email is published and why it belongs to the creator. No login.

**Use it for:** Find YouTube influencers in your niche with their email, or turn a list of creators into a contact list for
outreach.

- Actor page: [apify.com/tablewise/creator-contact-finder](https://apify.com/tablewise/creator-contact-finder)
- Pricing: $10 per 1,000 creators with an email, plus $0.0005 per run; creators without a public email, repeated creators and searches without channels are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd creator-contact-finder
node js/main.mjs
```

Both print one line per creator and save every row to `output.json`.

## Input used

```json
{
  "profiles": [
    "https://www.youtube.com/@Pvolvefitness",
    "https://www.instagram.com/europeanspaceagency/",
    "https://www.tiktok.com/@crocs",
    "https://www.tiktok.com/@premierleague"
  ]
}
```

`profiles` takes links, `@handles`, YouTube channel IDs and video links. To find channels by topic instead, use
`{"searchQueries": ["home workout", "yoga for beginners"]}`: each search checks about 20 YouTube channels. For plain
Instagram or TikTok usernames, add `"defaultPlatform": "instagram"` (or `"tiktok"`).

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `email`, `email_type` | the best public email of the creator, and if it is on their own domain, a free mailbox or another domain |
| `emails`, `email_sources` | every email proven to be the creator's, with the page where it is and the proof |
| `other_emails` | help desks, sponsors and unconfirmed emails, at no charge |
| `has_hidden_email` | YouTube only: the channel also has an email behind the login-only button |
| `followers`, `bio`, `bio_links`, `phones` | profile data, and phones from the creator's own website |
| `search_query` | the search that found the channel |
| `status` | `ok` (the only charged rows), or why a creator has no email (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
