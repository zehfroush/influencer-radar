# Architecture

```mermaid
flowchart LR
  A[Instagram public data<br>via Apify] -->|webhook import| B[(MySQL / MariaDB<br>source tables)]
  B -->|read-only session| C[Nightly engine<br>PHP CLI]
  C --> D[(Radar history tables)]
  C --> E[JSON snapshots<br>outside the web root]
  E --> F[PHP API<br>login required]
  D --> F
  B -->|live monitoring| F
  F --> G[Single-page app<br>vanilla JS, SVG charts]
```

Collection and caption analysis run as separate cron jobs through the day. See [How the data flows](../README.md#how-the-data-flows).

## Nightly run

1. Load the last 90 days of posts, pages and comments.
2. Detect topics, audience and promotion for every post.
3. Compute page metrics, post multiples, product fit and trends.
4. Write history rows in one transaction, then publish the snapshots by atomic rename.
5. Build audience voice and reach elements. If one of these fails, the core snapshot stays published and the previous file for that view is kept.

A lock file prevents overlapping runs. A snapshot that looks incomplete is rejected.

## Components

| Component | Role |
|---|---|
| `compute` | Page metrics, post multiples, product fit |
| `topics`, `categories` | Persian topic rules, audience detection, mapping of topics to product categories |
| `trends` | Hot posts and topic growth, balanced between specialties |
| `elements` | Reach analysis of reels: intervals and within-page model |
| `comment_labels`, `voice` | Comment labelling, spam filtering, question themes and content briefs |
| `campaigns` | Collaborations and comparison with quiet periods |
| `OpsOverviewRepository` | Coverage, freshness, job health and budget |
| `api` | Snapshots, follower history, monitoring, shared shortlist |

These are in the private repository. The demo contains the front end only.

## Radar's own tables

| Table | Content |
|---|---|
| `r2_profile_snapshots` | Followers, following and media count by date |
| `r2_post_metrics` | Likes, comments and plays, one row per change |
| `r2_influencer_daily` | Daily indicators per page |
| `r2_product_fit` | Latest ranking per product with sub-scores |
| `r2_trends` | Daily trend positions |
| `r2_voice_daily` | Daily comment counts by category and product |
| `r2_shortlist` | The team's shared shortlist |

Radar only adds tables. It does not alter the source schema, so it can be installed next to an existing database and removed cleanly.

## Why snapshots

The panel is read many times a day and the data changes once a night. Precomputed JSON keeps the interface fast on ordinary hosting and lets the same front end run as a static demo.
