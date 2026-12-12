# AI Tarot, I Ching & Saju API + MCP

Divination building blocks for apps, chatbots and AI agents, built on curated data instead of made-up meanings.

- **Tarot in 8 languages** (en, ko, ja, zh, vi, es, fr, hi): 78 Rider-Waite cards with upright/reversed keywords, meanings, advice and images; 10 spreads with on-screen layout coordinates; random draws; a daily major arcana; AI readings.
- **I Ching in English and Korean**: 64 hexagrams with the classical judgment and line texts plus interpretations; three-coin casting that tells you which text to read (Zhu Xi's changing-line rules); hexagram images; AI readings.
- **Korean Saju (Four Pillars of Destiny)**: astronomical solar terms in Korea time; full charts with Ten Gods, hidden stems, Five Elements, 10-year and yearly luck; AI readings in Korean.

The same engine powers our own apps (Sphere Tarot, I Ching 64, Saju analyzer).

## Ways to use it

| You want | Use | Free tier |
| --- | --- | --- |
| A REST API with an API key | [RapidAPI](https://rapidapi.com/%EB%85%B8%EA%B6%8C%ED%98%95/api/saju-i-ching-tarot) | 500 requests + 10 AI readings / month |
| An MCP server for Claude, Cursor, VS Code or any agent | [Apify MCP](#mcp-claude-cursor-vs-code) | Apify's free monthly credit |
| Pay per result, batch jobs, no subscription | [Apify Actor](https://apify.com/lydiatree/ai-tarot-saju-iching) | Apify's free monthly credit |

## REST quick start (RapidAPI)

```bash
curl -X POST "https://saju-i-ching-tarot.p.rapidapi.com/v2/tarot/reading" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: saju-i-ching-tarot.p.rapidapi.com" \
  -d '{"spread":"LOVE","lang":"en","question":"Will we get back together?"}'
```

More in [examples/](examples): draw then read in JavaScript, I Ching casting in Python, a Saju chart with curl.

## MCP (Claude, Cursor, VS Code)

The API is available as MCP tools through Apify's hosted MCP server. Sign in with your Apify account (OAuth) when your client asks.

**Server URL**

```
https://mcp.apify.com/?tools=lydiatree/ai-tarot-saju-iching
```

**Claude Desktop / Claude Code**

```bash
claude mcp add --transport http divination "https://mcp.apify.com/?tools=lydiatree/ai-tarot-saju-iching"
```

**Cursor / VS Code (`mcp.json`)**

```json
{
  "mcpServers": {
    "divination": {
      "url": "https://mcp.apify.com/?tools=lydiatree/ai-tarot-saju-iching"
    }
  }
}
```

Clients without OAuth can send `Authorization: Bearer <APIFY_TOKEN>` instead.

Then ask your agent things like:

- "Draw a 3-card past/present/future tarot spread in Japanese and read it."
- "Cast an I Ching hexagram for: should I change jobs this year?"
- "Make a Saju chart for 1990-05-15 14:30, female, and explain this year's luck."

## Endpoints

| Method | Path | What it returns | Billing |
| --- | --- | --- | --- |
| GET | `/v2/tarot/cards` | 78 cards, localized names, image URLs | request |
| GET | `/v2/tarot/cards/{id}` | Upright/reversed keywords, meaning, advice, image | request |
| GET | `/v2/tarot/spreads` | 10 spreads, position names, layout coordinates | request |
| POST | `/v2/tarot/draw` | Random cards for a spread, with meanings and positions | request |
| GET | `/v2/tarot/daily-arcana` | Major arcana for a local date and time | request |
| POST | `/v2/tarot/reading` | AI tarot reading | AI reading |
| GET | `/v2/iching/hexagrams` | 64 hexagrams, trigrams, image URLs | request |
| GET | `/v2/iching/hexagrams/{key}` | Judgment and line texts with interpretations | request |
| POST | `/v2/iching/divination` | Coin cast: primary/changed hexagram, text to read | request |
| POST | `/v2/iching/reading` | AI I Ching reading | AI reading |
| GET | `/v2/saju/solar-terms` | 12 solar terms of a year in KST | request |
| POST | `/v2/saju/chart` | Four Pillars, Ten Gods, hidden stems, luck cycles | request |
| POST | `/v2/saju/reading` | AI natal chart reading (Korean) | AI reading |
| POST | `/v2/saju/yearly-reading` | AI reading of a year (Korean) | AI reading |
| POST | `/v2/saju/daeun-reading` | AI reading of a 10-year luck period (Korean) | AI reading |

Failed calls are not counted. AI readings take about 5-20 seconds.

## Why this one

- **Curated texts, not generated ones.** Card meanings and hexagram texts come from our apps' reviewed data in every language; the model only writes the reading on top.
- **Rules in code.** Changing-line rules for the I Ching, and chart strength, useful element and structure for Saju, are computed in code. The model explains; it does not decide.
- **Layout-ready.** Spreads include x/y coordinates and rotation for each position, so you can render the table directly.

## Contact

Lydiatree · Questions and custom plans: open an issue in this repository.

The code examples in this repository are MIT licensed. The API itself is a paid service.
