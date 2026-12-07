// Single source of truth for the site's facts. The HTML pages, the markdown
// twins (/index.md etc.), llms.txt and the JSON-LD all read from here, so a
// human and an agent always get the same answer.

export const site = {
  name: "Intersect",
  url: "https://buildintersect.com",
  tagline: "We redesign how work gets done, then build the AI that runs it.",
  // What Google shows under the homepage title: one plain sentence, under 160 characters.
  metaTitle: "AI Transformation Firm, Coimbatore",
  metaDescription:
    "We redesign how sales, operations and finance run, then build the AI that does the routine work, on the software you already use.",
  description:
    "Intersect is an AI transformation firm. We work with leadership teams to redesign how work moves across sales, operations, finance and customer service, then build the AI systems that run it on the software they already use. Our work spans large enterprises and founder-led companies, in India first.",
  location: {
    city: "Coimbatore",
    region: "Tamil Nadu",
    country: "IN",
    countryName: "India",
    geo: { latitude: 11.0168, longitude: 76.9558 },
  },
  areaServed: ["India", "Worldwide"],
  email: "hello@buildintersect.com",
  hiringEmail: "hiring@buildintersect.com",
  linkedin: "https://www.linkedin.com/in/ajay-rajnikanth/",
  github: "https://github.com/raikan10",
  updated: "2026-12-02",
};

// The hero types these out one at a time after "AI transformation for".
// The first one is what renders without JavaScript. Keep the mix even: enterprises and founder-led.
export const heroPhrases = [
  "enterprises.",
  "founder-led companies.",
  "promoter-led companies.",
  "family businesses.",
  "operations teams.",
  "the Nifty 500.",
  "India Inc.",
];

export const founder = {
  name: "Ajay Rajnikanth",
  role: "Founder",
  summary:
    "Software engineer, operator and IESE MBA. He has worked inside large organisations and runs IT and operations across his family's group of businesses in distribution, retail, services and textiles. He founded Intersect to do for other companies what he had to do for his own: fix how the work moves, then build the AI that runs it.",
  background: [
    "Computer and Data Engineering, City University of Hong Kong (First Class Honours)",
    "MBA, IESE Business School",
    "Earlier work at Capgemini, Crypto.com and in Apple distribution",
    "Today: head of IT and operations across the family group, and builder of AI systems for clients in India, the UK and Europe",
  ],
};

// Results under the hero. Each links to the case study that backs it.
// Shown on the home page, in llms.txt and in /index.md.
export const proof = [
  { value: "6% → 30%", label: "Lead-to-sale conversion for a smartphone distributor", work: "voice-lead-qualification" },
  { value: "₹16 lakh", label: "A year of claims work automated at a retail chain", work: "brand-claims-automation" },
  { value: "1,100+ hours", label: "A year saved on daily device checks at a distributor", work: "activation-check-runner" },
  { value: "₹13 lakh", label: "In new bookings for a dental practice (£12,000)", work: "dental-ai-receptionist" },
];

// The belief the home page opens its argument with, and what we are against.
export const thesis = {
  line: "Every Indian company will run on AI. The first to get there will be the ones that fixed how their work moves.",
  against: "Not a 200-slide strategy. Not a chatbot added on top of a broken process. Working systems, on the software you already run, measured in rupees.",
};

// Three principles, shown large on the home page.
export const pillars = [
  { name: "In the room", body: "Our forward deployed engineers sit with the people who do the work, at the sales desk, the accounts team and the store counter, and build from there." },
  { name: "On what you have", body: "Tally, your ERP, WhatsApp and the sheets you already run. Nothing gets replaced unless it has to be." },
  { name: "Measured in rupees", body: "Every engagement starts with a number agreed up front and ends with that number checked, the way our case studies show it." },
];

// Case studies featured on the home page, in order.
export const featured = ["voice-lead-qualification", "brand-claims-automation", "tally-credit-control"];

