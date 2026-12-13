# Outreach proposals

Turn any website into a 5-page PDF proposal for that school, charity or business:

1. **Cover**: their name, with today's site next to a concept.
2. **Your website today**: desktop and phone screenshots, a health score, then *what's working* and *what's holding it back*. Every point comes from an automatic check: https, phone layout, text size, Google title and description, headings, image descriptions, an out-of-date © year, contact links, social sharing previews and load time.
3. **Two possible futures**: *if nothing changes* compared with *with a new website*, written for their sector.
4. **Before and after**: a concept homepage drawn in their own brand colour (and logo, if one can be found).
5. **Prices and next steps**: the £300 and £550 packages, extras, the process and how to reply.

## Make one

```bash
node outreach/make-proposal.js \
  --url https://www.their-school.org.uk \
  --name "Their School Name" \
  --sector school \
  --contact "hello@yourdomain.co.uk · 07xxx xxxxxx"
```

The PDF is saved in `outreach/proposals/`.

| Option | What it does |
|---|---|
| `--sector` | `school`, `charity`, `business` or `brand`. Changes the wording, menu and tiles. |
| `--contact` | Your contact line on the last page. |
| `--colour "#7a1f2b"` | Overrides the brand colour if the detected one is wrong. |
| `--good "..."` / `--bad "..."` | Adds your own observations (repeatable), e.g. `--bad "Ofsted report is three years old"`. |
| `--display-url` | Changes the web address shown in the PDF. |

## Before you send one

- Open the PDF and check every point is fair. The checks are automatic, so add your own `--good`/`--bad` notes where you know more.
- The concept page is labelled as an early concept. It is for the organisation you're pitching to, not for publishing.
- Proposals for real organisations stay out of git (see `.gitignore`). Only the fictional demo is committed.

The demo (`proposals/demo-larkspur-hill.pdf`) uses a made-up school, *Larkspur Hill Primary School*, from `demo/larkspur-hill-old.html`.
