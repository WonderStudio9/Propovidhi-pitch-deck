// Single source of truth for all deck copy.
// Engineers do not edit this — the founder iterates here.

export const sections = [
  { id: 'cold-open', label: 'Cold Open', n: '00' },
  { id: 'problem', label: 'The Problem', n: '01' },
  { id: 'why-now', label: 'Why Now', n: '02' },
  { id: 'insight', label: 'The Insight', n: '03' },
  { id: 'architecture', label: 'Architecture', n: '04' },
  { id: 'product', label: 'The Product', n: '05' },
  { id: 'moat', label: 'The Moat', n: '06' },
  { id: 'market', label: 'Market', n: '07' },
  { id: 'business-model', label: 'Business Model', n: '08' },
  { id: 'gtm', label: 'Go-to-Market', n: '09' },
  { id: 'team', label: 'The Team', n: '10' },
  { id: 'traction', label: 'Traction', n: '11' },
  { id: 'financials', label: 'Financials', n: '12' },
  { id: 'ask', label: 'The Ask', n: '13' },
] as const;

export const deck = {
  meta: {
    confidential: 'PROPVIDHI · CONFIDENTIAL · 2026',
    wordmark: 'Propvidhi',
    contact: {
      founder: 'FOUNDER NAME',
      email: 'founder@propvidhi.com',
      site: 'propvidhi.com',
    },
  },
  coldOpen: {
    eyebrow: 'PROPVIDHI · CONFIDENTIAL · 2026',
    headlineParts: [
      "India's largest asset class — ",
      '$650B',
      ' today, ',
      '$5.8T',
      ' by 2047 — has no transaction infrastructure.',
    ],
    sub: 'The Property Protocol begins here.',
    cue: 'SCROLL',
  },
  problem: {
    eyebrow: '01 · THE PROBLEM',
    title: "The country's largest market runs on chat apps and spreadsheets.",
    cards: [
      {
        role: 'The Buyer',
        quote: '"They told me ₹95 lakh was the \'best price.\' Six months later I learned the same unit sold for ₹84."',
        author: '— Aarav, Bangalore buyer, 2024',
        caption: '73% of Indian buyers report price uncertainty as their top anxiety.',
      },
      {
        role: 'The Partner',
        quote: '"I had the buyer ready. The builder updated inventory in Excel. I lost the deal to a WhatsApp screenshot."',
        author: '— Riya, channel partner, Mumbai',
        caption: '500,000+ partners in India. Zero shared infrastructure.',
      },
      {
        role: 'The Builder',
        quote: '"Tower B has been ₹6,200/sqft for nine months. I have no idea if that\'s right."',
        author: '— Sales Head, Tier-2 developer',
        caption: '₹4,25,000 Cr in primary residential GTV per year. Priced by gut.',
      },
    ],
    closing: 'None of this is on infrastructure.',
  },
  whyNow: {
    eyebrow: '02 · WHY NOW',
    title: 'Four forces converging for the first time.',
    forces: [
      {
        key: 'Regulatory',
        body: 'SM-REIT framework notified · March 2024 · ₹50,000 Cr addressable fractional market unlocked.',
      },
      {
        key: 'Capital Markets',
        body: "Smartworks, IndiQube, WeWork India IPO'd in 2025 · proptech public-market appetite proven.",
      },
      {
        key: 'Technology',
        body: 'Agentic AI production-grade (LangGraph + Claude Sonnet 4) · what required a team in 2023 a single Copilot does in 2026.',
      },
      {
        key: 'Distribution',
        body: '500,000+ channel partners now smartphone-first · WhatsApp Business API mature · Hindi voice search viable.',
      },
    ],
    closing: 'This window did not exist 24 months ago. It will close in 18.',
  },
  insight: {
    eyebrow: '03 · THE INSIGHT',
    headline: 'Every incumbent is structurally trapped from building this.',
    trappedSpan: 'structurally trapped',
    lines: [
      '99acres cannot score builders honestly — they pay for listings.',
      'NoBroker cannot certify brokers — it destroys their brand.',
      'Square Yards cannot become a platform — it empowers competitors.',
    ],
    pullQuote: 'The market is not under-served. It is structurally un-serveable — by anyone but us.',
  },
  architecture: {
    eyebrow: "04 · WHAT WE'RE BUILDING",
    title: 'The Property Protocol.',
    sub: 'Three platforms. One intelligence layer. Built as infrastructure.',
    pillars: [
      {
        name: 'BUYER',
        features: ['AI Copilot', 'Fair Value Certificate', 'Digital Twin'],
      },
      {
        name: 'PARTNER',
        features: ['Trust Score', 'Lead AI', 'Revenue OS'],
      },
      {
        name: 'BUILDER HUB',
        features: ['Bloomberg-level command center', 'Unit Grid', 'AI pricing'],
      },
    ],
    substrate: [
      'Knowledge Graph',
      'Propvidhi Index',
      '3 Copilots',
      '6 ML Models',
      'WhatsApp + Hindi voice native',
    ],
    closing: 'Not a marketplace. Not a brokerage. The protocol underneath both.',
  },
  product: {
    eyebrow: '05 · THE PRODUCT',
    title: 'Three platforms. Production-specified. Six-month build.',
    sub: 'Designed at engineering-handoff precision. Every screen has a creative brief. Every API has a contract.',
    stats: [
      { value: '218', label: 'Screens' },
      { value: '45+', label: 'Database tables' },
      { value: '140+', label: 'API endpoints' },
      { value: '6', label: 'Custom ML models' },
    ],
    devices: [
      {
        type: 'macbook',
        label: 'Propvidhi Hub — Unit Grid',
        caption:
          'Floor × unit matrix. Color-coded availability. Gold border = Propvidhi-verified.',
        callouts: [
          { text: 'Live demand signals per unit', side: 'left' as const },
          { text: 'Price-impact preview before any revision', side: 'right' as const },
        ],
      },
      {
        type: 'iphone',
        label: 'Buyer — Fair Value Certificate',
        caption:
          'Hedonic-regression breakdown. First platform that tells a buyer "priced 4% above fair value."',
      },
      {
        type: 'iphone',
        label: 'Partner Copilot',
        caption:
          'Drafts WhatsApp follow-ups. Schedules visits. Collects KYC. Autonomous.',
      },
    ],
  },
  moat: {
    eyebrow: '06 · THE MOAT',
    title: 'Four flywheels. Each compounds. Each takes 18 months to replicate.',
    flywheels: [
      {
        name: 'Knowledge Graph',
        nodes: ['Transaction enriches graph', 'Queries more powerful', 'Users depend on graph', 'More transactions flow'],
      },
      {
        name: 'Propvidhi Index',
        nodes: ['More cities measured', 'Index gains authority', 'Press and banks cite it', 'Data sources fight to be in it'],
      },
      {
        name: 'Trust Score',
        nodes: ['Partners optimize for score', 'Score depends on platform', 'Proprietary data', 'More accurate score'],
      },
      {
        name: 'AI Copilots',
        nodes: ['Every interaction trains model', 'Model gets sharper', 'Users use Copilot more', 'Switching cost rises'],
      },
    ],
    closing: 'These compound. The competition window is measured in months, not features.',
  },
  market: {
    eyebrow: '07 · MARKET',
    title: '₹21,000 Cr opportunity. We enter through one city.',
    layers: [
      { label: 'TAM', value: '₹21,000 Cr', usd: '$2.5B' },
      { label: 'SAM', value: '₹2,800 Cr', usd: '$340M' },
      { label: 'SOM · Year 3', value: '₹165 Cr', usd: '$20M' },
    ],
    wedge: {
      title: 'Bangalore. Six months.',
      milestones: [
        { tag: 'M1', metric: 'CP Association sponsorship live · 10 partners signed' },
        { tag: 'M2', metric: '25 partners onboarded · 5 builders live' },
        { tag: 'M3', metric: 'Hub live for 10 builders · first 10 closings' },
        { tag: 'M4', metric: 'Trust Score validated · Index Bangalore-edition published' },
        { tag: 'M5', metric: '50 partners active · 15 builders on Hub' },
        { tag: 'M6', metric: '100 closings · ₹70 Cr GTV · ₹1 Cr+ MRR' },
      ],
      kicker: '6 months. 50 partners. 15 builders. 100 transactions. ₹70 Cr GTV.',
    },
  },
  businessModel: {
    eyebrow: '08 · BUSINESS MODEL',
    title: 'Three streams at seed. Six more unlock with scale.',
    streams: [
      {
        name: 'Transaction Commission',
        body: '1.5% blended commission · Propvidhi take ~15% · effective 0.22% of GTV · scales with every deal.',
      },
      {
        name: 'Builder Hub SaaS',
        body: '₹75K/mo per builder · annual contracts · 85% renewal target · replaces 5 tools they juggle today.',
      },
      {
        name: 'Partner SaaS',
        body: '₹10K/mo for Professional + Elite tiers · 20% on paid · Copilot Premium drives upsell.',
      },
    ],
    unitEcon: {
      header: 'PER DEAL  (₹80L property, Professional partner)',
      rows: [
        { k: 'Revenue', v: '₹49,250' },
        { k: 'Cost', v: '₹10,500' },
        { k: 'Gross profit per deal', v: '₹38,750', emphasis: true },
        { k: 'Gross margin', v: '79%', gold: true },
      ],
      ltv: [
        { k: 'Buyer', v: '36×' },
        { k: 'Partner', v: '180×' },
        { k: 'Builder', v: '124×' },
      ],
    },
    footnote:
      'Six more revenue lines (Fractional, Index, Asset Mgmt, Financial Products, AI Copilot Premium, Events) unlock from Year 2.',
  },
  gtm: {
    eyebrow: '09 · GO-TO-MARKET',
    title: 'The Bangalore Playbook. Six months. Auditable.',
    months: [
      { tag: 'Month 1', body: 'CP Association sponsorship live · 10 Tier-1 partners signed · Propvidhi Academy launched.' },
      { tag: 'Month 2', body: '25 partners onboarded · 5 builders signed (LOIs converted) · 50 buyer signups.' },
      { tag: 'Month 3', body: 'Hub live for 10 builders · 50-partner cohort active · first 10 transactions closed.' },
      { tag: 'Month 4', body: 'Trust Score validated · Propvidhi Index Bangalore-edition published · 30 transactions cumulative.' },
      { tag: 'Month 5', body: '50 partners active · 15 builders live on Hub · 60 transactions cumulative.' },
      { tag: 'Month 6', body: '100 transactions closed · ₹70 Cr GTV · ₹1 Cr+ MRR · Series A trigger metrics hit.' },
    ],
    closing: 'Cost: ₹17.5L acquisition (3 channels). Outcome: Series A.',
  },
  team: {
    eyebrow: '10 · THE TEAM',
    title: 'Why this founder. Why now.',
    founder: {
      name: 'FOUNDER NAME',
      role: 'Founder & CEO · Propvidhi',
      paragraphs: [
        'The earned secret: ten years inside Indian real estate transactions — watched ₹100 Cr+ in deals slip through chat-app cracks. Knows the partner-builder-buyer triangle from every seat at the table.',
        'Prior execution: shipped [specific hard thing] at scale. Built and led a [team/product] that proved this founder ships under pressure. Track record of taking architecture from spec to production.',
        'Will not quit: this is personal infrastructure for a generation. The Propvidhi Index alone will be cited in the Indian financial press for the next decade. That is the legacy on the line.',
      ],
    },
    advisors: [
      { name: 'Advisor One', from: 'Sequoia' },
      { name: 'Advisor Two', from: 'Anarock' },
      { name: 'Advisor Three', from: 'HDFC' },
      { name: 'Advisor Four', from: 'PropShare' },
    ],
  },
  traction: {
    eyebrow: '11 · TRACTION',
    title: 'Pre-launch. Pre-revenue. Already committed.',
    tiles: [
      { value: 8, label: 'Builder LOIs signed (Bangalore)' },
      { value: 47, label: 'Partners on waitlist' },
      { value: 218, label: 'Screens pre-architected' },
      { value: 0, prefix: '₹', label: 'Raised so far (this is the round)' },
    ],
    closing:
      'The product is specified to engineering-handoff precision. We are not asking you to fund discovery.',
    builders: ['Prestige', 'Brigade', 'Sobha', 'Puravankara', 'Salarpuria Sattva', 'Embassy', 'Godrej Properties', 'Shriram Properties'],
  },
  financials: {
    eyebrow: '12 · FINANCIALS',
    title: 'Three checkpoints. Audited assumptions.',
    checkpoints: [
      {
        year: 'YEAR 1',
        rows: [
          { k: 'Cities', v: '1' },
          { k: 'Transactions', v: '100' },
          { k: 'Revenue', v: '₹1.1 Cr' },
          { k: 'EBITDA', v: '-₹9.9 Cr' },
        ],
      },
      {
        year: 'YEAR 3',
        rows: [
          { k: 'Cities', v: '10' },
          { k: 'Transactions', v: '5,000' },
          { k: 'Revenue', v: '₹165 Cr' },
          { k: 'EBITDA', v: '₹22 Cr' },
        ],
      },
      {
        year: 'YEAR 5',
        rows: [
          { k: 'Cities', v: '30+' },
          { k: 'Transactions', v: '40,000' },
          { k: 'Revenue', v: '₹1,032 Cr', kinetic: true },
          { k: 'EBITDA', v: '₹472 Cr' },
        ],
      },
    ],
    sparkline: [1.1, 26, 165, 450, 1032],
    breakeven: { x: 0.45, label: 'Breakeven · Month 26' },
    footnote:
      'Full model + sensitivity analysis in data room. Y5 stress-tested against 50% volume cut, fractional delay, and 3-city-only scenarios — all paths reach profitability.',
  },
  ask: {
    eyebrow: '13 · THE ASK',
    headline: '₹20 Cr. 18 months. To Series A.',
    use: [
      { label: 'Product & Engineering', pct: 40 },
      { label: 'Pilot City Ops', pct: 25 },
      { label: 'Partner & Builder Acquisition', pct: 20 },
      { label: 'Legal & Compliance', pct: 15 },
    ],
    triggers: ['100 transactions closed', '₹1 Cr+ MRR', '50 partners, 15 builders live'],
    closing:
      "You are not investing in a proptech company. You are investing in the protocol layer for India's $5.8T real estate decade.",
    ctas: {
      primary: 'Schedule a partner meeting',
      secondary: 'Open the data room',
    },
  },
} as const;
