export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  country: "India" | "UAE" | "Thailand" | "Canada";
  eventType: string;
  format: "on-site" | "virtual" | "hybrid";
  description: string;
  brief: string;
  approach: string;
  tools: string[];
  image: string;
  gallery: string[];
  results: {
    attendance: number;
    leadsGenerated: number;
    roi: number;
    ctr: string;
    emailOpenRate: string;
  };
  testimonial: {
    quote: string;
    author: string;
    title: string;
    company: string;
  };
  featured?: boolean;
};

const portfolio: CaseStudy[] = [
  {
    slug: "global-tech-summit-dubai",
    title: "Global Tech Summit — Dubai",
    client: "TechForward Group",
    industry: "Technology",
    country: "UAE",
    eventType: "Conference & Summit",
    format: "hybrid",
    description: "A flagship 2-day hybrid technology summit connecting 1,200 in-person delegates with 3,000 virtual attendees worldwide.",
    brief:
      "TechForward Group needed a flagship annual summit that positioned them as the leading technology voice in the MENA region, while accommodating their global remote audience.",
    approach:
      "We designed a fully integrated hybrid experience using Cvent for registration and Zoom Events for the virtual broadcast. Adobe Creative Suite drove all brand and content production. Mailchimp campaigns achieved 47% average open rates during the 6-week pre-event marketing push.",
    tools: ["Cvent", "Zoom Events", "Adobe Creative Suite", "Mailchimp", "CRM Platform"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
      "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80",
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?w=800&q=80",
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80",
    ],
    results: {
      attendance: 4200,
      leadsGenerated: 380,
      roi: 320,
      ctr: "8.4%",
      emailOpenRate: "47%",
    },
    testimonial: {
      quote:
        "Kreative Dream delivered beyond our expectations. The hybrid format was seamless, and the lead quality from the event surpassed any previous year. Our sales team had a pipeline full within two weeks.",
      author: "Sarah Mitchell",
      title: "Chief Marketing Officer",
      company: "TechForward Group",
    },
    featured: true,
  },
  {
    slug: "pharma-roadshow-india",
    title: "National Pharma Roadshow — India",
    client: "LifeScience Innovations",
    industry: "Pharmaceuticals",
    country: "India",
    eventType: "Roadshow",
    format: "on-site",
    description: "A 10-city on-site roadshow across India introducing a new product range to 800 healthcare decision-makers.",
    brief:
      "LifeScience Innovations needed to launch a new product range to key healthcare professionals across India's major pharmaceutical markets simultaneously.",
    approach:
      "We coordinated a 10-city roadshow across Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Pune, Ahmedabad, Kolkata, Jaipur, and Chandigarh. Each city had tailored local marketing via Mailchimp. Cvent managed unified registration and all attendee data was fed directly into the CRM pipeline.",
    tools: ["Cvent", "Mailchimp", "Adobe Creative Suite", "CRM Platform"],
    image: "https://images.unsplash.com/photo-1559223607-b4d0555ae227?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
    ],
    results: {
      attendance: 820,
      leadsGenerated: 290,
      roi: 280,
      ctr: "6.2%",
      emailOpenRate: "43%",
    },
    testimonial: {
      quote:
        "The consistency across 10 cities was remarkable. Every city felt like a premium branded experience, and the lead data quality from Cvent was exceptional for our sales team.",
      author: "Rajesh Sharma",
      title: "VP Sales & Marketing",
      company: "LifeScience Innovations",
    },
  },
  {
    slug: "virtual-investor-summit-canada",
    title: "Virtual Investor Summit — Canada",
    client: "CapitalNorth Partners",
    industry: "Financial Services",
    country: "Canada",
    eventType: "Conference & Summit",
    format: "virtual",
    description: "An exclusive virtual investor summit connecting 500 institutional investors with portfolio companies across North America.",
    brief:
      "CapitalNorth needed a secure, high-production digital environment to host their annual investor relations event, replacing their cancelled in-person event during a critical fundraising period.",
    approach:
      "We delivered a premium Zoom Events virtual summit with custom branding, breakout networking rooms, and a live broadcast. A meticulously planned Mailchimp campaign series drove 68% registration-to-attendance conversion.",
    tools: ["Zoom Events", "Mailchimp", "Adobe Creative Suite", "CRM Platform"],
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=800&q=80",
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80",
    ],
    results: {
      attendance: 498,
      leadsGenerated: 120,
      roi: 410,
      ctr: "11.2%",
      emailOpenRate: "62%",
    },
    testimonial: {
      quote:
        "The virtual production quality was truly impressive — it felt as premium as our in-person events, but with far greater reach and measurable engagement data.",
      author: "Amanda Chen",
      title: "Head of Investor Relations",
      company: "CapitalNorth Partners",
    },
  },
  {
    slug: "luxury-brand-activation-bangkok",
    title: "Luxury Brand Activation — Bangkok",
    client: "Prestige Retail Group",
    industry: "Luxury Retail",
    country: "Thailand",
    eventType: "Brand Activation",
    format: "on-site",
    description: "An immersive 3-day luxury brand activation in Bangkok's premier retail district reaching 5,000 consumers.",
    brief:
      "Prestige Retail Group wanted to launch a new seasonal collection in Southeast Asia with a high-impact experiential activation that drove both immediate sales and long-term brand recall.",
    approach:
      "We created an immersive multi-sensory brand activation across three days, with bespoke installation design by our Adobe-certified creative team. Social media content produced on-site generated over 2 million impressions.",
    tools: ["Adobe Creative Suite", "CRM Platform"],
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80",
      "https://images.unsplash.com/photo-1600697395543-6c28a73d843e?w=800&q=80",
    ],
    results: {
      attendance: 5100,
      leadsGenerated: 750,
      roi: 190,
      ctr: "4.8%",
      emailOpenRate: "38%",
    },
    testimonial: {
      quote:
        "The activation genuinely exceeded our creative brief. The team's understanding of luxury brand presentation at the highest level gave us confidence from day one.",
      author: "Natasha Whitmore",
      title: "Regional Brand Director",
      company: "Prestige Retail Group",
    },
  },
  {
    slug: "b2b-tradeshow-mumbai",
    title: "B2B Manufacturing Tradeshow — Mumbai",
    client: "IndustrialEdge Corporation",
    industry: "Manufacturing",
    country: "India",
    eventType: "Tradeshow",
    format: "on-site",
    description: "A landmark tradeshow presence for IndustrialEdge at India's largest B2B manufacturing expo.",
    brief:
      "IndustrialEdge needed to transform their tradeshow presence from a standard booth to an immersive brand experience that generated qualified equipment procurement leads.",
    approach:
      "We redesigned their exhibition stand with an interactive demonstration zone, managed a pre-show email campaign via Mailchimp that drove 60% of total stand visitors, and set up a Cvent-powered lead capture station that fed directly into the CRM pipeline.",
    tools: ["Cvent", "Mailchimp", "Adobe Creative Suite", "CRM Platform"],
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1561489413-985b06da5bee?w=800&q=80",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    ],
    results: {
      attendance: 1200,
      leadsGenerated: 210,
      roi: 240,
      ctr: "7.1%",
      emailOpenRate: "41%",
    },
    testimonial: {
      quote:
        "Our stand was the talk of the show. The lead volume and quality coming from the Cvent capture to our CRM gave our sales team 3 months of follow-up pipeline.",
      author: "Priya Nair",
      title: "Marketing Director",
      company: "IndustrialEdge Corporation",
    },
  },
  {
    slug: "hybrid-awards-gala-dubai",
    title: "Industry Awards Gala — Dubai (Hybrid)",
    client: "MENA Business Council",
    industry: "Business Services",
    country: "UAE",
    eventType: "Awards & Gala",
    format: "hybrid",
    description: "A prestigious hybrid awards gala attended by 600 in-person guests and 1,500 virtual viewers across MENA.",
    brief:
      "The MENA Business Council needed to evolve their flagship annual awards from an in-person gala to a hybrid format without compromising the prestige and production value.",
    approach:
      "We delivered a gold-standard hybrid production — live gala with full broadcast quality streaming via Zoom Events for virtual viewers. The Mailchimp invitation and nomination campaign achieved a 58% open rate.",
    tools: ["Zoom Events", "Cvent", "Adobe Creative Suite", "Mailchimp", "CRM Platform"],
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80",
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    ],
    results: {
      attendance: 2100,
      leadsGenerated: 160,
      roi: 210,
      ctr: "9.3%",
      emailOpenRate: "58%",
    },
    testimonial: {
      quote:
        "The hybrid format allowed our prestige event to reach a global audience while maintaining the exclusive in-room atmosphere. A masterclass in production.",
      author: "Khalid Al-Rashidi",
      title: "Executive Director",
      company: "MENA Business Council",
    },
  },
];

export default portfolio;
