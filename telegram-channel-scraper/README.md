# Telegram Channel Scraper

Messages of public Telegram channels, without an account: text, date, views, reactions, links and media, with the exact subscriber count. Only-new mode returns and charges only what was posted since your last run.

**Use it for:** Monitor channels and get only the new messages on a schedule, export a channel to CSV or Excel, or compare the views and reactions of several channels.

- Actor page: [apify.com/tablewise/telegram-channel-scraper](https://apify.com/tablewise/telegram-channel-scraper)
- Pricing: $2 per 1,000 messages, plus $0.0005 per run; channels without new messages, groups, channels that do not exist and repeated messages are free. Both examples cap a run at
  $1 with `max_total_charge_usd` / `maxTotalChargeUsd`.

## Run the example

```bash
export APIFY_TOKEN=<your token>   # PowerShell: $env:APIFY_TOKEN = "<your token>"

# Python
pip install -r ../requirements.txt
python python/main.py

# JavaScript (Node 18+)
cd .. && npm install && cd telegram-channel-scraper
node js/main.mjs
```

Both print one line per message and save every row to `output.json`.

## Input used

```json
{
  "channels": [
    "durov",
    "telegram"
  ],
  "maxMessagesPerChannel": 5
}
```

`channels` takes usernames or `t.me` links. Add `"onlyNewMessages": true` and run it
on a schedule to get only what was posted since the run before. No Telegram
account, phone number or API ID.

## Fields worth knowing

| Field | What it is |
| --- | --- |
| `channel`, `message_id`, `url`, `date` | the message (dates in UTC) |
| `text`, `text_html` | the text, plain and with its formatting as clean HTML |
| `views`, `reactions`, `reactions_total` | views as a number, and every reaction with its count |
| `media_type`, `media` | photos, videos, documents and voice messages, with their link when Telegram shows it |
| `links`, `hashtags`, `mentions`, `poll`, `link_preview` | what the message contains |
| `channel_title`, `channel_subscribers` | the channel and its exact number of subscribers |
| `status` | `ok` (the only charged rows), or why a channel gave no messages (`status_message`) |

`sample_output.json` has real rows from a run of this example. The Actor
page lists every input option and output field.
