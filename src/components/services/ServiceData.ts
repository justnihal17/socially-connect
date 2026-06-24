import { BarChart3, Megaphone, Smartphone, MonitorPlay, Users, Zap, Layout, PenTool, Database, Globe, Search } from 'lucide-react';

export const servicesData = [
  {
    id: 'paid-ads',
    title: 'Paid Ads Management',
    icon: Megaphone,
    shortDescription: 'ROI-Focused Campaigns Across Search & Social Platforms',
    overview: 'We deploy capital effectively using sophisticated bidding strategies and advanced audience targeting.',
    metrics: [
      { label: 'Average ROAS', value: '3.8x' },
      { label: 'Conversion Accuracy', value: '92%' },
      { label: 'Lower CPC', value: '40%' },
      { label: 'Lead Quality Increase', value: '68%' }
    ],
    benchmarks: [
      'Proven Optimization Delivery',
      'Attribution-Certified Scale Models',
      'Programmatic Testing Systems',
      'Automated Signal Tracking'
    ],
    architectureTabs: [
      {
        id: 'buyer-intent',
        title: 'Buyer Intent Capture',
        content: 'We map the exact psychological triggers and search patterns indicative of high commercial intent, ensuring zero budget is wasted on top-of-funnel browsers when closing is the goal.',
        diagram: 'buyer-intent-diagram'
      },
      {
        id: 'semantic-match',
        title: 'Semantic Exact Matching',
        content: 'Advanced semantic analysis algorithms that interpret user queries based on context and intent rather than just literal keyword matching.',
        diagram: 'semantic-diagram'
      },
      {
        id: 'negative-keyword',
        title: 'Negative Keyword Intelligence',
        content: 'Proactive filtering system that aggressively blocks irrelevant traffic sources and non-converting search terms before they drain budget.',
        diagram: 'negative-diagram'
      },
      {
        id: 'landing-page',
        title: 'Landing Page Synchronization',
        content: 'Perfect alignment between ad copy expectations and landing page delivery, achieving maximum Quality Score and conversion rates.',
        diagram: 'landing-diagram'
      }
    ],
    advantages: [
      {
        title: 'Strategic Negative Filtering',
        benefits: ['Eliminates wasted spend immediately', 'Increases overall CTR', 'Improves lead quality'],
        workflow: 'Daily search term review -> Pattern recognition -> Cross-campaign exclusion lists.',
        examples: 'Saved a B2B SaaS client $14k/mo in irrelevant B2C traffic.',
        metrics: '-24% CPA within 14 days',
        diagram: 'filtering-diagram'
      },
      {
        title: 'Performance Max Curation',
        benefits: ['Algorithm control', 'Asset group segmentation', 'Audience signal precision'],
        workflow: 'Asset creation -> Signal grouping -> Strict ROAS bidding -> Placement exclusion.',
        examples: 'Scaled an eCommerce brand from $500/day to $4k/day spend profitably.',
        metrics: '+185% ROAS increase',
        diagram: 'pmax-curation-diagram'
      },
      {
        title: 'Precision CRO Landing Pages',
        benefits: ['Higher conversion rates', 'Lower bounce rates', 'Premium brand perception'],
        workflow: 'Heatmap analysis -> Value prop refinement -> A/B testing -> Personalization.',
        examples: 'Lifted conversion rate from 2.1% to 6.8% for a legal service client.',
        metrics: 'Tripled total inbound leads',
        diagram: 'cro-diagram'
      }
    ],
    benefits: ['Immediate traffic generation', 'Highest intent audience capture', 'Scalable revenue growth', 'Predictable customer acquisition'],
    process: [
      { step: '01', title: 'Negative & Match Diagnostic', desc: 'Deep audit of search terms and match type bleed.', objective: 'Stop financial bleed', deliverables: 'Audit Report, Restructure Plan', tools: 'Google Ads Editor, Scripts', kpiTarget: '-20% Wasted Spend', expectedOutcomes: 'Immediate ROAS lift' },
      { step: '02', title: 'Ad Copy & Extension Crafting', desc: 'Crafting the attack plan across channels.', objective: 'Maximize CTR', deliverables: 'Ad Matrix, Assets', tools: 'Figma, Sheets', kpiTarget: '+5% CTR', expectedOutcomes: 'Higher Quality Score' },
      { step: '03', title: 'Smart Bidding Optimization', desc: 'Feeding accurate conversion data back into the algorithm.', objective: 'Scale volume profitably', deliverables: 'Bid adjustments, Value tracking', tools: 'Google Tag Manager', kpiTarget: '+30% Conversions', expectedOutcomes: 'Algorithm dominance' },
      { step: '04', title: 'Unified Performance Reporting', desc: 'Cross-channel attribution and pacing dashboards.', objective: '100% Transparency', deliverables: 'Live Dashboard', tools: 'Looker Studio', kpiTarget: 'Real-time insight', expectedOutcomes: 'Strategic clarity' }
    ],
    featureCapsules: [
      { id: 'fc-01', title: 'Premium Search Structures', desc: 'Granular account architectures.', techExplanation: 'SKAG and STAG hybrid models ensuring maximum relevance connecting search query, ad copy, and landing page.', useCases: 'High CPC competitive markets', expectedResults: 'Supreme Quality Scores', impact: 'Lower CPC, Higher Ad Rank' },
      { id: 'fc-02', title: 'Merchant Center Optimization', desc: 'Feeds structured for shopping dominance.', techExplanation: 'Dynamic feed rules optimizing titles, categories, and custom labels for maximum visibility.', useCases: 'eCommerce Catalogs', expectedResults: 'Higher impression share', impact: '+40% Shopping revenue' },
      { id: 'fc-03', title: 'Dynamic Phone Call Tracking', desc: 'Offline conversion attribution.', techExplanation: 'Number insertion technology tracking which exact keyword generated the inbound phone call.', useCases: 'Local Services, High-ticket B2B', expectedResults: 'Accurate offline tracking', impact: 'True ROI visibility' }
    ],
    pricing: [
      { name: 'Local Ads Setup', price: '$2k', billing: 'mo', features: ['Complete Deliverables', 'Included Services', 'Monthly Targets', 'Reporting Access', 'Expected Outcomes'] },
      { name: 'PMax Scaling Engine', price: '$5k', billing: 'mo', features: ['Advanced Features', 'A/B Testing Details', 'Weekly Strategy Workflow', 'Scaling Framework'], isPopular: true },
      { name: 'Dominator Spend Scale', price: '$10k+', billing: 'mo', features: ['Enterprise Infrastructure', 'Dedicated Team Structure', 'Automation Layer', 'Competitor Monitoring', 'Daily Optimization System'] }
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'Supermetrics', 'Looker Studio'],
    faqs: [
      { q: 'How long until we see positive ROI?', a: 'Typically 30-60 days to stabilize and optimize ROAS.' }
    ],
    subServices: [
      {
        id: 'google-ads',
        title: 'Google Ads',
        icon: Search,
        overview: 'Capture high-intent search traffic.',
        benefits: ['Keyword-level bidding', 'Custom intent audiences', 'Granular ROI tracking'],
        process: [
          { step: '1', title: 'Keyword Research', desc: 'Finding profitable search terms.' },
          { step: '2', title: 'Ad Copywriting', desc: 'Creating high-CTR text and search ads.' },
          { step: '3', title: 'Bid Management', desc: 'Daily optimization for lowest CPA.' }
        ],
        pricing: [{ name: 'Management', price: '$1.5k+', features: ['Text Ads', 'Performance Max'] }],
        tools: ['Google Ads', 'SEMrush', 'Ahrefs'],
        faqs: [{ q: 'Do you manage PMax?', a: 'Yes, we specialize in high-margin PMax setups.' }]
      },
      {
        id: 'meta-ads',
        title: 'Meta Ads',
        icon: Users,
        overview: 'Disruptive creative scaling across Facebook & Instagram.',
        benefits: ['Broad audience targeting', 'Dynamic creative testing', 'Retargeting funnels'],
        process: [
          { step: '1', title: 'Creative Brief', desc: 'Scripting direct-response video assets.' },
          { step: '2', title: 'Testing Phase', desc: 'Validating angles and hooks.' },
          { step: '3', title: 'Scaling Phase', desc: 'Increasing budgets on winning ads.' }
        ],
        pricing: [{ name: 'Standard', price: '$2k+', features: ['Creative Strategy', 'Media Buying'] }],
        tools: ['Business Manager', 'Motion', 'TripleWhale'],
        faqs: [{ q: 'Do you provide ad creatives?', a: 'We provide creative direction and optionally produce assets.' }]
      },
      {
        id: 'youtube-ads',
        title: 'YouTube Ads',
        overview: 'Drive brand awareness and lower-funnel action through video.',
        icon: MonitorPlay,
        benefits: ['High viewability rates', 'In-Market Audience targeting', 'Low cost-per-view'],
        process: [
          { step: '1', title: 'Video Strategy', desc: 'Planning the first 5 seconds.' },
          { step: '2', title: 'Placement Targeting', desc: 'Showing ads on competitor channels.' },
          { step: '3', title: 'Conversion Tracking', desc: 'Measuring post-view actions.' }
        ],
        pricing: [{ name: 'YouTube Growth', price: '$2k+', features: ['In-Stream Ads', 'Discovery Ads'] }],
        tools: ['Google Ads', 'YouTube Studio'],
        faqs: [{ q: 'Is YouTube good for lead gen?', a: 'Yes, with standard Direct Response video formats.' }]
      },
      {
        id: 'linkedin-ads',
        title: 'LinkedIn Ads',
        icon: BarChart3,
        overview: 'B2B targeting at scale.',
        benefits: ['Account-based marketing', 'Job title targeting', 'High quality leads'],
        process: [
          { step: '1', title: 'List Building', desc: 'Defining the ideal customer profile.' },
          { step: '2', title: 'Lead Gen Forms', desc: 'Native lead capture.' },
          { step: '3', title: 'Sales Sync', desc: 'CRM integration.' }
        ],
        pricing: [{ name: 'Enterprise B2B', price: '$3k+', features: ['ABM Strategy', 'InMail Campaigns'] }],
        tools: ['LinkedIn Campaign Manager', 'HubSpot'],
        faqs: [{ q: 'Are LinkedIn Ads too expensive?', a: 'CPCs are higher, but lead quality offsets the cost in B2B.' }]
      }
    ]
  },
  {
    id: 'social-media',
    title: 'Social Media',
    icon: Smartphone,
    shortDescription: 'Community building and organic viral growth.',
    overview: 'We build cult-like communities across organic social platforms.',
    benefits: ['Increase organic reach', 'Build brand authority', 'Lower customer acquisition cost'],
    process: [
      { step: '1', title: 'Brand Voice', desc: 'Establishing tone and visual identity.' },
      { step: '2', title: 'Content Calendar', desc: 'Planning a month of engaging content.' },
      { step: '3', title: 'Community Management', desc: 'Engaging with followers daily.' }
    ],
    pricing: [
      { name: 'Essential', price: '$1k', features: ['3 Posts/Week', 'Basic Management'] },
      { name: 'Viral', price: '$3k', features: ['Daily Posting', 'Short-form Video'], isPopular: true }
    ],
    tools: ['Sprout Social', 'Canva', 'CapCut', 'Figma'],
    faqs: [
      { q: 'Who responds to comments?', a: 'Our dedicated community managers handle all interactions.' }
    ],
    subServices: [
      {
        id: 'instagram-growth',
        title: 'Instagram Growth',
        icon: Zap,
        overview: 'Scaling aesthetics and engagement on IG.',
        benefits: ['Grid curation', 'Reel virality', 'Story engagement'],
        process: [
          { step: '1', title: 'Visual Polish', desc: 'Redesigning the link-in-bio and highlights.' },
          { step: '2', title: 'Reel Hooks', desc: 'Scripting engaging short-form video.' }
        ],
        pricing: [{ name: 'IG Growth', price: '$1.5k+', features: ['Reels Production', 'Grid Strategy'] }],
        tools: ['Later', 'Mojo'],
        faqs: [{ q: 'Do you buy followers?', a: 'Never. Only 100% organic legitimate growth.' }]
      },
      {
        id: 'content-strategy',
        title: 'Content Strategy',
        icon: PenTool,
        overview: 'Developing narrative architectures.',
        benefits: ['Consistent messaging', 'Multi-format repurposing', 'Thought-leadership'],
        process: [
          { step: '1', title: 'Pillar Definition', desc: 'Defining core content buckets.' },
          { step: '2', title: 'Asset Creation', desc: 'Producing written and visual deliverables.' }
        ],
        pricing: [{ name: 'Strategy Retainer', price: '$2k+', features: ['Monthly Briefs', 'Asset Delivery'] }],
        tools: ['Notion', 'Miro'],
        faqs: [{ q: 'Do you write the copy?', a: 'Yes, our in-house copywriters handle all text.' }]
      }
    ]
  },
  {
    id: 'web-dev',
    title: 'Web & App Development',
    icon: Layout,
    shortDescription: 'High performance digital products.',
    overview: 'We build tailored digital solutions across web and mobile.',
    benefits: ['Fast load speeds', 'Custom functionality', 'Scalable architecture'],
    process: [
      { step: '1', title: 'Wireframing', desc: 'User experience mapping.' },
      { step: '2', title: 'Development', desc: 'Coding with modern frameworks.' },
      { step: '3', title: 'QA & Launch', desc: 'Rigorous testing before going live.' }
    ],
    pricing: [
      { name: 'Landing Page', price: '$3k', features: ['Single Page', 'Conversion Focus'] },
      { name: 'Full Web App', price: '$15k+', features: ['Custom Database', 'User Auth'], isPopular: true }
    ],
    tools: ['React', 'Next.js', 'Tailwind CSS', 'Node.js'],
    faqs: [
      { q: 'Do you offer post-launch support?', a: 'Yes, we have ongoing maintenance retainers available.' }
    ],
    subServices: [
      {
        id: 'frontend',
        title: 'Frontend Development',
        icon: Globe,
        overview: 'Interactive client-side applications.',
        benefits: ['Responsive design', 'Smooth animations', 'Accessible UI'],
        process: [
          { step: '1', title: 'Component Library', desc: 'Building reusable UI elements.' },
          { step: '2', title: 'Integration', desc: 'Connecting to backend APIs.' }
        ],
        pricing: [{ name: 'UI Dev', price: '$4k+', features: ['React/Vue', 'Animation Setup'] }],
        tools: ['Framer Motion', 'Storybook'],
        faqs: [{ q: 'Which framework do you use?', a: 'We primarily use React (Next.js) or Vue (Nuxt).' }]
      },
      {
        id: 'backend',
        title: 'Backend Systems',
        icon: Database,
        overview: 'Robust server architectures.',
        benefits: ['Secure data handling', 'API creation', 'Cloud scaling'],
        process: [
          { step: '1', title: 'Schema Design', desc: 'Planning the database structure.' },
          { step: '2', title: 'API Routes', desc: 'Securing endpoints and logical flows.' }
        ],
        pricing: [{ name: 'API Dev', price: '$5k+', features: ['PostgreSQL', 'Redis Caching'] }],
        tools: ['Node.js', 'PostgreSQL', 'AWS'],
        faqs: [{ q: 'Can you integrate with our existing db?', a: 'Yes, we work with legacy schemas frequently.' }]
      }
    ]
  },
  {
    id: 'seo',
    title: 'Search Optimization',
    icon: Search,
    shortDescription: 'Technical SEO and organic volume scaling.',
    overview: 'We dominate SERP rankings through technical foundation, deep content architecture, and high authority link building.',
    benefits: ['Zero-cost organic traffic', 'High transaction intent', 'Long-term compounding ROI'],
    process: [
      { step: '1', title: 'Technical Audit', desc: 'Fixing crawlability and schema errors.' },
      { step: '2', title: 'Content Mapping', desc: 'Structuring topic clusters.' },
      { step: '3', title: 'Authority Building', desc: 'Acquiring relevant backlinks.' }
    ],
    pricing: [
      { name: 'On-Page SEO', price: '$2k', features: ['Core Web Vitals', 'Metadata Check'] },
      { name: 'Full Campaign', price: '$4k+', features: ['Link Building', 'Monthly Content'], isPopular: true }
    ],
    tools: ['Ahrefs', 'Screaming Frog', 'Google Search Console', 'SurferSEO'],
    faqs: [
      { q: 'How long until we rank page 1?', a: 'Generally 3-6 months for low/medium competition queries.' }
    ],
    subServices: [
      {
        id: 'technical-seo',
        title: 'Technical SEO',
        icon: Database,
        overview: 'Under-the-hood optimization for search engines.',
        benefits: ['Faster load times', 'Better indexation', 'Structured data snippets'],
        process: [
          { step: '1', title: 'Code Review', desc: 'Optimizing DOM and scripts.' },
          { step: '2', title: 'Architecture', desc: 'Fixing silo structures and pagination.' }
        ],
        pricing: [{ name: 'Tech Fix', price: '$1.5k', features: ['Speed Opt', 'Schema Markup'] }],
        tools: ['Lighthouse', 'GTmetrix'],
        faqs: [{ q: 'Do you fix WordPress sites?', a: 'Yes, we handle Webflow, WordPress, Next.js, and Shopify.' }]
      },
      {
        id: 'content-seo',
        title: 'Content SEO',
        icon: PenTool,
        overview: 'Ranking through high-value topical authority.',
        benefits: ['Capture long-tail keywords', 'Educate buyers', 'Increase site taxonomy'],
        process: [
          { step: '1', title: 'Briefing', desc: 'Creating data-backed outlines.' },
          { step: '2', title: 'Drafting', desc: 'Writing and optimizing the actual content.' }
        ],
        pricing: [{ name: 'Content Marketing', price: '$3k+', features: ['4 Deep Articles', 'Internal Linking'] }],
        tools: ['Clearscope', 'Grammarly'],
        faqs: [{ q: 'Is the content AI generated?', a: 'No, we use AI for research, but humans write everything.' }]
      }
    ]
  }
];