// How we work, as short rules. Shown as a wall on /approach/.
export const rules = [
  "Fix the work before the software.",
  "Sit where the work happens.",
  "Automate the standard. Route the exceptions.",
  "Write the rules down.",
  "Build on what is already there.",
  "Every result is a number.",
  "Show how the number was worked out.",
  "Ship in weeks, not quarters.",
  "Stay until it is used.",
  "Say when not to build.",
  "Fixed price, agreed up front. We do not sell hours.",
  "Your data stays yours.",
  "The person you meet does the work.",
  "One problem first. Then the next.",
];

// Who we work with. Half enterprise, half founder-led.
export const people = [
  {
    id: "enterprises",
    name: "Large enterprises",
    line: "Many AI pilots. Little change in how the work gets done.",
    body: "The tools, budgets and vendors are in place. What is usually missing is a redesign of the workflow those tools sit in, and someone accountable for adoption across functions and sites.",
  },
  {
    id: "promoter-groups",
    name: "Promoter-led groups",
    line: "Several businesses, one leadership team, numbers that do not line up.",
    body: "Each company runs its own systems and its own way of working. We give the group one view of performance and a common way of putting AI to work.",
  },
  {
    id: "founder-led",
    name: "Founder-led companies",
    line: "The business has grown faster than its processes.",
    body: "Decisions and exceptions still route through a few people. We write down how the work moves, automate what is standard, and free leadership time for what is not.",
  },
  {
    id: "investors",
    name: "Boards and investors",
    line: "AI needs to show up in the numbers, not in the presentation.",
    body: "We help boards, family offices and investors decide where AI should go first in a portfolio company, and what it should be worth.",
  },
];

// What it looks like from inside. Shown as plain statements on the home page.
export const symptoms = [
  "Customers and dealers wait on answers the system already has.",
  "Month-end numbers arrive after the decisions they were meant to inform.",
  "The same transaction is entered into three systems.",
  "Critical know-how sits with a handful of long-serving people.",
  "The ERP was implemented. The workarounds stayed.",
  "Everyone uses AI tools. Productivity has not moved.",
];

export const principles = [
  {
    id: "messy-processes",
    title: "Most problems are messy processes, not a lack of intelligence.",
    body: "Before anything gets built, we map how the work actually moves today: who asks, who answers, where it waits, and where it gets re-typed. The fix is usually in that map.",
  },
  {
    id: "standard-vs-exceptions",
    title: "Automate what is completely standard. People handle the exceptions.",
    body: "The boundary between the two is written down, so the system cannot quietly produce wrong output. When a case falls outside the rules, it goes to a person with the context attached.",
  },
  {
    id: "removes-steps",
    title: "AI is worth it when it removes steps.",
    body: "Adding a chatbot on top of a broken process adds a step. We measure success in steps removed, hours returned and errors avoided, not in features shipped.",
  },
  {
    id: "adoption",
    title: "Adoption is most of the work.",
    body: "Companies that get value from AI spend more on changing how people work than on the technology. We budget for that from the start and stay through the rollout.",
  },
  {
    id: "fixed-scope",
    title: "Fixed scope over open-ended retainers.",
    body: "Clients would rather pay once to get something done than pay forever. Each engagement has a defined output, a price and a payback case you can check.",
  },
  {
    id: "when-not-to-build",
    title: "We will tell you when not to build.",
    body: "Sometimes the right answer is a spreadsheet, a policy change or a specialist vendor. Saying so early is cheaper for everyone.",
  },
];

// The method. Shown on the home page and the approach page.
export const method = [
  { name: "Listen", body: "We sit with the people who do the work, not just the people who manage it. Half a day in the room beats a month of questionnaires." },
  { name: "Separate", body: "We split the work into what is completely standard and what needs judgement, and write that boundary down." },
  { name: "Anchor", body: "We build on Tally, the ERP, WhatsApp and the sheets you already run. Nothing gets replaced unless it has to be." },
  { name: "Prove", body: "One process, one team, a few weeks, and a number you agreed on before we started." },
  { name: "Scale", body: "Only then do we take it to the next function, the next site or the next business unit." },
];

