# ZSG social launch kit

Everything needed to open Zambezi Strategy Group on Instagram, X, YouTube and LinkedIn, in a look of its own: the website’s navy, cream and gold and its two typefaces, pushed much further. Two ideas run through everything. **Currents**: fine gold lines that flow like water, used for Fridays, the Positioning Model and all video. **Monograph**: gold foil, oversized numbers and type set like a magazine cover, used for sectors, statements and essays. There are no photographs, and the firm is the subject throughout, not any one person.

## Start here: look at these four pictures

1. **`instagram/grid-preview.png`**: how the Instagram profile will look at the end of Day 1.
2. **`plan.png`**: the launch calendar, day by day, then week by week. (`plan.html` is the same page; open it in a browser.)
3. **`youtube/channel-mockup.png`**: the YouTube channel with its banner and first four episodes.
4. **`x/x-profile-mockup.png`** and **`linkedin/linkedin-page-mockup.png`**: the X profile and LinkedIn page.

## What is in each folder

| Folder | What it is |
|---|---|
| `instagram/launch/` | The first nine posts, ready to upload (1080 × 1350). Numbered in **posting order**: `01.png` first, `09-1.png` last. Carousels are numbered slides: `05-1` to `05-7`, `06-1` to `06-6`, `09-1` to `09-4`. |
| `instagram/highlights/` | Three story highlight covers: Perspectives, Currents, The Model (1080 × 1920). |
| `directions/` | The three directions you chose from (A Atlas, B Currents, C Monograph). The kit uses B and C. |
| `instagram/profile-picture.png` | The gold S on navy. Use the same picture on every platform. |
| `instagram/captions.md` | The caption, hashtags and alt text for each post, plus the bio. |
| `youtube/` | Channel banner (2560 × 1440), four episode thumbnails (1280 × 720), the channel mockup and `episodes.md` (titles, descriptions, talking points and the filming setup). |
| `x/` | Header image (1500 × 500), profile mockup and `posts.md` (bio and the first week of posts, including the Friday Currents thread). |
| `linkedin/` | Cover image (1128 × 191), page mockup and `linkedin.md` (tagline, About text and what to post). |
| `assets/` | The wordmark and fonts used to make the images. |
| `src/` | The scripts that draw every image. You don’t need to touch these. |

## The order to do things in

**Before launch (any day the week before)**
1. Confirm the handle **@zsgafrica** on Instagram, X and YouTube.
2. Film all four YouTube episodes in one afternoon (setup in `youtube/episodes.md`). Edit Episode 1 and cut a 45 to 60 second clip from it.
3. YouTube: upload the banner and profile picture, paste the channel description, and upload Episode 1 as **scheduled** for Day 3 at 12:00 with `episode-01.png` as its thumbnail.
4. X: upload the header and profile picture and paste the bio.
5. LinkedIn: upload the cover and logo, paste the tagline and About text.
6. Instagram: switch to a professional account, set the category to *Consulting agency*, and add the profile picture, bio and link. **Do not post yet.**

**Day 1 (Tuesday): Instagram goes live**
- 09:00 X: introduction post, then pin it.
- 09:00 Instagram: post 01, 02, 03.
- 12:30 Instagram: post 04, 05, 06.
- 18:30 Instagram: post 07, 08, 09. X: the essay link post.
- Captions and alt text are in `instagram/captions.md`. Post each batch in number order, a few minutes apart.

**Day 2 (Wednesday): Stories and engagement**
- Three Stories in the morning, then save them into the three highlights with the covers.
- X: the quote post at 12:00.
- Thirty minutes replying and following (details in `plan.png`).

**Day 3 (Thursday): the first conversation**
- 12:00 YouTube Episode 1 goes live (already scheduled).
- 12:30 Instagram Reel of the clip, then a Story with a link sticker.
- 13:00 X: the clip, with the YouTube link in a reply.

**Day 4 onwards:** follow the weekly rhythm in `plan.png`. Monday a material, Tuesday an idea, Wednesday a sentence, Thursday a conversation, Friday Continental Currents. Weekends off.

## Good to know

- **No selling yet.** While company registration is finalised (aiming for 31 January 2027), everything stays brand-building: no service offers, no “book a call”, and no claims about current clients or projects.
- **Instagram shows newest first.** That’s why the introduction is posted last: it lands top-left on the grid.
- **Continental Currents changes weekly.** Tile 02 shows Issue 11. If a newer issue is out by launch day, ask for the tile to be re-rendered with it. Each Friday’s tile uses the same template.
- **The sector series.** Day 1 opens Sectors 01 to 03. One new gold-foil sector card goes out each Monday after that (04 to 09), so the series completes over the following weeks.
- **Your own photography, later.** If you commission photography of real materials and places, it can be brought in alongside this system. Until then, no photos keeps the feed distinctive.
- **Changing anything** (a word, a colour, a time) is quick: ask for the change and the images are re-rendered in the same style. For reference, the command is `node src/instagram.js && node src/mockups.js && node src/plan.js`, run inside `zsg-social/`.
