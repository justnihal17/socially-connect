/**
 * Complete rich dataset for all 10 premium services.
 */

export interface ServiceDetailData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  overviewTitle: string;
  overviewText: string;
  benefits: { title: string; desc: string }[];
  process: { step: string; title: string; desc: string }[];
  features: { title: string; desc: string }[];
  pricing: { name: string; price: string; billing: string; features: string[]; isPopular?: boolean }[];
}

export const SERVICES_CONTENT: Record<string, ServiceDetailData> = {
  "seo": {
    id: "seo",
    title: "Enterprise SEO Services",
    tagline: "Organic Acquisition",
    description: "Secure dominant rankings on high-intent search queries. We align core site architecture, programmatic indexing rules, and visual markup templates to multiply conversion actions.",
    metricValue: "440%",
    metricLabel: "Average Organic Search Traffic Growth",
    overviewTitle: "Why SEO is the ultimate compounding brand channel",
    overviewText: "Paid ads stop when budget terminates, but search rankings continue to compound in authority month-on-month. We build a double-threat search posture: lightning-fast core web vitals and long-form authority nodes tailored to search intent.",
    benefits: [
      { title: "Intent Target Alignment", desc: "We target search strings when buyers are actively choosing, which leads to immediate conversion actions over ambient browsing looks." },
      { title: "Technical Indexing Cleanups", desc: "Removal of redundant crawl paths, schema integration, and rendering optimization so search bots index your high-margin pages instantly." },
      { title: "Contextual Link Curation", desc: "We coordinate natural inbound referrers from top sector blogs, boosting key page authorities without shady or temporary tactics." }
    ],
    process: [
      { step: "01", title: "Keyword & Intent Mapping", desc: "Mapping actual buyer vocabulary, volumes, and competitive keyword maps." },
      { step: "02", title: "On-Page Technical Optimizations", desc: "Re-coding meta-tags, image alt attributes, clean headings, and fast server responses." },
      { step: "03", title: "Content Asset Injection", desc: "Publishing expert authority articles with structured data schemas." },
      { step: "04", title: "Authority Index Crawling", desc: "Inbounding high-quality contextual references and auditing search console performance weekly." }
    ],
    features: [
      { title: "Bespoke Schema Markups", desc: "Interactive product, rating, and organization JSON-LD code scripts." },
      { title: "Page Speed Engineering", desc: "Shrinking cumulative layout shifts and code size to hit pristine search scores." },
      { title: "Competitor Keyword Hijacks", desc: "Auditing direct keywords holding high organic conversion values from your sector competitors." }
    ],
    pricing: [
      { name: "Local Growth", price: "₹45,000", billing: "per month", features: ["Up to 30 Target Keywords", "On-Page Technical Setup", "4 High-Authority Backlinks", "Monthly Rank Audits"] },
      { name: "Authority Scale", price: "₹95,000", billing: "per month", features: ["Up to 100 Target Keywords", "Full Core Web Vitals Audit", "12 High-Authority Backlinks", "JSON-LD Schema Setup", "Dedicated Specialist Channel"], isPopular: true },
      { name: "Dominator tier", price: "₹1,80,000", billing: "per month", features: ["Unlimited Target Keywords", "Global Multilingual Optimization", "Premium PR Distribution", "Custom Content Hub Setup", "Weekly Briefing Calls"] }
    ],
    faqs: [
      { q: "How long does it take to see active rank improvements?", a: "High-level technical and index cleanups generally return visual changes within 14 to 30 days. Broad authority domain compound trends mature over 90 to 180 days." },
      { q: "Do you build shady or spammy backlinks?", a: "Never. All incoming references are curated via genuine publishing channels and contextual resource lists, conforming strictly to search regulations." }
    ]
  },
  "social-media": {
    id: "social-media",
    title: "Social Media Management",
    tagline: "Community Curation",
    description: "Formulate active trend playbooks, static layouts, dynamic reels, and micro-content structures engineered to grow an authentic, conversion-friendly brand community.",
    metricValue: "+180%",
    metricLabel: "average organic reach boost within 90 days",
    overviewTitle: "Stop posting content. Start engineering community.",
    overviewText: "Traditional template grids are invisible on crowded screens. We design modern vertical showreels, trend-jacking tracks, and custom visual graphics that compel viewers to tap, share, and stay engaged.",
    benefits: [
      { title: "Algorithmic Trend Curation", desc: "We track audio overlays, community shifts, and platform tags, launching custom micro-videos on time." },
      { title: "Authentic Visual Directing", desc: "Polished luxury layouts, bespoke typography margins, and professional editing patterns that look premium." },
      { title: "Conversational Management", desc: "Translating incoming comment triggers and platform messages into immediate sales pipeline connections." }
    ],
    process: [
      { step: "01", title: "Media Identity Definition", desc: "Aligning layout presets, font palettes, and main content categories." },
      { step: "02", title: "Short-Video Production Sprints", desc: "Scriptwriting, audio selection, and visual editing optimized for high repeat play counts." },
      { step: "03", title: "Strategic Platform Launch", desc: "Scheduling posts precisely at high-audience traffic windows with direct tags." },
      { step: "04", title: "Community Response Optimization", desc: "Responding to comments actively and converting active interest into purchase intents." }
    ],
    features: [
      { title: "Viral Vertical Production", desc: "Engaging hook-structures with perfect subtitle timings and screen layouts." },
      { title: "Interactive Interactive Carousels", desc: "Multi-slide story cards holding high save and share metrics." },
      { title: "Influencer Cross-Pollination", desc: "Collaborative post structures that bring third-party audiences onto your channels." }
    ],
    pricing: [
      { name: "Starter Curation", price: "₹35,000", billing: "per month", features: ["12 Grid Assets / month", "4 Vertical Reels script + edits", "Hashtag & Curation Audit", "Monthly Report Sheet"] },
      { name: "Growth Ecosystem", price: "₹75,000", billing: "per month", features: ["24 Grid Assets / month", "10 Vertical Reels", "Interactive Comment Answering", "Stories & Micro-Teasers", "2 Collaborative Posts"], isPopular: true },
      { name: "Omnipresident Scale", price: "₹1,50,000", billing: "per month", features: ["Unlimited Grid Assets", "20 Premium Edited Reels", "Full Brand Identity Curation", "Multi-Account Moderation", "Bi-Weekly Strategy Calls"] }
    ],
    faqs: [
      { q: "Do you shoot the raw video sets yourself?", a: "We provide complete storyboard blueprints, scripts, and editing loops. Brands can share rough capture tapes, and our team converts them into high-conversion vertical layouts." },
      { q: "Which channels do you prioritize?", a: "We analyze your audience and prioritize Instagram, YouTube Shorts, LinkedIn, or TikTok depending on visual target zones." }
    ]
  },
  "web-development": {
    id: "web-development",
    title: "High Performance Web & App Dev",
    tagline: "Custom Engineering",
    description: "Develop ultra-fast, visually elite web applications using modern, highly responsive frameworks like React 19, Next.js, and Tailwind CSS. Built to out-load and out-convert your competition.",
    metricValue: "< 1.5s",
    metricLabel: "interactive paint load times for high page-rank",
    overviewTitle: "Your code architecture defines your conversion bounds",
    overviewText: "A half-second delay on image renders triggers immediate cart abandons. We replace slow, outdated drag-and-drop templates with beautiful custom scripts, lightweight bundles, and fluid, intuitive user flows.",
    benefits: [
      { title: "Ultra-Fluid Animations", desc: "Staggered transitions and hover reveals that reflect professional prestige." },
      { title: "Bulletproof Security Layers", desc: "Robust hosting setups, optimized database hooks, SSL standards, and strict cross-origin rules." },
      { title: "Interactive Responsive Grids", desc: "Fluid design tokens that look stunning on monitors, tablets, and mobile browsers alike." }
    ],
    process: [
      { step: "01", title: "UI Wireframing & Tokens", desc: "Developing exact typographic ratios, color pallets, and page sequences." },
      { step: "02", title: "Custom Coding Sprints", desc: "Clean component logic, fast asset loading, and server routing loops." },
      { step: "03", title: "Core Web Vital Auditing", desc: "Running direct tests on mobile scores to exceed 95% mobile ranks." },
      { step: "04", title: "Global CDN Launch", desc: "Deploying secure configurations. Establishing monitoring alerts for maximum uptime." }
    ],
    features: [
      { title: "Vermal CSS/HTML Weighting", desc: "Ultra-lean CSS configurations preventing bloat during browser paint loops." },
      { title: "Dynamic API Proxies", desc: "Hiding your secret API keys behind clean full-stack server endpoints." },
      { title: "Full SEO Schema Embeds", desc: "Automatic search robot markup parsing systems built into every page layout." }
    ],
    pricing: [
      { name: "Single Page App", price: "₹65,000", billing: "per project", features: ["React 19 & Vite Setup", "Up to 5 Content Cards", "Pristine SEO Architecture", "30 Days Active Maintenance"] },
      { name: "Corporate Portal", price: "₹1,40,000", billing: "per project", features: ["Next.js Dynamic Routing", "Up to 15 Optimized Panels", "Custom CMS Integration", "Core Web Vital Score > 95", "90 Days Extended Coverage"], isPopular: true },
      { name: "Enterprise Custom", price: "On Request", billing: "custom contact", features: ["Bespoke Micro-Frontend Systems", "Full Database Custom Setup", "Automated Load Testing", "Direct Slack Core Dev Access", "1 Year Ongoing Maintenance SLA"] }
    ],
    faqs: [
      { q: "Can we manage the page content ourselves after launch?", a: "Yes, we integrate clear headless CMS systems that let your teams easily update text copy, images, and posts in seconds." },
      { q: "Are your layouts responsive across all devices?", a: "Absolutely. We test layouts against multiple mobile screen orientations and desktop resolutions for a seamless user experience." }
    ]
  },
  "shopify": {
    id: "shopify",
    title: "Shopify Development & CRO",
    tagline: "E-Commerce Optimization",
    description: "Scale your merchant transactions using optimized collection blocks, high-conviction cart modules, and custom headless checkout integrations.",
    metricValue: "+38%",
    metricLabel: "Average Checkout Completion Leap",
    overviewTitle: "Frictionless funnels scale transaction volumes",
    overviewText: "E-commerce success relies heavily on your cart sequence length. Our team optimizes product page sizes, incorporates lightning-fast dynamic upsell prompts, and builds highly responsive mobile drawer layouts.",
    benefits: [
      { title: "One-Tap Add and Upsell", desc: "Removing excessive intermediate screens to keep buyers focused on payment completion." },
      { title: "Advanced Analytics Hooks", desc: "Custom pixel events track drops at specific points, enabling targeted retargeting." },
      { title: "Fluid Mobile Drawer Carts", desc: "A checkout experience optimized for touch targets, ensuring seamless purchases." }
    ],
    process: [
      { step: "01", title: "Theme Diagnostic Review", desc: "Auditing page load limits, slow app scripts, and layout shifts." },
      { step: "02", title: "High-Conviction Conversion Redesign", desc: "Rebuilding product grids, checkout drawers, and value benefit blocks." },
      { step: "03", title: "Target App Minimization", desc: "Replacing heavy apps with clean, lightweight native code scripts." },
      { step: "04", title: "Live A/B Validation", desc: "Split-testing button colors, margins, and sticky checkout bars to find optimal setups." }
    ],
    features: [
      { title: "Fast Checkout Panels", desc: "Clean cart workflows designed to maximize instant payments." },
      { title: "Custom Shopify Liquid Coding", desc: "Bespoke custom sections that let you modify themes without app bloat." },
      { title: "Wholesale & Tiered Pricing Rules", desc: "Automated discounts and bulk purchase prompts on product pages." }
    ],
    pricing: [
      { name: "Shopify Launchpad", price: "₹55,000", billing: "one-time setup", features: ["Premium Theme Configuration", "Up to 50 Initial Products", "Google Merchant Center Sync", "Responsive Mobile Drawer Cart"] },
      { name: "E-Com Scaling System", price: "₹1,20,000", billing: "one-time setup", features: ["Bespoke Liquid Custom Sections", "Advanced Metafield Configurations", "Checkout CRO Integration", "Automated Upsell Funnels", "60 Days Active Support"], isPopular: true },
      { name: "Headless E-Com Setup", price: "₹2,50,000", billing: "one-time setup", features: ["Bespoke React/Shopify Storefront", "0.5s Instant Page Loads", "Custom Payment Integrations", "Multi-Store Global Sync", "Priority Lifetime Support"] }
    ],
    faqs: [
      { q: "Will theme optimizations break our existing apps?", a: "We audit app weights first and carefully rewrite redundant app code into lean native scripts, ensuring no loss of features." },
      { q: "Do you set up shipping and tax rules?", a: "Yes, we handle the complete back-end setup, automated payments, taxes, and domestic/international delivery integrations." }
    ]
  },
  "google-ads": {
    id: "google-ads",
    title: "Performance & Growth Ads",
    tagline: "Paid Acquisition",
    description: "Capture high-intent traffic precisely. We build semantic search campaigns, optimized shopping setups, and targeted remarketing clusters that lower acquisition costs.",
    metricValue: "3.8x",
    metricLabel: "average ROAS (Return on Ad Spend) across client profiles",
    overviewTitle: "Target the query, capture the buyer intent",
    overviewText: "Generic banner ads often miss the mark. Google Ads connect your products with customers actively looking to buy. We use semantic exact-matching, smart negative bid structures, and custom-designed target landing pages.",
    benefits: [
      { title: "Strategic Negative Filtering", desc: "Excluding non-buying search logs to protect budget from unqualified clicks." },
      { title: "Performance Max Curation", desc: "Coordinating quality visual assets and exact targets to maximize Google's automated scaling." },
      { title: "Precision CRO Landing Pages", desc: "Bespoke, high-matching landing content that drives immediate purchase intent." }
    ],
    process: [
      { step: "01", title: "Negative & Match Diagnostic", desc: "Filtering high-affinity keywords and removing wasteful search queries." },
      { step: "02", title: "Ad Copy & Extension Crafting", desc: "Developing powerful headlines and dynamic extensions that drive high CTRs." },
      { step: "03", title: "Smart Bidding Optimization", desc: "Setting up precise target CPA/ROAS parameters to scale budgets efficiently." },
      { step: "04", title: "Unified Performance Reporting", desc: "Direct dashboard access with transparent leads, conversions, and ad spend metrics." }
    ],
    features: [
      { title: "Premium Search Structures", desc: "Single-intent ad groups ensuring precise message alignment and performance." },
      { title: "Merchant Center Optimization", desc: "Structuring product catalog feeds to secure dominant rankings, views, and CTRs." },
      { title: "Dynamic Phone Call Tracking", desc: "Custom call scripts map offline leads back to their exact keyword source." }
    ],
    pricing: [
      { name: "Local Ads Setup", price: "₹30,000", billing: "per month", features: ["Campaign Audit & Restructure", "Up to ₹1,00,000 Spends Managed", "Keyword Research", "Monthly Progress Report"] },
      { name: "PMax Scaling Engine", price: "₹65,000", billing: "per month", features: ["Search + Performance Max Handling", "Up to ₹5,00,000 Spends Managed", "Custom Ads Graphics", "A/B Landing Page Testing", "Weekly Strategy Calls"], isPopular: true },
      { name: "Dominator spend scale", price: "₹1,20,000", billing: "per month", features: ["Enterprise Spend Management", "Custom Merchant Feed Setup", "Dynamic Competitor Bid Sync", "Daily Budget Adjustments", "Direct Slack Dev Channel"] }
    ],
    faqs: [
      { q: "Is the advertising budget included in your management fee?", a: "No, ad spends are billed directly to your corporate payment profiles, keeping our service fees completely transparent." },
      { q: "How do we track off-line lead requests?", a: "We install automatic click-to-call scripts and offline data connectors, mapping phone queries back to the exact keyword sources that drove them." }
    ]
  },
  "amazon-marketing": {
    id: "amazon-marketing",
    title: "Amazon Ads & Storefronts",
    tagline: "Marketplace Command",
    description: "Secure dominant visibility inside Amazon. We manage PPC bids, optimize product styling, construct high-end storefront layouts, and scale review counts.",
    metricValue: "340%",
    metricLabel: "Average Marketplace Revenue Expansion",
    overviewTitle: "Convert searchers inside the world's retail engine",
    overviewText: "Shoppers land on Amazon with credit cards ready to buy. We design beautiful, structured brand storefronts, optimize search metadata (ACOS), and build high-conversion A+ layouts that outrank competitors.",
    benefits: [
      { title: "ACOS Optimization Systems", desc: "Lowering product promotion costs while scaling conversion volume across terms." },
      { title: "High-End E-Commerce Content", desc: "Custom infographics and visual descriptions that clearly explain unique features and reduce returns." },
      { title: "Amazon SEO & Indexing", desc: "Optimizing backend search terms and listings to secure organic rankings." }
    ],
    process: [
      { step: "01", title: "ACOS Diagnostic Audit", desc: "Reviewing ad performance, bid waste, and category conversion rates." },
      { step: "02", title: "Product Styling Overhauls", desc: "Redesigning graphics, main features, and backend keyword descriptors." },
      { step: "03", title: "Strategic PPC Campaign Setup", desc: "Structuring targeted brand defense and competitor-focused keyword groups." },
      { step: "04", title: "Unified Monthly Catalog Audits", desc: "Running reviews of store stock and pricing triggers to maintain maximum profitability." }
    ],
    features: [
      { title: "Elite A+ Content Styling", desc: "Visual comparison grids and custom product narratives designed to maximize conversions." },
      { title: "Targeted Brand Protection", desc: "Bespoke bidding strategies that block competitors from hijacking your brand search traffic." },
      { title: "Storefront Layout Design", desc: "Building modular storefront layout sections that showcase your entire product ecosystem." }
    ],
    pricing: [
      { name: "Listing Optimize Pack", price: "₹40,000", billing: "one-time setup", features: ["Up to 10 Key SKU Enhancements", "A+ Content Graphic Layouts", "Keyword & Catalog Index Audit", "Competitor Price Analysis"] },
      { name: "Marketplace PPC Scale", price: "₹70,000", billing: "per month", features: ["Spikes in High Affinity Search PPC", "Up to 50 Dedicated SKU Management", "ACOS Compression Targets", "Visual Infographics Suite", "Dedicated Support Specialist"], isPopular: true },
      { name: "Omni-Channel Retail tier", price: "₹1,40,000", billing: "per month", features: ["Unlimited SKU Portfolio Management", "Global Marketplace Strategy", "Direct Amazon Vendor Support", "Advanced Custom Storefront Design", "Weekly Performance Calls"] }
    ],
    faqs: [
      { q: "What ACOS targets do you guarantee?", a: "While categories vary, our goal is always to maximize overall store profitability, typically reducing ACOS by 15-25% within the first 60 days." },
      { q: "Do you manage listing hijackers?", a: "Yes, we monitor and coordinate with Amazon Brand Registry to quickly remove unauthorized sellers and protect your listings." }
    ]
  },
  "influencer": {
    id: "influencer",
    title: "Influencer Curation Loops",
    tagline: "Affinity Amplification",
    description: "Launch targeted micro-influencer endorsement campaigns. We manage legal briefs, source relevant creators, and track direct ROI performance metrics.",
    metricValue: "8x",
    metricLabel: "Average Campaign Return on Engagement",
    overviewTitle: "Build real affinity, not shallow sponsor labels",
    overviewText: "Standard sponsored posts often fail to engage target shoppers. We pair your brand with creators whose content style seamlessly fits, creating co-branded vertical video integrations that drive genuine interest and action.",
    benefits: [
      { title: "Sustained Trust Building", desc: "Placing your products in natural content contexts that drive high-intent store visits." },
      { title: "Authentic Creator Alignment", desc: "Matching your products with creators whose demographic engagement trends perfectly fit your target." },
      { title: "Legal & Logistics Management", desc: "We manage legal clearances, sample shipping, raw files, and content validation." }
    ],
    process: [
      { step: "01", title: "Target Persona Alignment", desc: "Reviewing audience demographic profiles and content categories." },
      { step: "02", title: "Creator Selection & Validation", desc: "Auditing accounts for real engagement metrics and weeding out bot activity." },
      { step: "03", title: "Asset Pipeline Coordination", desc: "Drafting script briefs, coordinate samples, and managing content review loops." },
      { step: "04", title: "Launch & Re-targeting Loops", desc: "Re-publishing best-performing influencer clips as high-conversion paid ads." }
    ],
    features: [
      { title: "Smart Engagement Filters", desc: "Deep vetting tools that verify real, active comment ratios before any budget commitment." },
      { title: "Co-Branded Dark Posting", desc: "Running paid ads directly from high-performing creator profiles to target audience segments." },
      { title: "Direct Attributable Links", desc: "Tracking sales and interest accurately with custom links and coupon systems." }
    ],
    pricing: [
      { name: "Nano Influencer Pack", price: "₹45,000", billing: "per campaign", features: ["15 Targeted Nano Creators", "Custom Script Briefs", "Sample Distribution Logistics", "Comprehensive Content Analytics"] },
      { name: "Micro-Creator Loop", price: "₹90,000", billing: "per campaign", features: ["10 Quality Verified Micro Creators", "Full Legal Clearance Licensing", "Co-Branded Paid Ad Setup", "Dynamic Promo Link Tracking", "Creator Strategy Manager"], isPopular: true },
      { name: "Celebrity Brand Syndicate", price: "On Request", billing: "custom schedule", features: ["Exclusive Tier 1 Talent Sourcing", "Long-Term Brand Ambassador Agreements", "Custom Storyboarding Systems", "PR Event Activations", "Continuous Retargeting Funnels"] }
    ],
    faqs: [
      { q: "How do you detect fake creator followers?", a: "We run deep audits on audience geography, comment-to-like metrics, and history patterns, weeding out profiles with bot engagement traces." },
      { q: "Do we retain rights to have raw creator files?", a: "Yes, our contract templates ensure brands secure rights to run performance ads with creator footage for 90-180 days." }
    ]
  },
  "linkedin": {
    id: "linkedin",
    title: "LinkedIn Corporate Growth",
    tagline: "Corporate Authority",
    description: "Establish elite industry authority. We build structured B2B authority content, manage senior executive personal profiles, and scale corporate sales pipelines.",
    metricValue: "280%",
    metricLabel: "Average Increase in B2B Qualified Leads",
    overviewTitle: "Your industry perspective is your premium advantage",
    overviewText: "Standard corporate news rarely drives action. We turn tech-sector capabilities, company milestones, and insights into high-engagement articles and graphics optimized for LinkedIn's feed metrics.",
    benefits: [
      { title: "C-Suite Profile Positioning", desc: "Highlighting executive expertise with premium messaging that builds industry trust." },
      { title: "Qualified B2B Pipe Leads", desc: "Connecting directly with founders, CEOs, and primary company decision-makers." },
      { title: "Strategic Employer Branding", desc: "Highlighting corporate achievements and workplace culture to attract top talent." }
    ],
    process: [
      { step: "01", title: "Authority Theme Definition", desc: "Defining clear industry perspectives, corporate goals, and messaging styles." },
      { step: "02", title: "Narrative Content Sprints", desc: "Writing insightful thought leadership posts, visual carousels, and case summaries." },
      { step: "03", title: "Target Network Optimization", desc: "Connecting organically with target buyers, founders, and major decision-makers." },
      { step: "04", title: "Conversion Pipeline Sync", desc: "Setting up seamless tracking to route profile visits directly into your sales pipelines." }
    ],
    features: [
      { title: "Executive Profile Overhauls", desc: "Rewriting bios, banners, and featured cards with cohesive, authoritative branding." },
      { title: "Premium Visual Carousels", desc: "Beautiful typography and clear visual hierarchy optimized to maximize clicks." },
      { title: "B2B Outreach Playbooks", desc: "Polished message templates designed to start genuine business relationships." }
    ],
    pricing: [
      { name: "Executive Voice", price: "₹45,000", billing: "per month", features: ["8 Authority Posts / month", "1 Premium Visual Carousel", "Full Profile Bio Redesign", "Target Network Connection Scale"] },
      { name: "Corporate Command Pack", price: "₹85,000", billing: "per month", features: ["16 Authority Posts / month", "4 Premium Visual Carousels", "Up to 2 Executive Bios Handled", "Inbound Pipeline Setup", "Monthly Analytics Dashboard"], isPopular: true },
      { name: "Enterprise B2B Pipeline", price: "₹1,60,000", billing: "per month", features: ["Unlimited Authority Posts", "8 Premium Visual Carousels", "Up to 5 Executive Bios Managed", "Advanced Lead Generation Setup", "Strategic PR Support"] }
    ],
    faqs: [
      { q: "How much time is required from our leadership?", a: "Very little. We conduct simple bi-weekly interviews to capture your insights and turn them into finished thought leadership content." },
      { q: "Do you run LinkedIn paid marketing?", a: "Yes, we coordinate LinkedIn Ads targeted by title, industry, and company parameters alongside your organic content." }
    ]
  },
  "content-marketing": {
    id: "content-marketing",
    title: "High Conviction Content",
    tagline: "Intellectual Authority",
    description: "Write high-converting whitepapers, curated brand blogs, weekly newsletters, and deep industry teardowns that drive real organic growth.",
    metricValue: "62%",
    metricLabel: "Reduction in Buyer Conversion Timelines",
    overviewTitle: "Educated readers make higher-margin buyers",
    overviewText: "Thin, AI-generated blog posts are ignored by high-value buyers. We compile deep industry analysis, detailed case write-ups, and newsletters that answer difficult user questions and build real brand authority.",
    benefits: [
      { title: "Shorter Enterprise Sales Cycles", desc: "Educating and building trust with prospects before your first sales conversation." },
      { title: "Dynamic Product Value Curation", desc: "Clearly explaining compound systems, technical advantages, and core ROI models." },
      { title: "Compounding Traffic Assets", desc: "Creating timeless, authoritative content guides that rank high in search listings for years." }
    ],
    process: [
      { step: "01", title: "Topic Resonance Research", desc: "Identifying your prospects' primary technical questions and points of interest." },
      { step: "02", title: "Deep Research Writing", desc: "Compiling detailed content outlines, case studies, and reference data." },
      { step: "03", title: "Technical Visual Layout", desc: "Incorporating high-end diagrams, layouts, and typography to maximize readability." },
      { step: "04", title: "Strategic Network Launch", desc: "Distributing finished assets across social channels, newsletters, and PDF hubs." }
    ],
    features: [
      { title: "PDF Guide Formatting", desc: "Visually polished whitepapers designed to generate quality downloads and leads." },
      { title: "Newsletter Optimization", desc: "Structuring template designs that deliver high open and click-through rates." },
      { title: "Topic Cluster Modeling", desc: "Organizing interrelated authority articles to establish deep search value." }
    ],
    pricing: [
      { name: "Insight Pack", price: "₹40,000", billing: "per month", features: ["4 Authority Blog Articles", "2 Specialized Newsletters", "Keyword Research Blueprint", "Basic Schema Optimization"] },
      { name: "Authority Columnist", price: "₹85,000", billing: "per month", features: ["8 Authority Blog Articles", "4 Specialized Newsletters", "1 Comprehensive Whitepaper Guide", "Bespoke Visual Infographics", "Content Distribution Playbook"], isPopular: true },
      { name: "Enterprise Publisher", price: "₹1,60,000", billing: "per month", features: ["Unlimited Blog & Column Assets", "8 Specialized Newsletters", "3 Comprehensive Whitepaper Guides", "Full PR Curation Support", "Dedicated Strategist Channel"] }
    ],
    faqs: [
      { q: "Is your written content completely unique?", a: "Yes. All content is thoroughly researched, crafted by subject specialists, and double-checked to meet rigorous quality standards." },
      { q: "Do you handle distribution?", a: "We build the distribution templates and coordinate publishing schedules across your site, social platforms, and email lists." }
    ]
  },
  "graphic-design": {
    id: "graphic-design",
    title: "Elite Brand Identity & Design",
    tagline: "High Curation Graphics",
    description: "Establish elite brand positioning. We craft bespoke vector logotypes, cohesive typography palettes, custom color guidelines, and full corporate pitch collaterals.",
    metricValue: "100%",
    metricLabel: "vector-first responsive layouts ready for global print & screen",
    overviewTitle: "Visual standards govern premium positioning",
    overviewText: "Generic, placeholder logos fail to command attention. We build distinctive, responsive visual identity systems. Our designs utilize custom grids, luxury-grade color pairings, and timeless typography layouts.",
    benefits: [
      { title: "Authentic Visual Dominance", desc: "Establishing an elite aesthetic presence that sets your brand apart in crowded fields." },
      { title: "Perfect Multi-Channel Usability", desc: "Clean vector layouts designed to look stunning on mobile screens, packaging, or retail boards." },
      { title: "Comprehensive Design Handbooks", desc: "Clear guidelines for margins, logo options, and color palettes that keep your brand consistent." }
    ],
    process: [
      { step: "01", title: "Archetype Brand Diagnostic", desc: "Analyzing your competitive landscape, brand personality, and visual targets." },
      { step: "02", title: "Vector Style Conceptualization", desc: "Drafting varied, high-concept visual directions and custom typographies." },
      { step: "03", title: "System Guideline Manual Team", desc: "Refining details and building clear rule handbooks for typography, offsets, and colors." },
      { step: "04", title: "Unified Asset Pack Export", desc: "Delivering complete vector formats, fonts, templates, and collateral source files." }
    ],
    features: [
      { title: "Responsive Logotype Systems", desc: "Alternative logo options optimized to look crisp on everything from tiny avatars to huge billboards." },
      { title: "Luxury Color Palettes", desc: "Sophisticated, high-contrast color systems tested for accessibility and display clarity." },
      { title: "Corporate Pitch Decks", desc: "High-end corporate presentations designed to match your brand's unique style." }
    ],
    pricing: [
      { name: "Logotype Core", price: "₹45,000", billing: "one-time setup", features: ["Custom Vector Logotype", "Primary Typography Palette", "Unified Visual Color Guidelines", "Files ready in Vector & PNG formats"] },
      { name: "Full Visual System", price: "₹1,10,000", billing: "one-time setup", features: ["Full Responsive Logo Options", "Comprehensive Brand Style Handbook", "Bespoke Corporate Presentation Deck", "Dynamic Business Stationery set", "60 Days Active Support"], isPopular: true },
      { name: "Global Enterprise Identity", price: "₹2,20,000", billing: "one-time setup", features: ["Comprehensive Global Brand Alignment", "Timeless Custom Font Design additions", "Complete Multi-Channel Assets packaging", "Exclusive packaging design blueprints", "Direct Director Access"] }
    ],
    faqs: [
      { q: "Who owns the rights to the designed assets?", a: "Your brand retains 100% intellectual property ownership upon project completion and deliverable transfer." },
      { q: "Can we request revisions during design?", a: "Yes, our process includes structured review rounds, allowing your team to refine concepts to meet your exact targets." }
    ]
  }
};
