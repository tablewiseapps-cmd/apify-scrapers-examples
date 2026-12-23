# Apify scrapers: code examples

Ready-to-run Python and JavaScript examples for the [tablewise](https://apify.com/tablewise)
scrapers on Apify. Each one calls the Actor through the official
`apify-client`, waits for the run and saves the results as JSON.

| Use case | Actor | What you get | Price | Apify page |
| --- | --- | --- | --- | --- |
| Jobs | [LinkedIn Jobs Scraper](linkedin-jobs-scraper/) | Job postings from LinkedIn search, without logging in. | $1 per 1,000 job postings | [Open](https://apify.com/tablewise/linkedin-jobs-scraper) |
| Jobs | [Workday, Greenhouse, Lever & Ashby Jobs Scraper](workday-greenhouse-lever-jobs-scraper/) | Every open job from company careers sites on Workday, Greenhouse, Lever and Ashby, with salary and description. | $1.50 per 1,000 jobs | [Open](https://apify.com/tablewise/workday-greenhouse-lever-jobs-scraper) |
| Leads | [Website Email & Contact Scraper](website-email-contact-scraper/) | Emails, phone numbers, social profiles and the contact page of each website you give it. | $8 per 1,000 websites with an email or phone found | [Open](https://apify.com/tablewise/website-email-contact-scraper) |
| Leads | [LinkedIn Company Scraper](linkedin-company-scraper/) | Public LinkedIn company pages: industry, size, employees on LinkedIn, headquarters and website. | $4 per 1,000 companies | [Open](https://apify.com/tablewise/linkedin-company-scraper) |
| Content | [YouTube Transcript & Subtitles Scraper](youtube-transcript-scraper/) | Transcripts and subtitles of YouTube videos as plain text, timed segments, SRT or VTT, with the video details. | $5 per 1,000 videos | [Open](https://apify.com/tablewise/youtube-transcript-scraper) |
| Travel | [Google Hotels Scraper](google-hotels-scraper/) | Hotels and rentals from Google Hotels for a destination and dates: price per night, total with taxes, rating and deals. | $4 per 1,000 properties | [Open](https://apify.com/tablewise/google-hotels-scraper) |
| Sports | [Tennis Results & Odds Scraper](tennis-results-scraper/) | ATP, WTA, Challenger and ITF results and fixtures with scores by set and pre-match odds. | $5 per 1,000 matches | [Open](https://apify.com/tablewise/tennis-results-scraper) |
| SEO | [Semrush Domain Metrics Scraper](semrush-domain-metrics-scraper/) | Semrush Authority Score, backlinks, referring domains and monthly visits for a list of domains, without a Semrush account. | $5 per 1,000 domains | [Open](https://apify.com/tablewise/semrush-domain-metrics-scraper) |
| SEO | [Google Trends Scraper](google-trends-scraper/) | Interest over time, by region and related queries for any keyword, or up to 25 compared, plus what is trending now in any country. | $1.50 per 1,000 searches | [Open](https://apify.com/tablewise/google-trends-scraper) |
| SEO | [Similarweb Scraper & API](similarweb-traffic-scraper/) | Similarweb monthly visits, rank, traffic sources and AI chatbot traffic for a list of domains, without a Similarweb account. | $1 per 1,000 domains with data | [Open](https://apify.com/tablewise/similarweb-traffic-scraper) |
| Social media | [Instagram Profile Scraper](instagram-profile-scraper/) | Followers, bio, links and the latest reels with views of any list of Instagram usernames, plus engagement rate, without login. | $3.50 per 1,000 profiles found | [Open](https://apify.com/tablewise/instagram-profile-scraper) |
| Social media | [Threads Scraper](threads-search-scraper/) | Threads posts by keyword or hashtag, without login: only posts that contain your keyword, each one once, with likes, replies, author and date. | $3 per 1,000 posts found | [Open](https://apify.com/tablewise/threads-search-scraper) |
| Social media | [Threads Profile Scraper](threads-profile-scraper/) | Followers, bio, links, emails in the bio and the latest 15 posts of any list of Threads usernames, with engagement rate and days between posts, without login. | $4 per 1,000 profiles found | [Open](https://apify.com/tablewise/threads-profile-scraper) |
| Social media | [TikTok Profile Scraper](tiktok-profile-scraper/) | Exact follower count, likes, bio, link in bio and emails of any list of TikTok usernames, plus the latest videos with views, without login. | $3 per 1,000 profiles found | [Open](https://apify.com/tablewise/tiktok-profile-scraper) |
| Social media | [Facebook Pages Scraper](facebook-pages-scraper/) | Exact followers, email, phone, website, address, rating and the latest post of any list of Facebook business Pages, without login. | $8 per 1,000 Pages found | [Open](https://apify.com/tablewise/facebook-pages-scraper) |
| Social media | [Telegram Channel Scraper](telegram-channel-scraper/) | Messages of public Telegram channels, without an account: text, date, views, reactions, links and media, with an only-new mode for scheduled monitoring. | $2 per 1,000 messages | [Open](https://apify.com/tablewise/telegram-channel-scraper) |
| Social media | [Threads Replies Scraper](threads-replies-scraper/) | Replies (comments) of public Threads posts, without login, with nested replies and the likes and views of the post. | $2 per 1,000 replies | [Open](https://apify.com/tablewise/threads-replies-scraper) |
| Social media | [Instagram Reels Transcript](instagram-reels-transcript/) | Transcript of public Instagram Reels, without login, with timestamps, SRT, hook and English translation. | $9 per 1,000 transcripts | [Open](https://apify.com/tablewise/instagram-reels-transcript) |
| Social media | [LinkedIn Company Posts Scraper](linkedin-company-posts-scraper/) | Recent public posts of LinkedIn company pages with text, date, reactions, comments and engagement rate, and a free comparison of the companies. | $2 per 1,000 posts | [Open](https://apify.com/tablewise/linkedin-company-posts-scraper) |
| Social media | [Instagram Post Scraper](instagram-posts-scraper/) | Recent posts of public Instagram profiles, or posts and reels by link, with caption, likes, comments, date and engagement rate. | $2.50 per 1,000 posts | [Open](https://apify.com/tablewise/instagram-posts-scraper) |
| Social media | [YouTube Email Finder](creator-contact-finder/) | Public email of YouTube, Instagram and TikTok creators, from a list of profiles or a YouTube keyword search, with proof for each email. | $10 per 1,000 creators with an email | [Open](https://apify.com/tablewise/creator-contact-finder) |
| E-commerce | [Amazon Product Details Scraper](amazon-product-details-scraper/) | Price, stock, rating, units bought last month, Best Sellers Rank and specs for a list of ASINs. | $4 per 1,000 products | [Open](https://apify.com/tablewise/amazon-product-details-scraper) |
| E-commerce | [Amazon Best Sellers Scraper](amazon-bestsellers-scraper/) | The top 100 of any Amazon.com Best Sellers or Hot New Releases list, with price, rating and reviews. | $1 per 1,000 products | [Open](https://apify.com/tablewise/amazon-bestsellers-scraper) |
| E-commerce | [AliExpress Search Scraper](aliexpress-search-scraper/) | AliExpress search results for any keyword: price, discount, rating, units sold and shipping flags. | $5 per 1,000 products | [Open](https://apify.com/tablewise/aliexpress-search-scraper) |
| E-commerce | [Lazada Scraper](lazada-scraper/) | Lazada products from a keyword, category or shop in six countries (Singapore, Malaysia, Thailand, the Philippines, Indonesia and Vietnam): price, discount, units sold, rating and seller. | $3 per 1,000 products | [Open](https://apify.com/tablewise/lazada-scraper) |
| E-commerce | [TikTok Shop Scraper](tiktok-shop-scraper/) | TikTok Shop products (US store) from keywords or store, category and product links: price, discount, units sold, rating, shop and sales since your last run. | $3 per 1,000 products | [Open](https://apify.com/tablewise/tiktok-shop-scraper) |
| E-commerce | [Craigslist Scraper](craigslist-scraper/) | Craigslist listings of a city, a state or the whole United States in one search, with description, attributes, photos and an only-new mode for alerts. | $2 per 1,000 listings | [Open](https://apify.com/tablewise/craigslist-scraper) |
| E-commerce | [Vinted Scraper](vinted-scraper/) | Vinted listings from 27 countries by keyword or link, with prices in euros and an only-new mode that returns new listings and price drops. | $1.50 per 1,000 listings | [Open](https://apify.com/tablewise/vinted-scraper) |
| E-commerce | [1688 Image Search Scraper](1688-image-search-scraper/) | 1688.com suppliers that match an Amazon link, an ASIN or any product photo, with price in USD, MOQ, units sold and city. | $1.50 per 1,000 offers | [Open](https://apify.com/tablewise/1688-image-search-scraper) |

All of them are pay per result: you pay for the rows you get, plus $0.0005
per run, and nothing for empty or failed results. New Apify accounts get
free monthly credit to try them.

## Setup

1. Create an Apify account and copy your API token from
   **Console > Settings > API & Integrations**.
2. Set it as an environment variable:
   ```bash
   export APIFY_TOKEN=<your token>        # macOS / Linux
   $env:APIFY_TOKEN = "<your token>"      # Windows PowerShell
   ```
3. Install the client for your language, from this folder:
   ```bash
   pip install -r requirements.txt        # Python 3.9+
   npm install                            # Node 18+
   ```
4. Run any example, for instance:
   ```bash
   python linkedin-jobs-scraper/python/main.py
   node linkedin-jobs-scraper/js/main.mjs
   ```

Every example caps the cost of its run at $1 (`max_total_charge_usd` in
Python, `maxTotalChargeUsd` in JavaScript). Raise it when you scale up the
input.

## Use them from other tools

The same Actors work without code from [n8n](https://docs.apify.com/integrations/n8n),
Make and Zapier, and from AI agents through the
[Apify MCP server](https://docs.apify.com/mcp). Each Actor page has the
details.
