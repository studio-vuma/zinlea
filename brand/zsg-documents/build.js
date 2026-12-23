// Zambezi Strategy Group: document templates (letterhead, proposal/report, briefing note)
// Run: node build.js  -> writes ZSG-*.docx next to this file.
const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Header, Footer, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, PageNumber,
  PositionalTab, PositionalTabAlignment, PositionalTabRelativeTo, PositionalTabLeader,
  LevelFormat, PageBreak, LineRuleType, TabStopType, Tab, HeadingLevel, TableLayoutType, VerticalAlign,
} = require('docx');

const DIR = __dirname;
const A = (f) => fs.readFileSync(path.join(DIR, 'assets', f));
const MONO = A('zsg-monogram.png');      // 726 x 288
const WORD = A('zsg-wordmark-navy.png'); // 1397 x 65

const FONT = 'Times New Roman';
const NAVY = '141B2D', GOLD = 'B08D57', INK = '2A2E37', MUTED = '6B7180', LINE = 'D9D4CA', CREAM = 'F6F3EE';

// A4, 2.3 cm side margins
const PAGE = { size: { width: 11906, height: 16838 }, margin: { top: 1640, bottom: 1300, left: 1304, right: 1304, header: 620, footer: 560 } };
const CW = 11906 - 1304 * 2; // content width (DXA)

const LEGAL = 'Zambezi Strategy Group is a trading name of Silobela Group Ltd, registered in England and Wales (company number pending registration). Registered office: 124\u2013128 City Road, London, EC1V 2NX.';

// ---------- primitives ----------
const r = (text, o = {}) => new TextRun({ text, font: FONT, ...o });
const P = (children, o = {}) => new Paragraph({ children: typeof children === 'string' ? [r(children)] : children, ...o });
const kicker = (text, o = {}) => P([r(text.toUpperCase(), { color: GOLD, size: 17, characterSpacing: 40 })], { spacing: { before: 0, after: 120 }, ...o });
const rule = (color = GOLD, size = 6, after = 240) => new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size, color, space: 1 } }, spacing: { after } });
const spacer = (twips) => new Paragraph({ spacing: { before: twips, after: 0 }, children: [] });
const bullet = (text, level = 0) => P([r(text)], { numbering: { reference: 'zsg-bullets', level } });
const numbered = (text) => P([r(text)], { numbering: { reference: 'zsg-numbers', level: 0 } });
const h1 = (num, text) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [r(num + '\u2003', { color: GOLD }), r(text)] });
const h2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [r(text)] });
const callout = (text) => new Paragraph({
  children: [r(text, { size: 28, color: NAVY })],
  border: { left: { style: BorderStyle.SINGLE, size: 18, color: GOLD, space: 14 } },
  shading: { type: ShadingType.CLEAR, color: 'auto', fill: CREAM },
  indent: { left: 300, right: 300 }, spacing: { before: 240, after: 280, line: 320, lineRule: LineRuleType.AUTO },
});

const NONE = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE };

// Ruled data table: gold label header, hairline rows, no vertical lines
function dataTable(cols, rows, { total = false } = {}) {
  const widths = cols.map((c) => Math.round(CW * c.w));
  widths[widths.length - 1] = CW - widths.slice(0, -1).reduce((a, b) => a + b, 0);
  const cell = (text, i, { head = false, bold = false } = {}) => new TableCell({
    width: { size: widths[i], type: WidthType.DXA },
    margins: { top: 110, bottom: 110, left: i === 0 ? 0 : 140, right: 140 },
    borders: {
      top: NONE, left: NONE, right: NONE,
      bottom: { style: BorderStyle.SINGLE, size: head ? 8 : 4, color: head ? NAVY : LINE },
    },
    verticalAlign: VerticalAlign.TOP,
    children: [P([head
      ? r(text.toUpperCase(), { color: GOLD, size: 16, characterSpacing: 30 })
      : r(text, { bold, color: bold ? NAVY : INK, size: 21 })], { spacing: { after: 0, line: 264, lineRule: LineRuleType.AUTO }, alignment: cols[i].right ? AlignmentType.RIGHT : AlignmentType.LEFT })],
  });
  return new Table({
    width: { size: CW, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED,
    borders: noBorders,
    rows: [
      new TableRow({ tableHeader: true, children: cols.map((c, i) => cell(c.t, i, { head: true })) }),
      ...rows.map((row, ri) => new TableRow({ cantSplit: true, children: row.map((t, i) => cell(t, i, { bold: (total && ri === rows.length - 1) || (i === 0 && cols[0].bold) })) })),
    ],
  });
}

// Label / value table (cover meta, briefing-note header)
function metaTable(pairs, labelW = 0.26) {
  const w1 = Math.round(CW * labelW), w2 = CW - w1;
  return new Table({
    width: { size: CW, type: WidthType.DXA }, columnWidths: [w1, w2], layout: TableLayoutType.FIXED, borders: noBorders,
    rows: pairs.map(([k, v]) => new TableRow({ children: [
      new TableCell({ width: { size: w1, type: WidthType.DXA }, margins: { top: 100, bottom: 100, left: 0, right: 120 }, borders: { top: NONE, left: NONE, right: NONE, bottom: { style: BorderStyle.SINGLE, size: 4, color: LINE } },
        children: [P([r(k.toUpperCase(), { color: MUTED, size: 16, characterSpacing: 30 })], { spacing: { after: 0 } })] }),
      new TableCell({ width: { size: w2, type: WidthType.DXA }, margins: { top: 100, bottom: 100, left: 120, right: 0 }, borders: { top: NONE, left: NONE, right: NONE, bottom: { style: BorderStyle.SINGLE, size: 4, color: LINE } },
        children: [P([r(v, { color: NAVY, size: 22 })], { spacing: { after: 0 } })] }),
    ] })),
  });
}

// ---------- headers / footers ----------
const tabRight = (leader) => new PositionalTab({ alignment: PositionalTabAlignment.RIGHT, relativeTo: PositionalTabRelativeTo.MARGIN, leader: leader || PositionalTabLeader.NONE });

function runningHeader(label) {
  return new Header({ children: [new Paragraph({
    style: 'ZSGRunning', tabStops: [{ type: TabStopType.RIGHT, position: CW }],
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: GOLD, space: 8 } },
    children: [
      new ImageRun({ type: 'png', data: WORD, transformation: { width: 186, height: 9 } }),
      r('', { children: [new Tab()] }),
      r(label.toUpperCase(), { color: MUTED, size: 15, characterSpacing: 30 }),
    ],
  })] });
}
function runningFooter(left) {
  return new Footer({ children: [new Paragraph({
    style: 'ZSGRunning', tabStops: [{ type: TabStopType.RIGHT, position: CW }],
    border: { top: { style: BorderStyle.SINGLE, size: 4, color: LINE, space: 8 } },
    children: [
      r(left, { color: MUTED, size: 16 }),
      r('', { children: [new Tab()] }),
      r('', { color: MUTED, size: 16, children: ['Page ', PageNumber.CURRENT, ' of ', PageNumber.TOTAL_PAGES] }),
    ],
  })] });
}
const legalFooter = () => new Footer({ children: [
  new Paragraph({ border: { top: { style: BorderStyle.SINGLE, size: 4, color: LINE, space: 8 } }, alignment: AlignmentType.CENTER, spacing: { after: 40 },
    children: [r('zambezistrategy.com', { color: NAVY, size: 16 }), r('\u2003\u00B7\u2003office@zambezistrategy.com\u2003\u00B7\u2003strategy@zambezistrategy.com', { color: MUTED, size: 16 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, children: [r(LEGAL, { color: MUTED, size: 14 })] }),
] });

// Letterhead first-page header: monogram left, address block right
function letterheadHeader() {
  const w1 = Math.round(CW * 0.5), w2 = CW - w1;
  const right = (t, o = {}) => P([r(t, { color: MUTED, size: 16, ...o })], { alignment: AlignmentType.RIGHT, spacing: { after: 0, line: 250, lineRule: LineRuleType.AUTO } });
  return new Header({ children: [
    new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: [w1, w2], layout: TableLayoutType.FIXED, borders: noBorders, rows: [new TableRow({ children: [
      new TableCell({ width: { size: w1, type: WidthType.DXA }, borders: noBorders, verticalAlign: VerticalAlign.BOTTOM, margins: { left: 0, right: 0, top: 0, bottom: 0 },
        children: [P([new ImageRun({ type: 'png', data: MONO, transformation: { width: 116, height: 46 } })], { spacing: { after: 60, line: 240, lineRule: LineRuleType.AUTO } }),
                   P([new ImageRun({ type: 'png', data: WORD, transformation: { width: 210, height: 10 } })], { spacing: { after: 0 } })] }),
      new TableCell({ width: { size: w2, type: WidthType.DXA }, borders: noBorders, verticalAlign: VerticalAlign.BOTTOM, margins: { left: 0, right: 0, top: 0, bottom: 0 },
        children: [right('124\u2013128 City Road'), right('London EC1V 2NX'), right('United Kingdom'), right('office@zambezistrategy.com'), right('zambezistrategy.com', { color: NAVY })] }),
    ] })] }),
    new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD, space: 1 } }, spacing: { before: 140, after: 0 } }),
  ] });
}