export const services = [
  {
    id: "ai-readiness-assessment",
    name: "AI readiness assessment",
    short: "Find out where AI will pay off in your business, and where it will not.",
    duration: "Half a day, on site or on a call",
    price: "No fee for the first one",
    summary:
      "We pick one part of the business that eats the most hours, sit with the person who owns it, and take it apart properly.",
    outputs: [
      "A map of how the work runs today, including the waits and the re-work",
      "Which steps are standard enough to automate, and which need a person",
      "A costed plan with the payback stated, which you keep whether or not you hire us",
    ],
  },
  {
    id: "ai-automation",
    name: "AI automation",
    short: "Take the manual steps out of sales, operations and finance, so people stop re-typing and chasing.",
    duration: "2 to 8 weeks",
    price: "Fixed price, agreed up front",
    summary:
      "We build from the plan and connect it to the systems you already run. Standard work gets done without anyone touching it, and the exceptions reach the right person with the context attached.",
    outputs: [
      "Working software connected to the systems you already run, with nothing to replace",
      "Written rules for what is automated and what goes to a person",
      "A run-book your team can operate, plus a short handover period",
    ],
  },
  {
    id: "ai-reporting",
    name: "AI reporting and company knowledge base",
    short: "Leadership gets the numbers before the decision, not after it, and the know-how stops living in a few heads.",
    duration: "4 to 10 weeks, then light upkeep",
    price: "Fixed setup, small monthly maintenance",
    summary:
      "Sales, purchase and finance numbers you can drill into, plus a written knowledge base of how the business runs, so leadership stops waiting on reports.",
    outputs: [
      "A reporting layer over sales, purchase and finance, with drill-downs people actually use",
      "Answers to questions about your own business in plain language, including on a phone",
      "A written record of how the business runs, kept current automatically",
    ],
  },
  {
    id: "ai-advisory",
    name: "AI advisory for leadership teams, boards and investors",
    short: "Decide where AI pays off first, which vendors to trust, and how to organise the team around it.",
    duration: "Monthly",
    price: "Monthly fee",
    summary:
      "For leadership teams, boards, family councils and investors deciding where AI fits, which vendors to trust, and how to organise the team around it.",
    outputs: [
      "Where AI should and should not go in the business, in priority order",
      "Build, buy or partner calls on specific vendors",
      "How to structure roles and reviews so the team gets better, not just faster",
    ],
  },
];

export const industries = [
  {
    id: "distribution",
    name: "Distributors and wholesalers",
    pain: "Dealers waiting on price and stock answers, collections that slip past 45 days, and targets nobody can see until the month is over.",
    firstProjects: ["Faster, more consistent replies to dealer queries", "Overdue payments flagged while they can still be collected", "Targets and incentives tracked daily without manual reports"],
    insight: "ai-for-distributors",
  },
  {
    id: "retail",
    name: "Retail chains",
    pain: "Systems that do not share data, the same sales re-keyed every day, and store staff working around the software.",
    firstProjects: ["One view of sales, stock and finance across every store", "Store tools in the language staff actually work in", "A process redesign before any big software purchase"],
    insight: "how-to-improve-productivity-with-ai",
  },
  {
    id: "manufacturing",
    name: "Manufacturers",
    pain: "Sales and production numbers locked in old software, export paperwork done by hand, and reports that arrive after the decision.",
    firstProjects: ["Sales by plant, product and customer, on demand", "Export paperwork drafted for a person to check", "A daily list of commitments that slipped through"],
    insight: "ai-in-manufacturing",
  },
  {
    id: "healthcare",
    name: "Hospitals and clinics",
    pain: "Doctors writing on paper while staff re-type it, patient enquiries that arrive after hours, and data that cannot leave the building.",
    firstProjects: ["Consultation notes drafted from the conversation, on your own servers", "Patient enquiries and bookings answered on WhatsApp", "Reception handover with the context attached"],
    insight: "answer-customer-enquiries-faster",
  },
  {
    id: "owners-investors",
    name: "Founders, family offices and investors",
    pain: "A business that was just inherited, acquired or professionalised, where the knowledge sits in a few people's heads and nobody trusts the numbers yet.",
    firstProjects: ["A company knowledge base of people, commitments and decisions", "An AI readiness review across the group", "A 100-day plan for where AI goes first"],
    insight: "is-my-business-ready-for-ai",
  },
];

