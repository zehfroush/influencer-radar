# Methodology and limits

## Product fit, 0 to 100

| Part | Weight | Meaning |
|---|---:|---|
| Context | 35 | How much of the page's content is about the product's topics and category |
| Response | 20 | How the audience reacts to those posts compared with the page's own median |
| Engagement | 20 | Engagement-rate percentile among pages in the same follower tier |
| Conversation | 15 | Share of real questions and buying intent, reduced by "comment this word" replies |
| Clean record | 10 | Fewer paid posts and competitor mentions |

- Pages with few posts are pulled towards the average, so three good posts cannot win a ranking.
- An adult post does not count towards a children's product.
- Every result has a confidence level from 1 to 3, based on the number of posts.

## Page health, 0 to 100

Engagement percentile 40%, conversation percentile 25%, posting regularity 20%, commercial record 15%. It does not depend on a product.

## Post multiple

A post's value divided by the median of the page's other posts in the same format. Reels use plays; other formats use likes plus comments. Hidden likes are treated as unknown, never as zero. At least six posts of the same format are needed.

Posts read soon after publishing are corrected by an age factor, measured every night from the network's own data.

## Trends

Topic growth compares the last 30 days with the 30 days before. It is averaged by page and then by specialty. Each specialty's weight is capped, and a specialty with too few comparable pages gets no growth claim.

## Reach elements

Each reel is compared with the other reels of its own page. Intervals come from 400 bootstrap draws that resample whole pages. A difference is called clear only when:

1. its 95% interval excludes "no difference", and
2. the direction holds in a within-page model with the other observable features.

These are **associations, not causes**. The share of variation explained is shown at the top of the view, because it is small.

## How the text rules were checked

| Check | Sample | Result |
|---|---|---|
| Product category of a comment | 225 fresh comments | 93% correct |
| Product of a comment | 225 fresh comments | 95% correct |
| Is it a question? | 225 fresh comments | 94% correct |
| Topic label on far-above-usual reels | 30 labelled reels | 26 correct |

These were judged by hand on real data, not on the demo data. Question types below 80% precision are shown as examples only, without counts.

## Known limits

- Topics come from captions and hashtags. Speech and on-screen text are not analysed.
- Comments are a recent sample, about a tenth of the total. Use them to compare, not as absolute counts.
- About half of spam and invented-story comments are still not recognised.
- The fit weights are an expert proposal. They have not yet been calibrated against tracked campaign sales.
- Paid promotion of a reel cannot be detected from public data.
