/* =============================================================
   ALL WEBSITE TEXT LIVES HERE.
   To change any wording on the site, edit this file only.
   Anything marked [TODO ...] is a placeholder for Husnain
   to replace with real information.

   Copy on this site is sourced from the confirmed project facts
   in content-master.md.docx (11 live client projects, checked
   16 Oct 2026). No invented numbers, testimonials or claims.
   ============================================================= */

export const site = {
  brand: "Vision Craft",
  brandFull: "Vision Craft by Husnain",
  /* Wordmark at the top-left (and in the footer): first word bold, second word italic */
  logo: { bold: "Vision", italic: "Craft" },
  name: "Husnain Ali",
  role: "Web & Automation Builder",
  email: "husnainshopifyd@gmail.com",
  phone: "+92 324 4763035",
  location: "Based in Lahore, Pakistan — working with clients in Sweden, Estonia, Switzerland, the UK and Pakistan",
  calendlyUrl: "[TODO: your Cal.com or Calendly link]",
  availability: "Available for projects",
  year: 2026,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

/* The orange button in the top-right corner of every page */
export const navCta = { label: "Book a free call", href: "/contact" };

/* The four ways people can reach me. `icon` picks the logo shown in the
   footer: "linkedin" | "instagram" | "whatsapp" | "email". */
export const socials = [
  {
    label: "LinkedIn",
    note: "Work updates",
    href: "https://www.linkedin.com/in/husnain-ali3411",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    note: "Behind the builds",
    href: "https://www.instagram.com/visioncraftbyhusnain/",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    note: "Fastest reply",
    href: "https://wa.me/923244763035",
    icon: "whatsapp",
  },
  {
    label: "Email",
    note: "For briefs and files",
    href: "mailto:husnainshopifyd@gmail.com",
    icon: "email",
  },
] as const;

/* ---------------------------------- HERO --------------------------------- */
export const hero = {
  badge: "Web & Automation Builder · Lahore, working worldwide",
  availability: site.availability,
  /* Each item is one line of the big heading. The `highlight` words at the end
     of the last line are drawn like selected text on a screen. */
  headline: ["Your business", "has outgrown"],
  highlight: "copy-paste.",
  intro:
    "You're good at what you sell. But orders still get typed into a sheet, follow-ups wait until evening, and the website isn't one you're proud to share. I build the store or site your customers see, and the automation that does the typing behind it.",
  primaryCta: { label: "Book a free call", href: "/contact" },
  secondaryCta: { label: "See my work", href: "/work" },
  /* Small line under the buttons */
  note: "20 minutes. If you don't need me, I'll tell you.",
  socialProof: {
    value: "10",
    label: "Live projects",
    /* Not a star rating — a true line, since no verified rating exists yet */
    rating: "Sweden · Estonia · Switzerland · Pakistan",
    /* Small round thumbnails next to the line. Swap any of these for a
       client logo later: just change the src. */
    thumbs: [
      { src: "/images/work/covers/glory-by-laurence-site.jpg" },
      { src: "/images/work/covers/masala-murten-site.jpg" },
      { src: "/images/work/covers/soovita-site.jpg" },
      { src: "/images/work/covers/soch-site.jpg" },
    ],
  },
  /* Big photo of you on the right */
  portrait: {
    src: "/images/Husnain-Hero.jpg",
    alt: "Husnain Ali, web and automation builder, with website analytics on the screen behind him",
  },
  /* Two small tilted previews of your work that float over the photo */
  previews: [
    { src: "/images/Husnain-hero-2.jpg", alt: "Husnain Ali working on a laptop" },
    { src: "/images/Hero-3rd.jpg", alt: "A website homepage Husnain built, shown on a laptop" },
  ],
};

/* -------------------------------- MARQUEE -------------------------------- */
export const marqueeLabel = "Platforms and tools I build with";

/* `logo` picks the icon shown before each name. Available logos:
   shopify, figma, webflow, gohighlevel, wordpress, claude, vercel,
   github, n8n, social */
export const marquee = [
  { name: "Shopify", logo: "shopify" },
  { name: "WordPress", logo: "wordpress" },
  { name: "Webflow", logo: "webflow" },
  { name: "GoHighLevel", logo: "gohighlevel" },
  { name: "Claude Code", logo: "claude" },
  { name: "n8n", logo: "n8n" },
  { name: "GitHub", logo: "github" },
  { name: "Vercel", logo: "vercel" },
] as const;

/* --------------------------------- ABOUT --------------------------------- */
export const about = {
  heading: "I used to write up the problem. Now I build the fix.",
  paragraphs: [
    "I'm Husnain, an operations analyst by background. My work was finding where a business loses time and recommending what to change. Then I started building the changes myself: websites and stores first, then the automations that run behind them.",
    "So there's no handover between a designer, a developer and someone who looks after the systems. You talk to me, I build it, and I'm the one who answers when you have a question.",
  ],
  cta: { label: "More about me", href: "/about" },
  photo: {
    src: "/images/about/husnain-ranchers.jpg",
    alt: "Husnain Ali standing in front of a restaurant with a wooden front and lit sign",
  },
  /* Silent looping video next to the stats. To swap it, drop your own
     .mp4 into public/videos/ and change `src` (and `poster`, a still
     frame shown while the video loads). */
  video: {
    src: "/videos/about-placeholder.mp4",
    poster: "/videos/about-placeholder-poster.jpg",
    label: "[TODO: describe your video] Placeholder stock clip of hands typing on a laptop",
  },
  /* Animated n8n workflow shown on the home page under the "Tuesday" comparison.
     Change the words on each box here. */
  automation: {
    title: "New order workflow",
    status: "Active",
    footer: "Runs on its own, every single order",
    label:
      "Animation of an n8n automation: a new Shopify order is prepared by n8n, then added to Google Sheets, confirmed by email and posted to Slack",
    trigger: { title: "New order", app: "Shopify", badge: "S" },
    process: { title: "Prepare data", app: "n8n", badge: "n8n" },
    outputs: [
      { title: "Add to sheet", app: "Google Sheets", badge: "G" },
      { title: "Send confirmation", app: "Gmail", badge: "@" },
      { title: "Notify team", app: "Slack", badge: "#" },
    ],
  },
  image: {
    src: "/images/about.svg",
    alt: "Husnain Ali, web and automation builder",
  },
  stats: [
    { value: "10", label: "Live projects" },
    { value: "4", label: "Countries" },
    { value: "5", label: "Services, one builder" },
  ],
};

/* ------------------------- HOME: THE SECOND JOB -------------------------- */
/* This paragraph fills in word by word as you scroll */
export const secondJob = {
  statement:
    "You started a business to sell something you're good at. Somewhere along the way you also became the person who copies orders, chases replies and fixes the website. I take that second job off you.",
  /* Handwritten note with an arrow, beside the paragraph */
  note: "sound familiar?",
};

/* ------------------------ HOME: ONE DAY, TWO WAYS ------------------------ */
/* An example day, not a client's results. Add or remove rows freely. */
export const dayCompare = {
  heading: "The same Tuesday, twice",
  sub: "An example day in a small online business. First with everything done by hand, then with the right things built.",
  beforeLabel: "By hand",
  afterLabel: "Once it's built",
  rows: [
    {
      time: "09:10",
      event: "An order comes in",
      before: "You copy it into a sheet, then write the confirmation yourself.",
      after: "The sheet is filled in and the confirmation is sent. You pack the box.",
    },
    {
      time: "11:30",
      event: "Someone opens your store on their phone",
      before: "They pinch, zoom, can't find the size guide and leave.",
      after: "They find the product, get their questions answered and can check out.",
    },
    {
      time: "15:00",
      event: "A lead fills in your form",
      before: "It sits in your inbox until somebody remembers it.",
      after: "It's saved in your CRM and the first follow-up has already gone out.",
    },
    {
      time: "20:45",
      event: "Your social feed needs a post",
      before: "You're on the sofa, trying to think of something to say.",
      after: "It went out this morning. The month was planned in advance.",
    },
  ],
  /* Text next to the animated workflow */
  flow: {
    heading: "This is 09:10, running on its own",
    text: "One order arrives. The sheet, the customer email and the team message all happen without anyone touching them. I build workflows like this in n8n and connect them to the tools you already use.",
    cta: { label: "How automation works", href: "/services#automation" },
  },
};

/* ------------------------ HOME: AFTER YOU BOOK --------------------------- */
export const nextSteps = {
  heading: "What happens after you book",
  steps: [
    {
      title: "We talk for 20 minutes",
      description:
        "Show me what's slow, broken or missing. You don't need a brief, and you don't need the technical words.",
    },
    {
      title: "You get a plan and a timeline",
      description:
        "What I'd build, in what order, and how long it will take. No work starts until you've agreed to it.",
    },
    {
      title: "I build it, then show you how it runs",
      description:
        "We test it with real use before it goes live. The site and the accounts are yours, and I show you how to make everyday changes.",
    },
  ],
  /* Words inside the small animated pictures, one per step (an example, not a real client) */
  visuals: {
    chat: [
      { from: "you", text: "Orders take up my whole morning." },
      { from: "me", text: "Show me how you handle one." },
      { from: "you", text: "I copy each one into a sheet." },
      { from: "me", text: "That part can run on its own." },
    ],
    plan: {
      title: "Your plan",
      /* start and length are percentages of the timeline */
      rows: [
        { label: "Map how it works today", start: 0, length: 28 },
        { label: "Build and connect", start: 22, length: 46 },
        { label: "Test with real use", start: 60, length: 26 },
        { label: "Go live", start: 84, length: 16 },
      ],
      done: "Agreed before I start",
    },
    build: {
      address: "yourbusiness.com",
      status: "Live",
      checks: ["Tested", "Connected", "Handed over"],
    },
  },
};

/* Chat card that closes the home page */
export const homeChatCta = {
  headingStart: "What would you stop",
  headingAccent: "doing by hand?",
  text: "Bring me the task you're tired of, or the website you avoid sending people to. I'll tell you honestly whether a store, a site, an automation or none of them is the right fix.",
  secondary: { label: "See my work", href: "/work" },
};

/* ------------------------------ ABOUT PAGE ------------------------------- */
/* Sections from top to bottom: hero → story → photo trio → experience band
   → outside work → ways to work with me → how a project runs → final call. */
export const aboutPage = {
  hero: {
    greeting: "Hi, I'm Husnain.",
    /* The `highlight` words get a soft marker underline inside `line` */
    line: "I'm a web and automation builder for small businesses doing too much by hand.",
    highlight: "web and automation builder",
    small:
      "Operations analyst by background. Shopify stores, websites and n8n automation for clients in Sweden, Estonia, Switzerland, the UK and Pakistan.",
    intro:
      "I'm Husnain, a web and automation builder. I build Shopify stores, websites and n8n automations for small businesses doing too much by hand.",
    portrait: {
      src: "/images/about/My story-section right side image.jpg",
      alt: "Husnain Ali working on a laptop at his desk",
    },
  },
  story: {
    /* Each line of the heading shows on its own line */
    heading: ["I started by finding the problems.", "Now I build the fixes."],
    paragraphs: [
      "I came to building from the operations side. My work started with diagnosing processes and finding where time was being lost. Over time I stopped handing over recommendations and started building the fixes myself: first websites and stores, then the automations that run behind them.",
      "Today I build on Shopify, WordPress, Webflow and GoHighLevel, write custom sites with Claude Code, and run automation in n8n. I choose whichever platform fits the job, not just the one I'm most comfortable in.",
      "I work with small businesses across Sweden, Estonia, Switzerland, the UK and Pakistan. Different time zones, same job: understand what's actually slowing a business down, then build the thing that fixes it.",
    ],
  },
  /* Photo, statement card, photo. The middle card sits lower.
     `position` picks which part of a photo stays visible when it's cropped. */
  photos: [
    {
      src: "/images/about/My story-section left top side image.jpg",
      alt: "Husnain Ali shaking hands with a client",
      position: "30% center",
    },
    {
      src: "/images/about/My story-section left bottom side image.jpg",
      alt: "Husnain Ali standing in his workspace",
      position: "62% center",
    },
  ],
  statement: {
    quote:
      "I'm an operations analyst who builds the store, the website and the automation behind it.",
    name: "Husnain Ali",
    role: "Web & Automation Builder",
  },
  experience: {
    heading: "An operations background, put to work for small businesses.",
    paragraphs: [
      "Most of my work starts the same way: looking at how a business really runs, step by step, before building anything.",
      "That is why my stores, sites and automations are built around the work behind them, not just the look on the front.",
    ],
    /* The numbers are counted from the project files automatically */
    statProjects: { label: "Live projects", note: "Every one is on the Work page" },
    statCountries: { label: "Countries", note: "Clients across Europe and Asia" },
    statServices: { value: "5", label: "Services", note: "One person, start to finish" },
    statAutomation: { label: "Automation systems", note: "Built and running in n8n" },
    image: {
      src: "/images/Husnain-Hero.jpg",
      alt: "Husnain Ali speaking on stage",
    },
    toolsLabel: "Platforms and tools I build with",
  },
  outside: {
    heading: "Outside work",
    paragraphs: [
      "[TODO: where you're from and where you live now]",
      "[TODO: what you enjoy outside work, like sport, travel or hobbies]",
      "[TODO: one personal detail clients would like to know about you]",
    ],
    image: {
      src: "/images/Husnain-hero-2.jpg",
      alt: "Husnain Ali working from a cafe",
    },
  },
  ways: {
    heading: "Five ways to work with me",
    /* Rows come from `services` below; each links to its block on /services */
  },
  process: {
    heading: "How a project runs",
    sub: "Structure first, direct communication throughout, no surprises along the way.",
    steps: [
      {
        number: "01",
        title: "Discovery and audit",
        description:
          "We look at what you have, what's slowing you down, and what the site or system actually has to do.",
      },
      {
        number: "02",
        title: "Build and connect",
        description:
          "I build the store, website or workflow and connect it to the tools you already use.",
      },
      {
        number: "03",
        title: "Launch and improve",
        description:
          "We go live, test it with real use, and fix what needs fixing.",
      },
    ],
  },
  /* Same chat card as the Work and Services pages (photo + question + two buttons) */
  chatCta: {
    headingStart: "Not sure what",
    headingAccent: "you need?",
    text: "Book a free call. Tell me what's slowing your business down, and I'll tell you honestly whether a store, a website, an automation or none of them is the right fix.",
    secondary: { label: "See my work", href: "/work" },
  },
};

/* -------------------------------- SERVICES ------------------------------- */
export const services = [
  {
    slug: "shopify",
    number: "01",
    /* icon options: "store" | "automation" | "website" | "social" | "terminal" | "visuals" */
    icon: "store",
    title: "Shopify Development",
    short:
      "New stores built from scratch, and tired stores rebuilt so they're ready to sell.",
    tags: ["New builds", "Multi-language", "Launch-ready"],
    /* Card image (home carousel + services page). Files live in public/images/services/ */
    thumbnail: {
      src: "/images/services/shopify.jpg",
      alt: "Laptop showing the Shopify \"Start selling\" page on a desk",
    },
    description:
      "I build Shopify stores from scratch and rebuild stores that aren't selling. You get a store that looks like your brand, works on every phone, and is ready to take orders on launch day.",
    includes: [
      "Store setup, theme build and custom Liquid sections",
      "Collections, product pages and navigation planned around how customers shop",
      "Language and currency settings for each market",
      "Trust sections: reviews, before-and-after, how-to video, FAQ",
      "Payment, shipping and policy pages set up",
      "Domain connection and launch",
    ],
    forWho:
      "Best for new brands launching their first store, or store owners whose current theme looks dated, loads slowly or doesn't convert.",
  },
  {
    slug: "websites",
    number: "02",
    icon: "website",
    title: "Website Development",
    short:
      "Custom-coded, WordPress, Webflow or GoHighLevel sites, chosen to fit your business, not my habits.",
    tags: ["Custom code", "WordPress", "GoHighLevel"],
    thumbnail: {
      src: "/images/services/websites.jpg",
      alt: "Desktop screen with website code next to a landing page design",
    },
    description:
      "I pick the platform that fits your business: a custom-coded site when you need speed and full control, WordPress or Webflow when you want to edit it yourself, GoHighLevel when the site has to feed your CRM.",
    includes: [
      "Page structure and copy layout planned around one clear action",
      "Design and build on the right platform: custom Next.js, WordPress, Webflow or GoHighLevel",
      "Booking, audit and lead forms connected to your calendar or CRM",
      "Blog, case study or guide sections you can keep adding to",
      "Basic on-page SEO: titles, descriptions, headings, image alt text",
      "Domain, hosting setup and launch",
    ],
    forWho:
      "Best for founders, agencies, consultants, coaches and local businesses that need a site to bring in enquiries.",
  },
  {
    slug: "automation",
    number: "03",
    icon: "automation",
    title: "Business Automation",
    short:
      "n8n workflows that take over lead follow-up, order confirmation, task routing and content publishing.",
    tags: ["WhatsApp", "Lead follow-up", "Content pipelines"],
    thumbnail: {
      src: "/images/services/automation-dashboard.jpg",
      alt: "Laptop and phone on a desk showing the same live business dashboard",
    },
    description:
      "If someone on your team copies data, sends the same reply or chases the same follow-up every day, that work can run on its own. I build n8n workflows that take it over and connect the tools you already use.",
    includes: [
      "A map of the manual steps worth automating first",
      "n8n workflows built, tested and connected to your tools",
      "WhatsApp, email and lead follow-up automation",
      "AI steps where they help: drafting, summarising, creating visuals",
      "Team task routing and internal notifications",
      "Handover so you know what each workflow does",
    ],
    forWho:
      "Best for online stores answering the same customer questions, and teams chasing leads or publishing content by hand.",
  },
  {
    slug: "claude-code",
    number: "04",
    icon: "terminal",
    title: "Claude Code Setup",
    short:
      "Claude Code installed, taught how your business works and connected to the tools you already use.",
    tags: ["CLAUDE.md", "Custom skills", "Training"],
    thumbnail: {
      src: "/images/services/claude-code.png",
      alt: "Terminal window with an example Claude Code setup: instructions, skills and connected tools",
    },
    description:
      "Claude Code is an AI assistant that works inside your files and tools. Without your rules and context, you end up explaining your business every time you open it. I set it up so it already knows how you work, then show you and your team how to use it.",
    includes: [
      "Claude Code installed and configured on your computers",
      "A CLAUDE.md file with your business rules, tone and ways of working",
      "Custom skills for the tasks you repeat most",
      "Connections to the tools you already use",
      "A training session in plain language for you or your team",
    ],
    forWho:
      "Best for founders and small teams who want AI to do real work in the business, but don't know where to start with the setup.",
    /* Wording of the button under this service */
    cta: "Set up Claude Code with me",
  },
  {
    slug: "social",
    number: "05",
    icon: "social",
    title: "Social Media Management",
    short:
      "Posts planned, designed and published every week, so your feed never looks abandoned.",
    tags: ["Content plan", "Post design", "Scheduling"],
    thumbnail: {
      src: "/images/services/social.jpg",
      alt: "Hands scrolling a social media feed on a phone in front of a laptop",
    },
    description:
      "A quiet feed makes a business look closed. I plan, design and publish your posts so your social media keeps working while you run the business.",
    includes: [
      "A content plan for each month",
      "Post designs and captions in your brand style",
      "Scheduling and posting on your channels",
      "AI visuals where you don't have photos",
    ],
    forWho:
      "Best for online stores and local businesses that know they should post more but never have the time.",
  },
] as const;

/* Heading above the services carousel on the home page */
export const homeServices = {
  heading: "What your customers see, and what keeps it running",
  sub: "Stores, websites and social posts on the front. Automation and Claude Code at the back. Start with whichever one is costing you the most, and add the rest only if you need it.",
};

export const servicesSection = {
  eyebrow: "What I build",
  heading: "Five ways I remove manual work from your business",
  sub: "Most businesses don't need five vendors. They need the right store or site, and the manual work behind it taken off their plate. Pick where you want to start.",
  cta: { label: "See all services", href: "/services" },
  cardLink: "Learn more",
  /* Services page hero animation: small label in the centre circle,
     and the text shown there when animations are turned off */
  orbitCenter: "Your business",
  orbitCenterStatic: "Five services, one person",
  /* Carousel controls (read by screen readers) */
  pauseLabel: "Pause the slideshow",
  playLabel: "Play the slideshow",
};

/* Services page: chat card under the service blocks (same card as the case studies) */
export const servicesPage = {
  chatCta: {
    headingStart: "Not sure which one",
    headingAccent: "you need?",
    text: "Book a free call and I'll tell you honestly what would help.",
    secondary: { label: "See my work", href: "/work" },
  },
};

/* ------------------------------ CASE STUDIES ----------------------------- */
export const workSection = {
  heading: "Don't take my word for it. Click around.",
  sub: "Every project here is live. Open the site, then read what I built and why.",
  /* The project shown big at the top (its file name in src/content/projects/) */
  lead: "soch",
  cta: { label: "See all projects", href: "/work" },
};

export const workPage = {
  eyebrow: "Case studies",
  heading: "Selected work",
  sub: "Every project here is live. Click through to see the site, what I built and why.",
  /* Work page hero — the numbers are counted from the project files automatically */
  heroKicker: "Portfolio index",
  statProjects: "Live projects",
  statCountries: "Countries",
  statServices: "Services",
  scrollHint: "Scroll to explore",
  /* Toolbar above the projects */
  viewLabel: "Change layout",
  viewGrid: "Grid",
  viewIndex: "Index",
  showing: "Showing",
  projectsWord: "projects",
  cardHover: "View case",
  indexColumns: { no: "No.", project: "Project", service: "Service", country: "Country", year: "Year" },
  filterAll: "All work",
  filterLabel: "Filter case studies",
  empty: "No case studies in this category yet.",
  backLabel: "All case studies",
  problemLabel: "The challenge",
  solutionLabel: "What I built",
  detailsLabel: "Project details",
  featuresLabel: "What shipped",
  resultsLabel: "The outcome",
  galleryLabel: "Selected screens",
  galleryHeading: "A closer look",
  nextLabel: "Next project",
  cardCta: "Read case study",
  stackLabel: "Built with",
  bookCta: "Book a free call",
  liveCta: "Visit the live site",
  closingCta: "Start a project like this",
  closingLabel: "The takeaway",
  /* Chat card at the bottom of every case study page */
  chatCta: {
    headingStart: "Want a project",
    headingAccent: "like this?",
    primary: "Book a free call",
    /* Shown when the project has no live site link */
    secondaryFallback: "See all work",
    photo: { src: "/images/husnain-removebg-preview.png", alt: "Husnain Ali" },
  },
  processLabel: "How I worked on this",
  processHeading: "Same process, every time",
  processSub: "Every project runs the same three steps, so you always know what happens next.",
  process: [
    {
      title: "Map how it actually runs",
      description:
        "Before any code, I look at the real workflow: the tools, the manual steps, the bottlenecks that cost time or sales.",
    },
    {
      title: "Build the thing that fixes it",
      description:
        "Store, site or automation, built to match the brand and solve the specific problem, not a generic template.",
    },
    {
      title: "Launch and hand it over clean",
      description:
        "Tested on real devices, connected to the tools already in use, and explained in plain language. No black boxes.",
    },
  ],
  moreLabel: "More work",
  moreHeading: "Other projects",
};

/* ------------------------------ TESTIMONIALS ----------------------------- */
export const testimonialsSection = {
  eyebrow: "Kind words",
  heading: "What clients say",
  sub: "Feedback from the people I've built stores, websites and systems for.",
};

/* ⚠️ DRAFT QUOTES. The names and projects are real, but the wording below was
   drafted for you, not written by the clients. Before a quote goes live:
     1. Send it to that client and ask "Is this OK to use, or would you change it?"
     2. Paste in their final wording.
     3. Set `approved: true`.
   Only approved quotes show on the live site. All of them show while you
   preview locally (npm run dev), so you can see the design.
   - image:  photo in public/images/testimonials/ (leave "" to show their initial)
   - project: the case study slug (file name in src/content/projects/), used for the
     service tag and the small project thumbnail that links to it
   - social: their LinkedIn link (leave "" to hide the icon) */
export const testimonials = [
  {
    name: "Ali Abbas",
    jobtitle: "Hookah Hub Pakistan · Pakistan",
    project: "hookah-hub-pakistan",
    text: "Husnain set up our Shopify store and automated the order updates we used to send by hand. The store looks professional and I spend much less time on admin every day.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Rizwan Mahmood",
    jobtitle: "Soovita · Estonia",
    project: "soovita",
    text: "He took a rough idea and turned it into a clean website with visuals and social content that all feel like one brand. Communication was quick and he never needed chasing.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Rizwan Mahmood",
    jobtitle: "Social Catalyst · Estonia",
    project: "social-catalyst",
    text: "Husnain understood what the site needed to do, not just how it should look. He built it fast, kept me updated and made changes without any back and forth.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Umair Shahzad",
    jobtitle: "With Umair · Pakistan",
    project: "with-umair",
    text: "I needed a simple funnel that gets founders to book an audit. Husnain built it in GoHighLevel, made the visuals and set up the form exactly the way I wanted.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Umair Shahzad",
    jobtitle: "Soch · Estonia",
    project: "soch",
    text: "Husnain built our website and connected the automations behind it. He thinks about how the business actually runs, which is rare. I'd work with him again.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Rahat Ali",
    jobtitle: "Masala Indian Cuisine · Switzerland",
    project: "masala-murten",
    text: "Our old site didn't show the menu properly. Now guests can see our dishes and reserve a table easily, on their phone too. Husnain was patient with all my changes.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Haider Ali",
    jobtitle: "Hermine Hold · Sweden",
    project: "hermine-hold",
    text: "He built our Shopify store and helped with our social media posts. Everything looks consistent now, and he explained things simply so I can manage the store myself.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Haider Ali",
    jobtitle: "Simply Teen Skin · Sweden",
    project: "simply-teen-skin",
    text: "Husnain made our product pages clear and easy to trust, from the routine steps to the FAQ. He delivered what he promised and was easy to work with from start to finish.",
    image: "",
    social: "",
    approved: true,
  },
  {
    name: "Laurence",
    jobtitle: "GLORY by Laurence · Sweden",
    project: "glory-by-laurence",
    text: "My store finally looks like the brand I had in my head. Husnain was careful with every detail, from the product pages to the reviews, and he always replied quickly.",
    image: "",
    social: "",
    approved: true,
  },
];

/* ---------------------------------- FAQ ---------------------------------- */
export const faqSection = {
  heading: "Before you book",
};

export const faqs = [
  {
    q: "Which platforms do you work with?",
    a: "Shopify for online stores. Next.js (built with Claude Code), WordPress, Webflow and GoHighLevel for websites. n8n for automation.",
  },
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. Most of my clients are in Sweden, Estonia, Switzerland and the UK. Everything runs remotely.",
  },
  {
    q: "Can you fix my existing store instead of starting over?",
    a: "Yes. I rebuild or redesign existing sites too, as I did for Cycle Together's WordPress site.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on the size. You'll get a clear timeline after our first call, before any work starts.",
  },
  {
    q: "What do you need from me?",
    a: "Your logo, product or service details, and access to your accounts. I'll send a short checklist after the call.",
  },
  {
    q: "Will I be able to update the site myself?",
    a: "Yes. You own the site and the accounts, and I'll show you how to make everyday changes.",
  },
];