// ---------- shared document config ----------
function makeDoc(title, sections) {
  return new Document({
    creator: 'Zambezi Strategy Group', title, description: 'Zambezi Strategy Group document template',
    styles: {
      default: { document: { run: { font: FONT, size: 22, color: INK }, paragraph: { spacing: { after: 160, line: 288, lineRule: LineRuleType.AUTO } } } },
      paragraphStyles: [
        { id: 'ZSGRunning', name: 'ZSG Header Footer', basedOn: 'Normal', run: { font: FONT, size: 16, color: MUTED }, paragraph: { spacing: { after: 0, line: 240, lineRule: LineRuleType.AUTO } } },
        { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: FONT, size: 64, color: NAVY }, paragraph: { spacing: { before: 0, after: 200, line: 240, lineRule: LineRuleType.AUTO }, keepNext: true } },
        { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 36, color: NAVY }, paragraph: { spacing: { before: 480, after: 180, line: 260, lineRule: LineRuleType.AUTO }, keepNext: true, keepLines: true, outlineLevel: 0 } },
        { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 25, bold: true, color: NAVY }, paragraph: { spacing: { before: 300, after: 100 }, keepNext: true, keepLines: true, outlineLevel: 1 } },
        { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 17, color: GOLD, characterSpacing: 40, allCaps: true }, paragraph: { spacing: { before: 240, after: 80 }, keepNext: true, outlineLevel: 2 } },
      ],
    },
    numbering: { config: [
      { reference: 'zsg-bullets', levels: [
        { level: 0, format: LevelFormat.BULLET, text: '\u2022', alignment: AlignmentType.LEFT, style: { run: { color: GOLD }, paragraph: { indent: { left: 400, hanging: 280 }, spacing: { after: 80 } } } },
        { level: 1, format: LevelFormat.BULLET, text: '\u2013', alignment: AlignmentType.LEFT, style: { run: { color: GOLD }, paragraph: { indent: { left: 800, hanging: 280 }, spacing: { after: 60 } } } },
      ] },
      { reference: 'zsg-numbers', levels: [
        { level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { run: { color: GOLD }, paragraph: { indent: { left: 400, hanging: 360 }, spacing: { after: 80 } } } },
      ] },
    ] },
    sections,
  });
}

// =====================================================================
// 1. LETTERHEAD
// =====================================================================
function letter() {
  const L = (t, o = {}) => P([r(t, o)], { spacing: { after: 0, line: 276, lineRule: LineRuleType.AUTO } });
  return makeDoc('Zambezi Strategy Group: Letterhead', [{
    properties: { page: PAGE, titlePage: true },
    headers: { first: letterheadHeader(), default: runningHeader('Correspondence') },
    footers: { first: legalFooter(), default: runningFooter('Zambezi Strategy Group') },
    children: [
      spacer(200),
      P([r('[Date, e.g. 23 December 2026]', { color: INK })], { alignment: AlignmentType.RIGHT, spacing: { after: 360 } }),
      L('[Recipient name]', { color: NAVY }), L('[Job title]'), L('[Organisation]'), L('[Address line 1]'), L('[City and postcode]'), L('[Country]'),
      spacer(360),
      P([r('Our ref: ', { color: MUTED, size: 18 }), r('[ZSG-YYYY-000]', { size: 18 }), r('\u2003\u2003Your ref: ', { color: MUTED, size: 18 }), r('[if any]', { size: 18 })], { spacing: { after: 300 } }),
      P('Dear [Name],', { spacing: { after: 220 } }),
      P([r('[Subject of the letter in one line]', { bold: true, color: NAVY })], { spacing: { after: 220 } }),
      P('[Open with the purpose of the letter in one or two sentences. Say why you are writing and what you would like the reader to do.]'),
      P('[Use the middle paragraphs for the substance: context, what Zambezi Strategy Group proposes, and why it matters to the reader. Keep paragraphs short. Body text is Times New Roman 11 pt; do not change the font or margins.]'),
      P('[Close with a clear next step, such as a call, a meeting or a reply by a given date.]'),
      spacer(120),
      P('Yours sincerely,', { spacing: { after: 900 } }),
      L('Zinzile Vuma', { color: NAVY, size: 24 }),
      L('Founder', { color: MUTED }),
      L('Zambezi Strategy Group', { color: MUTED }),
      L('strategy@zambezistrategy.com', { color: MUTED }),
    ],
  }]);
}

