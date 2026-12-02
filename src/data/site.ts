// Single source of truth for the site's facts. The HTML pages, the markdown
// twins (/index.md etc.), llms.txt and the JSON-LD all read from here, so a
// human and an agent always get the same answer.

export const site = {
  name: "Intersect",
  url: "https://buildintersect.com",
  tagline: "We redesign how work gets done, then build the AI that runs it.",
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
  { value: "1,100+ hours", label: "A year saved on daily device checks at a distributor", work: "activation-check-runner" },
  { value: "₹16 lakh", label: "A year of claims work automated at a retail chain", work: "brand-claims-automation" },
  { value: "₹13 lakh", label: "In new bookings for a dental practice (£12,000)", work: "dental-ai-receptionist" },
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

// The order an engagement runs in. This one really is a sequence.
export const process = [
  { name: "Assess", body: "Half a day with the person who owns the problem. You leave with a costed plan and the payback stated." },
  { name: "Build", body: "A fixed-scope build on the systems you already run, with the rules for exceptions written down." },
  { name: "Run", body: "We stay through rollout and training until your team uses it without us, then hand over a run-book." },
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
    q: "How much does it cost?",
    a: "The first AI readiness assessment has no fee. Builds are a fixed price for a defined scope, agreed before work starts, with the payback stated in the plan. Ongoing work is a small maintenance fee or a monthly advisory fee. We avoid open-ended retainers.",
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
    q: "Where do you work?",
    a: "India first, on site wherever the client is, and remotely when that suits the job better. We also work with clients in the UK and Europe.",
  },
  {
    q: "How do I get started?",
    a: "Send a short note through the contact page, or email hello@buildintersect.com, with the one task that costs your team the most hours. You will get a reply from Ajay directly.",
  },
];

export const nav = [
  { href: "/work/", label: "Work" },
  { href: "/services/", label: "Approach" },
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
    where: "India, on site with clients much of the week",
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
  { name: "Write to us", body: "A few lines on something you built that people actually use, with a link to the code or a demo." },
  { name: "A short call", body: "Thirty minutes with Ajay about the work you have done and the work we do." },
  { name: "A build task", body: "A real problem from one of our businesses, with the real data replaced by fake data. Ask us questions; that is part of it." },
  { name: "Show us", body: "Walk us through what you built, as if we were the client." },
];
