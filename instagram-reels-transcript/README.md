# Instagram Reels Transcript

Transcript of public Instagram Reels, without login: the text with timestamps and SRT, the hook, the spoken language and an English translation, next to the caption, likes and views.

**Use it for:** Study the opening lines of the creators you follow, turn reels into posts or newsletters, or read in English what a reel in another language says.

- Actor page: [apify.com/tablewise/instagram-reels-transcript](https://apify.com/tablewise/instagram-reels-transcript)
- Pricing: $9 per 1,000 transcripts, plus $0.0005 per run; reels without speech, photos, deleted or private reels and blocked requests are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd instagram-reels-transcript
node js/main.mjs
```

Both print one line per reel and save every row to `output.json`.

## Input used

```json
{
  "urls": [
    "https://www.instagram.com/reel/DgtGBJeuvBe/",
    "https://www.instagram.com/reel/DgyFkEbqDst/"
  ]
}
```

`urls` takes reel links, profiles (`@natgeo`) and hashtags (`#cooking`), up to 12 reels
from each profile or hashtag (`maxReelsPerProfile`). No Instagram account or cookies.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `transcript`, `transcript_en` | what is said, in the original language and in English |
| `hook` | what is said in the first 5 seconds |
| `segments`, `srt` | the same text with timestamps, and as an SRT subtitle file |
| `language`, `word_count`, `duration_seconds` | spoken language, words and length |
| `author_username`, `caption`, `posted_at` | who posted the reel, its text and when (UTC) |
| `likes`, `comments`, `views` | numbers of the reel (`views` only for profiles and hashtags) |
| `status` | `ok` (the only charged rows), or why a reel gave no transcript (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