// Functions for the intersection grid on the home page.
export const functions = ["Sales", "Operations", "Finance", "Customer", "Knowledge"] as const;

// Between Build and Adopt there is a go/no-go: the system runs alongside the old
// way, and it is rolled out only if it hits the number agreed in Diagnose.
export const gate = "Before rollout, the system runs alongside the old way. It goes live only if it hits the number we agreed at the start. If it does not, you have spent weeks, not a year, and you keep what we learned.";

// The order an engagement runs in: diagnose, build, adopt.
export const process = [
  {
    id: "diagnose",
    name: "Diagnose",
    duration: "Half a day for one problem, 1 to 3 weeks for a function",
    youGet: "A map of how the work moves today, what to automate and what to leave with people, and a costed plan with the payback stated.",
    body: "We sit with the people who own the problem and map how the work really moves: who asks, who answers, where it waits and where it is re-typed. You leave with a costed plan and the payback stated, whether or not you hire us. The first one has no fee.",
  },
  {
    id: "build",
    name: "Build",
    duration: "Usually 2 to 8 weeks",
    youGet: "A working system on your own software, running alongside the old way first, with the rules for exceptions written down.",
    body: "Forward deployed engineers build the system on the software you already run, at a fixed price for a defined scope. What is standard gets automated, what needs judgement goes to a person with the context attached, and the rules between the two are written down.",
  },
  {
    id: "adopt",
    name: "Adopt",
    duration: "Through rollout, then light upkeep",
    youGet: "Your team using it without us, the agreed number checked, and a run-book. Then the next problem.",
    body: "We stay through rollout and training, watch people use it and fix what they trip on, and check the number we agreed at the start. Then we hand over a run-book and move to the next problem.",
  },
];

export const audiences = [
  "Large enterprises that have invested in AI tools and want the work itself to change",
  "Promoter-led and family groups running several businesses on different systems",
  "Founder-led companies that have grown faster than their processes",
  "Boards, family offices and investors deciding where AI goes first in a portfolio company",
  "Across distribution, retail, manufacturing, healthcare and services, in India first",
];

