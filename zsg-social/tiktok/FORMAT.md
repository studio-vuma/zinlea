# Continental Currents on TikTok

**The idea:** a 30–45 second news-desk briefing, every Friday. It's all graphics and voice, with no face on camera. It feels like a markets channel's explainer: a running ticker, large figures, short headlines and a clear "so what". The colours come from your Swatches look: ink navy, malachite green, kimberlite grey and laterite red. There is no gold.

**Sample:** `currents-11.mp4` is a finished 38-second video of this week's issue (Nº 11), built only from facts already published in the issue. `currents-11-frame-1.png` to `-7.png` show one still from each scene.

---

## The format, scene by scene

| Time | Scene | What's on screen | Colour |
|---|---|---|---|
| 0–3 s | **Hook** | "Continental Currents", the issue number, and one line on what's inside | Ink |
| 3–6 s | **Menu** | "This week · Two stories", with each headline and a Finance or Culture tag | Ink |
| 6–16 s | **Story 1** | The headline, then the facts appearing one card at a time (who, when, how long, what kind) | One swatch per story |
| 16–22 s | **The catch** | What the headline does *not* mean, plus one italic line of insight | Kimberlite |
| 22–28 s | **Story 2** | The headline and one large figure counting up, with the source underneath | Laterite |
| 28–34 s | **The sharper finding** | A simple bar chart and a takeaway for brand strategy | Laterite |
| 34–38 s | **Sign-off** | zambezistrategy.com, "A new edition every Friday", ZSG | Ink |

**On screen throughout:** the ZSG wordmark, an issue counter, a progress bar showing which scene you're in, and a "CURRENTS" ticker scrolling the week's key facts.

**Why it works:**
- **The first second decides the scroll,** so the title and promise appear on frame one.
- **One idea per screen.** Each card holds a single fact that can be read in about 2 seconds.
- **Every figure carries its source,** and every story has a "catch". This is what makes it read as analysis rather than hype, and it's what Bloomberg-style explainers do well.
- **Everything sits inside TikTok's safe area.** The top 150 px, the bottom 420 px and a 140 px strip on the right stay clear, so the app's buttons and captions never cover the text.

## Sound

The sample is silent on purpose. Choose one:

1. **Voiceover (recommended).** Read the script below in a calm, even voice. Your voice works well, and there's still no face. Record it in TikTok's editor with **+ → Voiceover**, or on your phone in a quiet room.
2. **Music only.** As a business account you must choose from TikTok's **Commercial Music Library**. Pick something minimal and percussive, kept at low volume.

**Voiceover script for Nº 11 (about 36 seconds):**

> Continental Currents. What moved across African finance and culture this week.
> Two stories.
> One: a new door in Mauritius. The African Development Bank and the US DFC signed a two-year, non-binding co-investment framework on the seventh of December, covering energy, transport, critical minerals and agriculture.
> The catch: no money is committed to any named project. It's a structure for future financing, not financing itself.
> Two: Kenya's music finds its export market. Local-music consumption is up forty-nine percent year on year, according to Spotify Wrapped.
> But the sharper finding is reach. Sofiya Nzau's streams abroad outpace the next act three point seven to one.
> The full issue, every source linked, at zambezistrategy.com. Every Friday.

## Posting

- **Upload:** `currents-11.mp4` (1080 × 1920, 30 fps, 38 s).
- **Cover:** choose the first frame, which shows the title.
- **Caption:**
  ```
  Continental Currents Nº 11. A new door in Mauritius, and Kenya’s music finds its export market. Full issue with every source at zambezistrategy.com.
  #ContinentalCurrents #AfricanBusiness #BrandStrategy
  ```
- **When:** Friday at 12:00 UK time, the same day the issue is published on the website.
- **Reuse:** the same file works as an Instagram Reel and a YouTube Short.

## Making a new episode each week

`src/tiktok.js` holds all the text for an episode. Each week, I (or whoever runs the kit) change the headlines, figures and ticker, then run `node src/tiktok.js`. That takes about four minutes and produces the new video. Two stories per episode is the right size. With one story, keep it to around 25 seconds.

---

## Stock footage (optional B-roll)

Footage can sit behind or between the graphic scenes, at about 30% under a colour wash so the text stays readable. Use **real places and materials, never "business" clichés**: no handshakes, no laptops, no people in suits, and no Zambezi river aerials.

**Free with commercial use:** [Pexels Videos](https://www.pexels.com/videos/) and [Pixabay Videos](https://pixabay.com/videos/). Both allow use on social media without attribution. Download in **vertical 1080 × 1920** where available.

| Story | Search for | What to pick |
|---|---|---|
| Mauritius | "Port Louis", "Mauritius harbour", "container port" | A slow pan across the port or harbour cranes, early-morning light |
| Finance framework | "solar farm Africa", "railway Africa", "copper ore" | Energy, transport or minerals: one clip per sector chip |
| Kenya music | "Nairobi skyline night", "vinyl record macro", "studio mixing desk" | Night city or a close-up of sound equipment. No faces |
| Materials (any week) | "malachite", "red earth", "rough diamond macro", "textile weaving close up" | Macro textures that match the swatch colours |

**Clips to start with** (all free on Pexels; open each link and tap **Free download**):
- Port and harbour (Story 1): [Loading a cargo ship at the harbour](https://www.pexels.com/video/loading-a-cargo-ship-at-the-harbor-4778067/) · [Container ship anchored in harbour](https://www.pexels.com/video/container-ship-anchored-in-harbor-10391541/) · [Port harbour time-lapse](https://www.pexels.com/video/port-harbour-26608387/)
- City at night (Story 2): [Night aerial of an illuminated city](https://www.pexels.com/video/dazzling-night-aerial-view-of-illuminated-city-33644515/), tagged “Nairobi city lights at night” on Pexels, so check the city before using it
- More Port Louis footage: [Pexels search · Port Louis, Mauritius](https://www.pexels.com/search/videos/port%20louis%20mauritius/)

These are landscape. That's fine as background: the video crops them to vertical behind the colour wash.

**Getting the clips:** download two or three clips per episode and send them to me. I'll set them into the video behind the graphics, under a colour wash, and re-render. Alternatively, drop them in yourself in CapCut or TikTok's editor between scenes.
