# Influencer Radar

**An influencer intelligence panel for health and supplement brands.** It answers one practical question: *which creator fits this product, and why?*

Most influencer tools rank by follower count and engagement rate. Radar compares each page with pages of its own size, and each post with the normal level of its own page. Every recommendation comes with its reasons.

![Product fit ranking with five sub-scores per page](assets/find-creators.png)

> **This is a showcase repository.** It holds the documentation and a working demo. The backend and scoring engine are in a private repository.
> Every page, post, comment, brand and number in the demo is **synthetic**, produced by [`tools/generate-demo-data.mjs`](tools/generate-demo-data.mjs).

## What it does

| View | Question it answers |
|---|---|
| [System](#system-monitoring) | Is the data fresh, are the jobs healthy, and is the scraping budget under control? |
| [Today](#today) | What should the team look at first this morning? |
| [Find creators](#find-creators) | Who should promote this product, and why? |
| [All creators](#all-creators) | How does every tracked page compare? |
| [Page profile](#page-profile) | Is this page healthy, and what works on it? |
| [Trends](#trends) | What is working now in each specialty? |
| [Reach](#reach) | Which topics, lengths and sounds go with more plays? |
| [Audience voice](#audience-voice-and-comment-analysis) | What do people ask in the comments, and what should we publish next? |
| [Campaigns](#campaigns) | What did we pay for, and what happened to our own page around those dates? |
| [Shortlist](#shortlist) | Who are we talking to, and at what stage? |

The demo is in English and works on desktop and phone, with light and dark themes.

## Product tour

### System monitoring

Coverage by specialty, share of posts that name us or a competitor, content waiting for analysis, daily volume, and the health of each service with its green and amber limits. Data collection cost is tracked against a weekly budget.

| Coverage and content | Daily volume and service health |
|---|---|
| ![Coverage and content](assets/system.png) | ![Daily volume and service health](assets/system-health.png) |

### Today

The posts that beat their own page's usual level by the widest margin, one per product category, next to growing topics and a shortcut to each product.

![Today view](assets/today.png)

### Find creators

Pick a product and get a ranked list from 0 to 100. Five sub-scores are always visible: content context, response to the topic, engagement against same-size pages, conversation quality and commercial record. Each row carries a written reason and any warning, and the list can be filtered by specialty, page size, data confidence and competitor mentions. The screenshot is at the top of this page.

### All creators

Every tracked page in one sortable table, with a health score that does not depend on a product.

![All creators table](assets/all-creators.png)

### Page profile

A full report on one page: a verdict, strengths and warnings, every post of the last 90 days on a chart, position among same-size pages, follower growth, past collaborations, best formats, caption length, and posting times.

![Page profile](assets/page-profile.png)

| Comment quality and audience questions on one page | Formats, captions and posting times |
|---|---|
| ![Comment quality and audience questions on one page](assets/page-comments.png) | ![Formats, captions and posting times](assets/page-content.png) |

### Trends

Hot posts are balanced between product categories, so the largest group does not decide every trend. Growing and declining topics compare the last 30 days with the 30 days before, and say whether the change is a clear trend or an early sign.

| Hot posts | Growing and declining topics |
|---|---|
| ![Hot posts](assets/trends.png) | ![Growing and declining topics](assets/trends-topics.png) |

### Reach

Reels far above their own page's usual level, and what they have in common. Topic, length, sound and joint posts are compared within the same page and shown with 95% intervals. The view states openly that these are associations, not causes.

| Breakout reels | Effect of topic, length and sound |
|---|---|
| ![Breakout reels](assets/reach.png) | ![Effect of topic, length and sound](assets/reach-topics.png) |

### Audience voice and comment analysis

Comments are cleaned of ads and invented stories, then sorted by what people ask: price, where to buy, which one to choose, side effects, child's age, pregnancy and more. The most useful questions become a content brief with a reel opening, carousel slides and a caption outline, and medical topics are marked for expert review.

![Audience questions turned into a content brief](assets/audience-voice.png)

| Comment analysis | Question trend, topics and pages |
|---|---|
| ![Comment analysis](assets/comment-analysis.png) | ![Question trend, topics and pages](assets/comment-trends.png) |

### Campaigns

Every collaboration with its product, date, format, fee, fee per 1,000 followers and the post that was found for it. Collaborations that overlap are grouped into waves and compared with periods without a campaign.

| Campaign waves against normal days | All collaborations |
|---|---|
| ![Campaign waves against normal days](assets/campaigns.png) | ![All collaborations](assets/campaign-list.png) |

### Shortlist

Candidates with a status and a note, shared by the whole team in the installed panel.

![Collaboration shortlist](assets/shortlist.png)

### On a phone

![Four views on a phone](assets/phone.png)

## Run the demo

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/demo/`. There is nothing to install and the demo makes no outside requests. To rebuild the data, run `node tools/generate-demo-data.mjs`.

## Engineering highlights

- **Fair comparisons.** A page is ranked inside its follower tier. A post is measured against the median of the page's *other* posts in the same format.
- **Correction for fresh posts.** A reel read on its first day has not collected its views yet. The nightly job measures how far along posts normally are at each age and corrects for it.
- **Statistics that respect the data.** Confidence intervals resample whole pages, not single posts. An effect is called clear only if it also holds in a model with the other factors.
- **Text analysis without an external AI service.** Built for Persian-language posts and comments; the demo shows the same views in English. Rule-based detection of topic, audience, promotion, questions, buying intent and spam, checked by hand on fresh samples.
- **Small footprint.** PHP 8 and MySQL/MariaDB on ordinary hosting, one nightly job, and a single-page front end with no framework or build step.
- **Safe by design.** The engine reads source tables in a read-only session. A failed step keeps the last good snapshot.

More detail: [Architecture](docs/ARCHITECTURE.md) · [Methodology and limits](docs/METHODOLOGY.md) · [Privacy and security](docs/PRIVACY-AND-SECURITY.md)

## Licensing

Copyright © 2026 Pouya Zehfroush. All rights reserved. You may view this repository and run the demo for evaluation. Any other use needs written permission; see [LICENSE](LICENSE).

**Available for commercial licensing and custom deployment.** Contact me on [LinkedIn](https://www.linkedin.com/in/pouya-zehfroush/).

## Author

**Pouya Zehfroush**: product concept, analysis rules, UX and delivery. Developed with AI-assisted coding.