export const faqs = [
  {
    q: "What does Intersect do?",
    a: "Intersect is an AI transformation firm. We work with leadership teams to redesign how work moves across sales, operations, finance and customer service, automate the standard parts with AI, route the exceptions to the right person, and build the reporting and knowledge layer leadership needs. Then we stay until the team actually uses it.",
  },
  {
    q: "Who do you work with?",
    a: "Large enterprises and founder-led companies, roughly in equal measure, plus promoter-led groups and the boards and investors behind them. Most of our work is in distribution, retail, manufacturing, healthcare and services, in India first.",
  },
  {
    q: "How can AI help my business grow?",
    a: "Mostly by giving your people their hours back and by making the numbers visible sooner. The biggest wins are usually unglamorous: answering routine dealer and customer queries faster, chasing collections on time, removing re-typing between systems, and getting leadership the report before the decision instead of after it. Growth comes from what the team does with the time.",
  },
  {
    q: "Is my business ready for AI?",
    a: "If your team re-types the same information between systems, answers the same questions every day, or waits on someone to compile a report, there is something worth automating. You do not need clean data or new software to start. The free AI readiness assessment tells you where it will pay off and where it will not.",
  },
  {
    q: "Do we need to replace Tally, our ERP or other software first?",
    a: "Usually not. Most of the value is in making the systems you already have talk to each other and in removing the manual steps between them. If a replacement is the right call, we will say so and help you choose.",
  },
  {
    q: "Why not just use ChatGPT or Claude ourselves?",
    a: "You should, and your team probably already does. Chat tools help a person do a task faster. They do not change how work moves between people and systems: who calls the lead, who approves the bill, which system the data lands in. That redesign, and the integration with Tally, the ERP and WhatsApp, is the part we do.",
  },
  {
    q: "Who owns what you build?",
    a: "Your data stays yours, and the system runs in your accounts or on your servers. You get the written rules and a run-book at handover, and who owns the code is set out in the agreement before work starts.",
  },
  {
    q: "How much of our team's time does it take?",
    a: "Half a day from the process owner to start, then short check-ins while we build. Most of our time is spent watching the work, not taking people away from it.",
  },
  {
    q: "How much does it cost?",
    a: "The first AI readiness assessment has no fee. Builds are a fixed price for a defined scope, agreed before work starts, with the payback stated in the plan. Ongoing work is a small maintenance fee or a monthly advisory fee. We avoid open-ended retainers.",
  },
  {
    q: "What is a forward deployed engineer?",
    a: "An engineer who works on site with the client, sitting with the people who do the work, and builds the software there rather than from a specification handed over by someone else. Our engineers map the process, build the system and stay through rollout.",
  },
  {
    q: "How are you different from a big consulting firm or an IT services company?",
    a: "We do both halves of the job. We redesign the process the way a consulting firm would, and we build and run the software ourselves, so the plan does not stop at a deck. We are also operators: most of what we build was tested first in businesses we run. Each engagement has a fixed scope and price, and the person you first speak to does the work.",
  },
  {
    q: "What happens to our data?",
    a: "Your data stays yours. Where it is sensitive, such as patient records, systems run in your own environment and on your own servers, and we write down what data each part of the system can see before it goes live.",
  },
  {
    q: "Where is Intersect based?",
    a: "Intersect is based in Coimbatore, Tamil Nadu. We work on site wherever the client is in India, and remotely when that suits the job better. We also work with clients in the UK and Europe.",
  },
  {
    q: "How do I get started?",
    a: "Send a short note through the contact page, or email hello@buildintersect.com, with the one task that costs your team the most hours. You will get a reply from Ajay directly.",
  },
];

export const nav = [
  { href: "/work/", label: "Work" },
  { href: "/approach/", label: "Approach" },
  { href: "/industries/", label: "Industries" },
  { href: "/insights/", label: "Insights" },
  { href: "/about/", label: "About" },
  { href: "/careers/", label: "Careers" },
];

// Categories for the insights collection, in display order.
export const insightCategories = ["Strategy", "Productivity", "Automation", "Industries"] as const;

// Open roles. Shown on /careers/ and in llms.txt.
export const roles = [
  {
    id: "forward-deployed-engineer",
    title: "Forward Deployed Engineer",
    where: "Coimbatore only, for now",
    whereNote:
      "We are hiring only people who live in Coimbatore. The work is in person, at our office and on site with clients most of the week, so we are not considering remote applications or applications from other cities.",
    summary:
      "You walk into a distributor, a store chain, a hospital or a factory, work out what someone actually needs, and ship software that works, usually that week. You build with AI tools every day, and you build on the systems the business already runs.",
    work: [
      "Sit with a sales team, an accounts desk or a reception and map how the work really moves",
      "Build the tool: a dealer reply copilot, a sales MIS over Tally, a WhatsApp receptionist, a consultation scribe",
      "Put it in front of the people who use it, watch them use it, and fix what they trip on",
      "Show the founder what changed, in numbers, without slides full of jargon",
    ],
    bar: [
      { title: "Talks to people.", body: "You can get a real requirement out of someone who cannot put it into words, and you follow up. This is the hardest part of the job and the main thing we hire for." },
      { title: "Ships fast with AI tools.", body: "Heavy, competent use of coding agents is expected. Speed matters because the client is waiting at the counter." },
      { title: "Builds things that actually work.", body: "Not demos. Software that a store manager or an accountant depends on every day." },
      { title: "Needs little hand-holding.", body: "You scope your own work, make sensible calls, and flag the ones that matter." },
      { title: "Explains it plainly.", body: "You can show a non-technical founder what you built and why it matters." },
    ],
  },
];

