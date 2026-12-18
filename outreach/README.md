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
| `--sample-url` | Link to a hosted sample website. Adds a "View the interactive sample website" button to the cover, the concept page and the call to action. |
| `--sample-file` | Path to a hand-built sample site, e.g. `samples/falcon-college/index.html`. Its screenshots replace the generated concept, so the PDF matches your demo. |
| `--attached-video` | Adds "Watch the video attached to my email" to the cover, the concept page and the last page. |
| `--quote "US$1,000"` | Replaces the £300/£550 packages with one custom price. Add `--feature "..."` (repeatable) to set what's included; schools get a sensible default list. |
| `--price-match` | Adds an offer to match what they're paying now if they send proof. |
| `--retainer` | Adds optional ongoing updates (photos, news, documents) on a monthly retainer. |

## School proposals: the social media page

For `--sector school` the PDF adds a page, "Families meet you on social media first". It shows four published statistics and what the website check found about the school's video and social channels. The sources are named on the page:

- Niche, 2023 K-12 Parent Survey (US): 60% of parents said a school's website influenced their choice
- The Good Schools Guide, 2025 survey of 2,000 UK parents: 23% use social media or AI to weigh up schools (37% of Gen Z parents)
- NAIS, State of Independent School Marketing 2024–25: 52% named social media their most effective digital channel for new student leads
- Wyzowl, Video Marketing Statistics 2026: 96% have watched an explainer video to learn about a product or service

Check them against the original reports every few months and update `stats` in `make-proposal.js` when newer editions come out.

## Before you send one

- Open the PDF and check every point is fair. The checks are automatic, so add your own `--good`/`--bad` notes where you know more.
- The concept page is labelled as an early concept. It is for the organisation you're pitching to, not for publishing.
- Proposals for real organisations stay out of git (see `.gitignore`). Only the fictional demo is committed.

The demo (`proposals/demo-larkspur-hill.pdf`) uses a made-up school, *Larkspur Hill Primary School*, from `demo/larkspur-hill-old.html`.

## Sample websites

`samples/<name>/` holds a clickable concept site for one prospect, e.g. `samples/falcon-college/`. Each one:

- has an orange banner saying it is a concept by World Wide Websity, not the official site
- is set to `noindex, nofollow`, so Google won't list it
- credits the organisation for its content and photos in the footer
- protects pupil photos (school samples): no right-click/drag saving, photos blur when the page is screenshotted (Print Screen / Cmd+Shift), printed or left in the background, and there are no names next to pupils. These measures put people off copying photos, but no website can fully stop someone photographing their screen, so the real safeguard is only using photos the school has consent for.

To get a link:

1. Go to app.netlify.com/drop and drag the `samples/falcon-college` folder onto the page. Netlify gives you a URL like `https://something.netlify.app`.
2. In Netlify, rename the site under Site configuration → Change site name, e.g. `falcon-college-concept`.
3. Rebuild the PDF with that link:

```bash
node outreach/make-proposal.js --url https://www.falconcollege.com --name "Falcon College" --sector school \
  --sample-url "https://falcon-college-concept.netlify.app" --out outreach/proposals/falcon-college.pdf
```

Use the link only for the pitch. If they say no, delete the Netlify site, because it uses their name and photos.

## Example: the Falcon College pack

```bash
node outreach/make-proposal.js --url https://www.falconcollege.com --name "Falcon College" --sector school \
  --sample-file outreach/samples/falcon-college/index.html --attached-video \
  --quote "US\$1,000" --price-match --retainer --out outreach/proposals/falcon-college.pdf
```

The email to send with it is drafted in `outreach/emails/` (not committed).
