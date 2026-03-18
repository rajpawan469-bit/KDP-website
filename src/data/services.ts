export type Service = {
  slug: string;
  name: string;
  icon: string;
  shortDescription: string;
  overview: string;
  included: string[];
  process: { step: number; title: string; description: string }[];
  tools: string[];
  outcomes: string[];
  category: "event-format" | "marketing-solution";
};

const services: Service[] = [
  {
    slug: "on-site-events",
    name: "On-site Events",
    icon: "MapPin",
    category: "event-format",
    shortDescription: "Flawless in-person corporate experiences from concept to execution.",
    overview:
      "We design and deliver premium on-site corporate events that leave lasting impressions. Our on-ground teams across India, UAE, Thailand, and Canada handle every detail — venue, logistics, AV, branding, and on-site management.",
    included: [
      "End-to-end venue sourcing & management",
      "Branded stage design & AV production",
      "Attendee registration & check-in (Cvent)",
      "On-site staffing & guest experience",
      "Post-event analytics & ROI reporting",
    ],
    process: [
      { step: 1, title: "Discovery & Strategy", description: "Define objectives, audience profile, and success KPIs." },
      { step: 2, title: "Design & Production", description: "Creative concept, branding, and full logistical build-out." },
      { step: 3, title: "Execution & Reporting", description: "Flawless on-site delivery followed by data-driven debrief." },
    ],
    tools: ["Cvent", "Adobe Creative Suite", "CRM Platform"],
    outcomes: ["Average 94% attendee satisfaction", "Complete brand consistency", "Measurable lead capture"],
  },
  {
    slug: "virtual-events",
    name: "Virtual Events",
    icon: "Monitor",
    category: "event-format",
    shortDescription: "Scalable digital events that engage global audiences in real time.",
    overview:
      "From global town halls to virtual product launches, we deliver high-impact digital experiences using Zoom Events and custom platforms — with live streaming, networking, and real-time analytics.",
    included: [
      "Platform setup & customisation (Zoom Events)",
      "Live streaming & broadcast management",
      "Virtual networking & breakout rooms",
      "Attendee engagement tools (polls, Q&A)",
      "Open rate tracking & email campaigns",
    ],
    process: [
      { step: 1, title: "Platform Strategy", description: "Select the right technology for your audience size and goals." },
      { step: 2, title: "Content Production", description: "Script, design, and produce all virtual content assets." },
      { step: 3, title: "Live Delivery & Analytics", description: "Manage the live event and deliver post-event analytics." },
    ],
    tools: ["Zoom Events", "Mailchimp", "Adobe Creative Suite", "CRM Platform"],
    outcomes: ["Global audience reach", "Measurable CTR & engagement", "Lead qualified attendees"],
  },
  {
    slug: "hybrid-events",
    name: "Hybrid Events",
    icon: "Layers",
    category: "event-format",
    shortDescription: "Seamlessly blend in-person and virtual audiences into one unified experience.",
    overview:
      "Hybrid events are the future of corporate engagement. We orchestrate simultaneous in-room and digital experiences, ensuring both audiences feel equally valued and engaged.",
    included: [
      "Dual-format production planning",
      "Synchronized live streaming with in-room AV",
      "Virtual engagement features for remote attendees",
      "Unified analytics across both formats",
      "CRM integration for all attendee data",
    ],
    process: [
      { step: 1, title: "Dual Audience Strategy", description: "Design the experience for both in-room and virtual attendees." },
      { step: 2, title: "Tech Integration", description: "Seamlessly connect physical and digital production." },
      { step: 3, title: "Unified Reporting", description: "Single ROI report covering both audience segments." },
    ],
    tools: ["Cvent", "Zoom Events", "Adobe Creative Suite", "CRM Platform"],
    outcomes: ["2x audience reach vs on-site only", "Unified engagement data", "Extended content lifespan"],
  },
  {
    slug: "seminars",
    name: "Seminars",
    icon: "BookOpen",
    category: "event-format",
    shortDescription: "Knowledge-driven corporate seminars with impactful presentation design.",
    overview:
      "We produce executive seminars and knowledge sessions that reinforce thought leadership and move decision-makers through the sales funnel.",
    included: [
      "Speaker management & coaching",
      "Presentation design (Adobe Suite)",
      "Attendee registration & comms",
      "Session recording & distribution",
      "Lead capture & CRM sync",
    ],
    process: [
      { step: 1, title: "Agenda & Speaker Planning", description: "Build a compelling agenda aligned to your business goals." },
      { step: 2, title: "Content & Design", description: "Produce branded presentations and seminar materials." },
      { step: 3, title: "Delivery & Follow-up", description: "Execute the session and nurture attendees post-event." },
    ],
    tools: ["Adobe Creative Suite", "Mailchimp", "CRM Platform"],
    outcomes: ["Qualified lead pipeline", "Thought leadership positioning", "Measured attendee ROI"],
  },
  {
    slug: "webinars",
    name: "Webinars",
    icon: "Video",
    category: "event-format",
    shortDescription: "High-conversion webinars that generate qualified B2B leads at scale.",
    overview:
      "Our webinar programmes go beyond the broadcast — we handle registration, nurture sequences, live engagement, and post-webinar lead scoring to maximise pipeline impact.",
    included: [
      "End-to-end webinar platform management",
      "Registration landing pages",
      "Pre- and post-event email sequences (Mailchimp)",
      "Live Q&A and polling management",
      "Attendee lead scoring & CRM export",
    ],
    process: [
      { step: 1, title: "Campaign Build", description: "Registration page, email sequences, and promotional assets." },
      { step: 2, title: "Live Production", description: "Host, moderate, and produce the live webinar." },
      { step: 3, title: "Lead Management", description: "Score, qualify, and route leads to the sales team." },
    ],
    tools: ["Zoom Events", "Mailchimp", "CRM Platform"],
    outcomes: ["Average 40%+ email open rate", "Qualified MQL pipeline", "On-demand content asset"],
  },
  {
    slug: "tradeshows",
    name: "Tradeshows",
    icon: "Store",
    category: "event-format",
    shortDescription: "Stand-out tradeshow presence that drives qualified foot traffic and leads.",
    overview:
      "From exhibition stand design to pre-show lead generation campaigns, we ensure your brand dominates the floor and returns measurable results.",
    included: [
      "Stand design & fabrication management",
      "Pre-show email & digital campaigns",
      "On-site lead capture (Cvent)",
      "Demo & presentation support",
      "Post-show lead nurturing",
    ],
    process: [
      { step: 1, title: "Pre-show Campaign", description: "Drive qualified attendees to your stand before the show opens." },
      { step: 2, title: "Stand & Experience", description: "Design and build a standout brand presence." },
      { step: 3, title: "Lead Follow-up", description: "Nurture captured leads immediately after the show." },
    ],
    tools: ["Cvent", "Mailchimp", "Adobe Creative Suite", "CRM Platform"],
    outcomes: ["Increased stand foot traffic", "Qualified lead pipeline", "Measurable tradeshow ROI"],
  },
  {
    slug: "roadshows",
    name: "Roadshows",
    icon: "Route",
    category: "event-format",
    shortDescription: "Multi-city roadshows that build momentum and market presence.",
    overview:
      "We manage multi-city corporate roadshows across all four regions — coordinating logistics, local marketing, venue management, and consistent brand delivery at every stop.",
    included: [
      "Multi-city logistics coordination",
      "Local venue sourcing & management",
      "City-specific email & social campaigns",
      "Consistent brand execution across all stops",
      "Consolidated cross-city ROI reporting",
    ],
    process: [
      { step: 1, title: "Route & Venue Strategy", description: "Select cities and venues aligned to your target markets." },
      { step: 2, title: "Localised Marketing", description: "Tailored campaigns for each city's audience." },
      { step: 3, title: "Multi-city Execution", description: "Deploy on-ground teams at each location simultaneously." },
    ],
    tools: ["Cvent", "Mailchimp", "Adobe Creative Suite", "CRM Platform"],
    outcomes: ["Market penetration across multiple cities", "Consistent brand message", "Cross-city ROI"],
  },
  {
    slug: "conferences-summits",
    name: "Conferences & Summits",
    icon: "Users",
    category: "event-format",
    shortDescription: "Large-scale industry conferences with precision logistics and premium production.",
    overview:
      "We deliver world-class conferences and executive summits that position your brand as an industry leader — from multi-track agendas to VIP experiences.",
    included: [
      "Full conference programme management",
      "Multi-track session coordination",
      "Keynote & speaker management",
      "Delegate registration portal (Cvent)",
      "Sponsorship fulfilment",
    ],
    process: [
      { step: 1, title: "Programme Design", description: "Build an agenda that attracts the right speakers and delegates." },
      { step: 2, title: "Production & Logistics", description: "AV, staging, catering, and all event infrastructure." },
      { step: 3, title: "Post-event Insights", description: "Comprehensive debrief and attendee data analysis." },
    ],
    tools: ["Cvent", "Adobe Creative Suite", "Zoom Events", "CRM Platform"],
    outcomes: ["Executive audience engagement", "Strong media coverage", "Qualified enterprise leads"],
  },
  {
    slug: "product-launches",
    name: "Product Launches",
    icon: "Rocket",
    category: "event-format",
    shortDescription: "High-impact product launches that create market buzz and drive pipeline.",
    overview:
      "We orchestrate product launches that generate media attention, social amplification, and qualified sales pipeline — combining event production with integrated marketing campaigns.",
    included: [
      "Launch event creative concept & production",
      "Press & media management",
      "Pre-launch demand generation campaign",
      "Live & virtual broadcast production",
      "Post-launch email nurture sequences",
    ],
    process: [
      { step: 1, title: "Launch Strategy", description: "Define the narrative, channels, and audience for maximum impact." },
      { step: 2, title: "Campaign Build", description: "Pre-launch teasers, landing pages, and media outreach." },
      { step: 3, title: "Launch Day & Beyond", description: "Execute flawlessly and sustain momentum post-launch." },
    ],
    tools: ["Adobe Creative Suite", "Mailchimp", "Zoom Events", "CRM Platform"],
    outcomes: ["Media coverage & social amplification", "Qualified pipeline generated", "Brand awareness uplift"],
  },
  {
    slug: "awards-galas",
    name: "Awards & Galas",
    icon: "Award",
    category: "event-format",
    shortDescription: "Premium awards ceremonies and corporate galas that celebrate achievement.",
    overview:
      "We produce award ceremonies and black-tie galas that elevate your brand and reward your key stakeholders — with meticulous attention to detail and luxury production values.",
    included: [
      "Venue styling & décor production",
      "Awards entry management",
      "Entertainment & awards presentation",
      "Photography & videography",
      "Post-event media & comms",
    ],
    process: [
      { step: 1, title: "Concept & Theme", description: "Develop an immersive theme aligned to your brand values." },
      { step: 2, title: "Nomination & Judging", description: "Manage the entries, judging panel, and categories." },
      { step: 3, title: "Event Night", description: "Flawless delivery of the ceremony and gala experience." },
    ],
    tools: ["Adobe Creative Suite", "Cvent", "CRM Platform"],
    outcomes: ["Elevated brand prestige", "Stakeholder recognition", "Lasting event memories"],
  },
  {
    slug: "brand-activations",
    name: "Brand Activations",
    icon: "Zap",
    category: "event-format",
    shortDescription: "Experiential brand activations that create lasting emotional connections.",
    overview:
      "We create immersive brand activation experiences that connect your brand with target audiences through interactive, memorable moments — driving brand recall and advocacy.",
    included: [
      "Experiential concept design",
      "Interactive installation production",
      "On-ground activation management",
      "Social media amplification",
      "Brand sentiment measurement",
    ],
    process: [
      { step: 1, title: "Concept Development", description: "Create an activation idea rooted in your brand story." },
      { step: 2, title: "Production & Build", description: "Design and build the physical or digital activation." },
      { step: 3, title: "Activation & Amplification", description: "Deploy the activation and amplify across social channels." },
    ],
    tools: ["Adobe Creative Suite", "CRM Platform"],
    outcomes: ["High brand recall", "Social media reach", "Direct consumer engagement"],
  },
  // Marketing solutions
  {
    slug: "crm-management",
    name: "CRM Management",
    icon: "Database",
    category: "marketing-solution",
    shortDescription: "End-to-end CRM strategy to nurture leads from event to close.",
    overview:
      "We build and manage CRM workflows that capture every lead from your events, score them, and nurture them through a structured pipeline to accelerate sales velocity.",
    included: [
      "CRM platform setup & configuration",
      "Lead capture integration from events",
      "Lead scoring models",
      "Nurture workflow automation",
      "Pipeline ROI reporting",
    ],
    process: [
      { step: 1, title: "Audit & Strategy", description: "Review your current CRM state and design the ideal workflow." },
      { step: 2, title: "Build & Integrate", description: "Configure automations and connect all event data sources." },
      { step: 3, title: "Optimise & Report", description: "Monitor pipeline health and continuously improve conversion." },
    ],
    tools: ["CRM Platform", "Mailchimp", "Cvent"],
    outcomes: ["Faster lead-to-close velocity", "Full funnel visibility", "Measurable event ROI"],
  },
  {
    slug: "demand-generation",
    name: "Demand Generation",
    icon: "TrendingUp",
    category: "marketing-solution",
    shortDescription: "Integrated demand gen campaigns that fill your event pipeline.",
    overview:
      "We design and execute multi-channel demand generation programmes that drive qualified registrations and build sustainable event attendance pipelines.",
    included: [
      "Audience targeting & segmentation",
      "Multi-channel campaign planning",
      "Email, social & paid media execution",
      "Landing page design & optimisation",
      "MQL qualification & handoff",
    ],
    process: [
      { step: 1, title: "Audience Strategy", description: "Define ICP, build segmentation, and map the buyer journey." },
      { step: 2, title: "Campaign Execution", description: "Launch across email, social, and paid media simultaneously." },
      { step: 3, title: "Lead Qualification", description: "Score and qualify leads for sales handoff." },
    ],
    tools: ["Mailchimp", "CRM Platform", "Adobe Creative Suite"],
    outcomes: ["Qualified event pipeline", "Reduced cost per attendee", "Increased CTR"],
  },
  {
    slug: "email-campaign-management",
    name: "Email Campaign Management",
    icon: "Mail",
    category: "marketing-solution",
    shortDescription: "High-performing email campaigns with proven open rates above industry averages.",
    overview:
      "We manage end-to-end email programmes for event marketing — invitation campaigns, nurture sequences, reminders, and post-event follow-ups — all optimised for maximum open rates and click-through.",
    included: [
      "Email strategy & calendar planning",
      "Copywriting & template design",
      "Mailchimp setup & automation",
      "A/B testing & optimisation",
      "Open rate & CTR reporting",
    ],
    process: [
      { step: 1, title: "Strategy & Segmentation", description: "Map the email journey and segment your audience lists." },
      { step: 2, title: "Content & Design", description: "Write and design compelling, brand-consistent emails." },
      { step: 3, title: "Send, Test & Optimise", description: "Deploy, measure, and improve every campaign." },
    ],
    tools: ["Mailchimp", "Adobe Creative Suite", "CRM Platform"],
    outcomes: ["40%+ email open rates", "Measurable CTR uplift", "Automated lead nurturing"],
  },
  {
    slug: "roi-reporting",
    name: "ROI Reporting & Analytics",
    icon: "BarChart2",
    category: "marketing-solution",
    shortDescription: "Transparent, data-driven event ROI measurement that proves business impact.",
    overview:
      "We deliver comprehensive post-event analytics reports that translate event metrics into business outcomes — from lead count to pipeline value and cost-per-acquisition.",
    included: [
      "Custom ROI dashboard build",
      "Event-to-pipeline attribution",
      "CRM data reconciliation",
      "Email & engagement analytics",
      "Executive summary reporting",
    ],
    process: [
      { step: 1, title: "KPI Framework", description: "Define what success looks like before the event." },
      { step: 2, title: "Data Collection", description: "Capture data from all touchpoints during the event." },
      { step: 3, title: "Analysis & Reporting", description: "Deliver a clear ROI report tied to business objectives." },
    ],
    tools: ["Cvent", "CRM Platform", "Mailchimp"],
    outcomes: ["Full ROI visibility", "Justified event budgets", "Data-driven future planning"],
  },
];

export default services;