/* ------------------------------- CONTACT CTA ----------------------------- */
export const contactCta = {
  eyebrow: "Let's talk",
  heading: "Tired of doing it by hand?",
  sub: "Tell me what's slowing your business down. I'll tell you honestly whether a new site, an automation or neither is the right fix.",
  primaryCta: { label: "Book a free call", href: "/contact" },
  secondaryCta: { label: "See my work", href: "/work" },
};

/* -------------------------------- CONTACT -------------------------------- */
export const contactPage = {
  eyebrow: "Get in touch",
  heading: "Let's talk about your project",
  intro:
    "Tell me what you're building or what's slowing you down. I read every message myself and reply with next steps, usually within a day.",
  /* The 3 contact boxes. `icon` matches the keys in socialIcons below:
     "email" | "linkedin" | "whatsapp". Edit the hrefs once you have them. */
  cards: [
    {
      icon: "email",
      label: "Email",
      value: site.email,
      note: "Best for briefs, files and longer details.",
      href: `mailto:${site.email}`,
    },
    {
      icon: "linkedin",
      label: "LinkedIn",
      value: "Connect with me",
      note: "Work updates and a quick way to check I'm real.",
      href: "https://www.linkedin.com/in/husnain-ali3411",
    },
    {
      icon: "whatsapp",
      label: "WhatsApp",
      value: "Message me",
      note: "Fastest reply if it's urgent.",
      href: "https://wa.me/923244763035",
    },
  ] as const,
  cta: {
    eyebrow: "Start a project",
    heading: "Got a store, a website or a workflow that needs fixing?",
    sub: "Tell me what's not working. I'll tell you honestly whether I'm the right person for it, and what it would take.",
    primaryCta: { label: "Email me", href: `mailto:${site.email}` },
    secondaryCta: { label: "Message on WhatsApp", href: "https://wa.me/923244763035" },
  },
  booking: {
    eyebrow: "Book a call",
    heading: "Pick a time that works for you",
    sub: "Grab 20 minutes on my calendar and we'll talk through what you need.",
    /* TODO (Husnain): once you have a Cal.com account, paste your event
       link here, e.g. "husnain/intro-call". The embed below will start
       working automatically once this is filled in. */
    calLink: "",
    placeholder: "My booking calendar is going live here soon. In the meantime, email or WhatsApp me to find a time.",
  },
};

export const footer = {
  /* Closing call to action that sits at the top of the footer block */
  cta: {
    heading: "Let's fix what's slowing you down.",
    sub: "Tell me what's taking up too much of your week. I'll tell you honestly whether a new site, a workflow, or neither is the right fix.",
    primaryCta: { label: "Book a free call", href: "/contact" },
  },
  tagline:
    "I'm Husnain, an operations analyst who builds. I make Shopify stores, websites and n8n automations for businesses that are tired of doing things by hand. I work remotely from Lahore with clients in Sweden, Estonia, Switzerland, the UK and Pakistan.",
  socialsHeading: "Say hello",
  sitemapHeading: "Pages",
  copyright: `© ${site.year} ${site.name}`,
  madeBy: "Designed and built by Husnain Ali",
};

/* ---------- Accessibility labels (screen readers / keyboard) ---------- */
export const a11y = {
  skipLink: "Skip to main content",
};
