# Zambezi Strategy Group: document templates

Three Word templates for everything ZSG sends out. Each one comes with a PDF preview.

| File | Use it for |
|---|---|
| `ZSG-Letterhead.docx` | Letters, cover letters, introductions, formal replies |
| `ZSG-Proposal-Report.docx` | Proposals, reports, capability documents (cover page plus numbered sections) |
| `ZSG-Briefing-Note.docx` | Short notes for clients, partners or officials (one or two pages) |

## How to use
1. Open the `.docx` in Word, then save a copy under the new document's name.
2. Replace every `[bracketed]` placeholder. Delete any section you don't need.
3. Use Word's built-in styles (Heading 1, Heading 2, Heading 3, List) rather than formatting text by hand. That keeps every document consistent.
4. To send it, choose **File > Save As > PDF**. Always send PDFs to clients, never the editable Word file.

## House rules
- **Font:** Times New Roman throughout. Body text is 11 pt; Heading 1 is 18 pt, in navy.
- **Colours:** navy `#141B2D` for headings, gold `#B08D57` for numbers, rules and small labels, grey `#6B7180` for secondary text. Use no other colours.
- **Logo:** the ZSG monogram goes on letter and cover pages; the wordmark goes in running headers. Don't stretch, recolour or move the logo.
- **Page:** A4, with 2.3 cm side margins. Don't change the margins to make text fit; cut words instead.
- **File names:** `ZSG_<Client>_<Document>_<YYYY-MM-DD>.pdf`, for example `ZSG_Acme-Lodges_Proposal_2027-01-15.pdf`.
- **Footer:** keep the legal line (trading name, Silobela Group Ltd, registered office) on every letter and cover page.

## Rebuilding
`node build.js` regenerates the three `.docx` files from `build.js` (needs the `docx` npm package). Logo files are in `assets/`.