export const hiringSteps = [
  { name: "Write to us", body: "A few lines on something you built that people actually use, with a link to the code or a demo. Say where in Coimbatore you are based." },
  { name: "A short call", body: "Thirty minutes with Ajay about the work you have done and the work we do." },
  { name: "A build task", body: "A real problem from one of our businesses, with the real data replaced by fake data. Ask us questions; that is part of it." },
  { name: "Show us", body: "Walk us through what you built, as if we were the client." },
];

// One page per industry at /industries/<id>/. Written for the buyer: the
// problems, the systems we work with, what a first project looks like, how it
// is measured, and the questions people ask before they hire us.
export const industryPages = [
  {
    id: "manufacturing",
    title: "AI for manufacturers in India",
    h1: "AI for manufacturers, on the systems your plants already run.",
    intro: "Sales and production numbers sit in old software, export paperwork is typed by hand, and reports reach leadership after the decision has been made. We fix how that work moves, then build the AI that runs it on Tally, your ERP and the plant's own records.",
    problems: [
      "Unit-wise sales, by plant, product and customer, compiled by hand every month",
      "Export documents drafted from scratch and checked line by line",
      "Plant records, weighbridge logs and the ERP that never agree",
      "Commitments to buyers that slip because nobody sees them coming",
    ],
    systems: ["Tally and Tally Prime", "SAP, Oracle and older in-house ERPs", "Plant spreadsheets, weighbridge and machine logs", "Email and WhatsApp with buyers and dealers"],
    firstProject: "One report or one document flow at one plant, with the number agreed before we start. Leadership usually sees a working version within weeks: in our manufacturing case study, the first sales dashboard was in front of leadership six days after the first meeting.",
    measures: ["Hours of manual reporting removed each month", "Days from month-end to numbers in front of leadership", "Documents that leave the plant without an error"],
    faqs: [
      { q: "Can AI work with Tally or an old ERP?", a: "Yes. We read from the systems you already run, usually read-only to begin with, and build the reporting and automation alongside them. Replacing the ERP is rarely the first step and often not needed at all." },
      { q: "Where should a manufacturer start with AI?", a: "With the report or document that costs the most hours and is checked most often. For most manufacturers that is sales MIS by plant and product, export paperwork, or reconciling plant records against the ERP." },
      { q: "Does plant data have to leave our premises?", a: "No. Where data is sensitive, the system runs on your own servers or your own cloud account, and we write down what each part of it can see before it goes live." },
    ],
  },
  {
    id: "distribution",
    title: "AI for distributors and wholesalers",
    h1: "AI for distributors: more leads converted, credit under control, dealers answered faster.",
    intro: "Distribution runs on thin margins and fast decisions: which lead to call, which dealer to bill, which claim to chase. We redesign those decisions with the people who make them, then build the agents and checks that make them every day, on Tally, WhatsApp and the brand portals you already use.",
    problems: [
      "Campaign leads that go cold before anyone calls them",
      "Dealers billed past their credit limit while old dues are overdue",
      "Daily checks on brand portals done by hand, device by device",
      "Dealers waiting on price and stock answers the system already has",
    ],
    systems: ["Tally and Tally Prime", "Distributor ERPs", "Brand and OEM portals", "WhatsApp, voice calls and Google Sheets"],
    firstProject: "One leak in the sales or cash cycle, such as lead follow-up, credit control or a daily manual check, fixed end to end in a few weeks with the before and after measured.",
    measures: ["Lead-to-sale conversion", "Bills held for approval and overdue days", "Hours of manual checking removed each day"],
    faqs: [
      { q: "How can a distributor use AI?", a: "Start where money or time leaks every day: calling leads quickly, stopping bills to dealers who are over their limit, answering dealer queries, and replacing manual checks on brand portals. In our work, a Tamil voice agent took one distributor's lead-to-sale conversion from about 6% to about 30%." },
      { q: "Can Tally stop billing a dealer who is over their credit limit?", a: "Yes. We put the check at the moment the bill is raised: the dealer's limit and overdue days are checked first, and risky bills are held and sent to the owner on WhatsApp to approve or reject with a single reply." },
      { q: "Do AI voice agents work in Tamil and other Indian languages?", a: "Yes. Our lead-qualification agent calls in Tamil and costs about ₹8 for a typical two-minute call. The agent has to be built for the language and the pace of the conversation; generic calling services often are not." },
    ],
  },
  {
    id: "retail",
    title: "AI for retail chains",
    h1: "AI for retail chains: claims reconciled, every customer heard, every store on one view.",
    intro: "A multi-store chain re-keys the same sale into its own system and every brand's portal, hears from few of its customers, and sees store performance weeks late. We redesign how that work moves across stores and the back office, then build the automation that runs it.",
    problems: [
      "Bills re-entered into brand portals and reconciled by a claims team",
      "Customer complaints that are logged but never closed",
      "Store staff working around software built for head office",
      "Big software purchases made before the process is understood",
    ],
    systems: ["POS and billing systems", "Brand portals (Samsung, HP and others)", "ERP and accounting", "WhatsApp and voice with customers"],
    firstProject: "One back-office flow, such as brand claims or customer feedback, automated across every store, with the exceptions routed to the right person and the result measured in hours and rupees.",
    measures: ["Hours of re-entry and reconciliation removed", "Claims recovered and credit notes closed", "Complaints closed per store"],
    faqs: [
      { q: "How do retail chains automate brand claims?", a: "By bridging the chain's billing system and each brand's portal so bills are not re-keyed, reconciling both sides daily scheme by scheme, and sending only the mismatches to a person. For one 130-store chain this removed about 30 hours of manual work a day, worth roughly ₹16 lakh a year." },
      { q: "Can AI call every customer for feedback after a purchase?", a: "Yes, if the agent is built for your customers' languages and every complaint goes back to the store with closure tracked. A generic calling service one chain tried first reached under 1% of customers." },
      { q: "Should we fix our processes before buying a new ERP or CRM?", a: "Usually, yes. Mapping how work moves across stores and the back office shows which problems software will solve and which it will copy. We have run that process study for a 130-store chain before its software decision." },
    ],
  },
  {
    id: "healthcare",
    title: "AI for hospitals and clinics",
    h1: "AI for hospitals and clinics, with patient data kept on your own servers.",
    intro: "Doctors write on paper while staff re-type it, patient enquiries arrive after hours, and patient data cannot leave the building. We design around those constraints, then build scribes and receptionists that work inside them.",
    problems: [
      "Consultation notes written by hand and re-typed by staff",
      "Patient enquiries and bookings missed outside reception hours",
      "Reception handovers that lose the context",
      "Patient data that must stay on the hospital's own servers",
    ],
    systems: ["Paper records and hospital information systems", "Practice management software", "WhatsApp, phone and email", "On-premise servers"],
    firstProject: "One department or one front desk, with the data rules written down first, running alongside the current process until the staff trust it.",
    measures: ["Bookings and enquiries handled outside hours", "Minutes of typing removed per consultation", "Enquiries answered in the clinic's own tone"],
    faqs: [
      { q: "Can an AI scribe work in a hospital that still uses paper records?", a: "Yes. The scribe drafts the consultation note from the conversation for the doctor to check, and the hospital moves off paper at its own pace. It is built to run on the hospital's own servers." },
      { q: "Can AI answer patient enquiries and bookings on WhatsApp?", a: "Yes. Our dental AI receptionist answers, books and reschedules inside the practice's own booking system, hands anything outside its rules to a person, and earned its way from watching to suggesting to replying on its own. It has added £12,000 (about ₹13 lakh) in bookings so far." },
      { q: "Where does patient data go?", a: "Where possible it stays on your own servers. We write down what data each part of the system can see before it goes live." },
    ],
  },
];