// =====================================================================
// 2. PROPOSAL / REPORT
// =====================================================================
function proposal() {
  const cover = [
    P([new ImageRun({ type: 'png', data: MONO, transformation: { width: 150, height: 60 } })], { spacing: { after: 0, line: 240, lineRule: LineRuleType.AUTO } }),
    spacer(2600),
    kicker('Proposal'),
    new Paragraph({ style: 'Title', children: [r('[Engagement title]')] }),
    P([r('[One line describing the outcome, e.g. Positioning a Zambian safari lodge to compete with the world\u2019s leading luxury properties]', { size: 28, color: MUTED })], { spacing: { after: 360, line: 320, lineRule: LineRuleType.AUTO } }),
    rule(GOLD, 6, 360),
    metaTable([['Prepared for', '[Client organisation]'], ['Attention', '[Name, job title]'], ['Prepared by', 'Zambezi Strategy Group'], ['Date', '[Day Month Year]'], ['Reference', '[ZSG-YYYY-000]']]),
    spacer(2200),
    P([r('CONFIDENTIAL', { color: GOLD, size: 15, characterSpacing: 40 })], { spacing: { after: 60 } }),
    P([r('Prepared for the named recipient only. Not to be shared without the written consent of Zambezi Strategy Group.', { color: MUTED, size: 17 })], { spacing: { after: 120 } }),
    P([r(LEGAL, { color: MUTED, size: 15 })]),
    P([new PageBreak()]),
  ];
  const body = [
    h1('01', 'Executive summary'),
    P('[Three to five sentences. State the client\u2019s ambition, the core opportunity we see, what we propose and the result the client can expect. A busy reader should be able to stop here and know what we recommend.]'),
    callout('[One sentence that captures the opportunity, e.g. \u201CThe experience is already world-class. The positioning, pricing and partnerships have not caught up.\u201D]'),

    h1('02', 'Our understanding'),
    h2('Where you are today'),
    P('[Summarise the situation in the client\u2019s own terms: the asset, the market, and what has prompted this conversation.]'),
    h2('What you want to achieve'),
    bullet('[Objective one, written as an outcome]'),
    bullet('[Objective two]'),
    bullet('[Objective three]'),
    h2('What stands in the way'),
    P('[The two or three real constraints: perception, pricing, access, evidence, partnerships, skills.]'),

    h1('03', 'Our approach'),
    P('We apply the ZSG Positioning Model\u2122, our five-stage method for turning exceptional assets into lasting recognition and premium value. [Adapt each stage to this engagement.]'),
    dataTable([{ t: 'Stage', w: 0.22, bold: true }, { t: 'Purpose', w: 0.34 }, { t: 'In this engagement', w: 0.44 }], [
      ['01  Identify', 'Discover what is genuinely exceptional.', '[What we will examine]'],
      ['02  Position', 'Define how the market should understand it.', '[Positioning work]'],
      ['03  Validate', 'Build confidence through evidence.', '[Research, benchmarks, proof points]'],
      ['04  Connect', 'Introduce the right people to the right opportunity.', '[Partners, buyers, investors]'],
      ['05  Realise Value', 'Recognition becomes commercial advantage.', '[Pricing, revenue or investment outcome]'],
    ]),
    spacer(120),

    h1('04', 'Scope and deliverables'),
    dataTable([{ t: 'Deliverable', w: 0.3, bold: true }, { t: 'Description', w: 0.5 }, { t: 'Timing', w: 0.2 }], [
      ['[Deliverable]', '[What the client receives and in what form]', '[Week 2]'],
      ['[Deliverable]', '[Description]', '[Week 5]'],
      ['[Deliverable]', '[Description]', '[Week 8]'],
    ]),
    h3('Out of scope'),
    P('[List anything the client might assume is included but is not.]'),

    h1('05', 'Timeline'),
    dataTable([{ t: 'Phase', w: 0.34, bold: true }, { t: 'Weeks', w: 0.16 }, { t: 'Key output', w: 0.5 }], [
      ['Phase 1: [Name]', '[1\u20132]', '[Output]'],
      ['Phase 2: [Name]', '[3\u20135]', '[Output]'],
      ['Phase 3: [Name]', '[6\u20138]', '[Output]'],
    ]),

    h1('06', 'Investment'),
    dataTable([{ t: 'Item', w: 0.7 }, { t: 'Fee (GBP)', w: 0.3, right: true }], [
      ['[Phase 1: Name]', '[0,000]'],
      ['[Phase 2: Name]', '[0,000]'],
      ['[Phase 3: Name]', '[0,000]'],
      ['Total', '[00,000]'],
    ], { total: true }),
    P([r('[State whether fees include VAT, how expenses are handled, and the payment schedule. State how long this proposal remains valid.]', { color: MUTED, size: 19 })], { spacing: { before: 160 } }),

    h1('07', 'About Zambezi Strategy Group'),
    P('Zambezi Strategy Group is a London-based strategy consultancy for luxury hotels, premium brands and resource-rich nations, positioning Africa\u2019s assets to be valued like the world\u2019s best.'),
    P('We work with four groups of clients: luxury hotels and hospitality groups; governments building economies beyond a single resource; premium African brands and producers; and investors and corporations entering Africa. The firm is founder-led by Zinzile Vuma and works with specialist consultants across the continent.'),
    callout('Africa has always had the assets. The question is who writes the brief.'),

    h1('08', 'Next steps'),
    numbered('[Confirm scope and timing]'),
    numbered('[Sign the engagement letter]'),
    numbered('[Kick-off meeting on (date)]'),
    spacer(200),
    rule(LINE, 4, 200),
    P([r('Zinzile Vuma', { color: NAVY, size: 24 })], { spacing: { after: 0 } }),
    P([r('Founder, Zambezi Strategy Group', { color: MUTED })], { spacing: { after: 0 } }),
    P([r('strategy@zambezistrategy.com\u2003\u00B7\u2003zambezistrategy.com', { color: MUTED })]),
  ];
  return makeDoc('Zambezi Strategy Group: Proposal and Report', [{
    properties: { page: PAGE, titlePage: true },
    headers: { first: new Header({ children: [P('')] }), default: runningHeader('[Proposal title] \u00B7 Confidential') },
    footers: { first: new Footer({ children: [P('')] }), default: runningFooter('Zambezi Strategy Group') },
    children: [...cover, ...body],
  }]);
}
const h3 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [r(text)] });

// =====================================================================
// 3. BRIEFING NOTE
// =====================================================================
function brief() {
  return makeDoc('Zambezi Strategy Group: Briefing Note', [{
    properties: { page: PAGE },
    headers: { default: runningHeader('Briefing note') },
    footers: { default: runningFooter('Zambezi Strategy Group \u00B7 Confidential') },
    children: [
      kicker('Briefing note', { spacing: { before: 120, after: 120 } }),
      new Paragraph({ style: 'Title', children: [r('[Subject of the note]', { size: 52 })] }),
      rule(GOLD, 6, 200),
      metaTable([['To', '[Name, organisation]'], ['From', 'Zinzile Vuma, Zambezi Strategy Group'], ['Date', '[Day Month Year]'], ['Classification', '[Confidential / For discussion]']], 0.22),
      h3('Summary'),
      bullet('[The single most important point]'),
      bullet('[Second point]'),
      bullet('[What we recommend]'),
      h3('Context'),
      P('[Two short paragraphs on the background the reader needs.]'),
      h3('Analysis'),
      P('[The evidence and what it means. Use a table if comparing options.]'),
      dataTable([{ t: 'Option', w: 0.28, bold: true }, { t: 'Benefit', w: 0.36 }, { t: 'Risk', w: 0.36 }], [
        ['[Option A]', '[Benefit]', '[Risk]'],
        ['[Option B]', '[Benefit]', '[Risk]'],
      ]),
      h3('Recommendation'),
      callout('[One sentence: what we recommend and why.]'),
      h3('Next steps'),
      numbered('[Action, owner, date]'),
      numbered('[Action, owner, date]'),
    ],
  }]);
}

(async () => {
  for (const [name, doc] of [['ZSG-Letterhead', letter()], ['ZSG-Proposal-Report', proposal()], ['ZSG-Briefing-Note', brief()]]) {
    fs.writeFileSync(path.join(DIR, name + '.docx'), await Packer.toBuffer(doc));
    console.log('wrote', name + '.docx');
  }
})();