// Before and after, shown as a table on the home page. Each row links to the case that proves it.
export const beforeAfter = [
  { before: "Campaign leads wait in a sheet until someone has time to call", after: "Every lead called in Tamil, and the serious ones sent to the nearest store", work: "voice-lead-qualification" },
  { before: "Bills go out to dealers who are over their limit", after: "Risky bills held until the owner replies yes on WhatsApp", work: "tally-credit-control" },
  { before: "Six people re-key bills into brand portals all day", after: "Bills bridged and reconciled automatically; people handle the exceptions", work: "brand-claims-automation" },
  { before: "Device checks done by hand, one at a time, for five hours", after: "A batch runner does it in thirty minutes", work: "activation-check-runner" },
  { before: "Complaints logged, mailed to the store, never closed", after: "Every customer called back, every complaint tracked to closure", work: "retail-feedback-voice-agent" },
];

// "Is this you?" on the home page.
export const qualifier = [
  "Your team re-types the same data between Tally, the ERP and a spreadsheet.",
  "Leads, dealer queries or complaints wait on whoever has time.",
  "Month-end numbers arrive after the decisions they were meant to inform.",
  "You ran an AI pilot. Nothing changed in how the work gets done.",
  "Critical know-how sits with a few long-serving people.",
];

// The real alternatives a buyer weighs, and the honest trade-off of each.
export const alternatives = [
  { name: "Wait", gives: "No cost today.", misses: "Competitors take the hours and the margin you are leaving on the table." },
  { name: "Hire an AI team", gives: "Your own people, in time.", misses: "Months to hire, and more to learn your business, before the first thing ships." },
  { name: "A large consulting firm", gives: "A thorough strategy.", misses: "The plan often stops at the slides, and the price assumes a large enterprise." },
  { name: "An IT services company", gives: "Software to a specification.", misses: "Someone still has to work out what the specification should be." },
  { name: "Intersect", gives: "Engineers in the room who redesign the work and ship the system, at a fixed price.", misses: "We take on a few clients at a time, and we will tell you when not to build." },
];

// Who comes on site.
export const roles_onsite = [
  { name: "Engagement lead", body: "Owns the outcome and the number we agreed. Usually Ajay." },
  { name: "Forward deployed engineer", body: "Sits with your team, maps the work and builds the system." },
  { name: "Your process owner", body: "The person whose problem it is. Approves the rules and the go-live." },
];

// The AI-native maturity ladder (from the Salzer deck, in the spirit of MIT CISR's
// enterprise AI stages). A company climbs one level at a time; we work at every level.
export const ladder = [
  { name: "Record", what: "Orders, invoices and calls are captured in a system: Tally, the ERP, a CRM.", us: "Connect the systems" },
  { name: "Report", what: "Numbers are compiled by hand into a monthly MIS in Excel.", us: "Automate the MIS" },
  { name: "See", what: "Live dashboards. People read the numbers, then act.", us: "Live data, on your phone" },
  { name: "Act", what: "Agents chase, check, approve and re-price on their own. People handle the exceptions.", us: "Agents with written rules" },
  { name: "Anticipate", what: "Agents plan buying, dispatch and staffing ahead of demand.", us: "Forecast and plan ahead" },
];
