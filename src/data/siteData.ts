export interface ServiceSubtopic {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ServiceCategory {
  id: string;
  categoryNumber: string;
  title: string;
  tagline: string;
  buildingName: string;
  architecturalStyle: string;
  problemSolved: string;
  zevoDialogue: string;
  characterImg: string;
  subtopics: ServiceSubtopic[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'digital-development',
    categoryNumber: 'CATEGORY 01',
    title: 'DIGITAL DEVELOPMENT',
    tagline: 'High-performance web, app and platform architecture built with precision.',
    buildingName: 'Web & App Hub',
    architecturalStyle: 'White geometric prism towers linked by red lightbridges',
    problemSolved: 'Fast, secure websites and mobile apps engineered to scale your business smoothly.',
    zevoDialogue: '“Clean code, living platforms. Every pixel moves with purpose.”',
    characterImg: '/assets/mascot/zevo-laptop-code.png',
    subtopics: [
      {
        id: 'website-development',
        title: 'Website Development',
        description: 'Modern, high-speed official websites optimized for search rankings and visitor conversion.',
        deliverables: ['Custom Jamstack & CMS', 'Next-gen responsive engineering', 'Ultra-fast Core Web Vitals', 'SEO structured markup']
      },
      {
        id: 'web-application-development',
        title: 'Web Application Development',
        description: 'Scalable cloud web applications featuring interactive dashboards and real-time collaboration.',
        deliverables: ['Cloud APIs & Microservices', 'Real-time collaborative interfaces', 'Enterprise role security', 'High-throughput database engines']
      },
      {
        id: 'mobile-application-development',
        title: 'Mobile Application Development',
        description: 'Native and cross-platform mobile apps for iOS and Android with smooth gestures and offline sync.',
        deliverables: ['iOS & Android cross-platform solutions', 'Offline-first database sync', 'Biometric login authentication', 'Push notification pipelines']
      }
    ]
  },
  {
    id: 'business-solutions',
    categoryNumber: 'CATEGORY 02',
    title: 'BUSINESS SOLUTIONS',
    tagline: 'Custom business engines and management systems that eliminate chaos and friction.',
    buildingName: 'Operations Center',
    architecturalStyle: 'Floating modular platforms connected by red conduit arches',
    problemSolved: 'Custom business software and ERP systems that automate manual operations and connect teams.',
    zevoDialogue: '“Connecting your tools makes your team move ten times faster.”',
    characterImg: '/assets/mascot/zevo-business-servers.png',
    subtopics: [
      {
        id: 'custom-business-software',
        title: 'Custom Business Software',
        description: 'Bespoke software tailored around your unique workflow without restrictive subscription templates.',
        deliverables: ['Tailor-made software engines', 'Bespoke operational tooling', 'Data ingestion & reports', 'Legacy software modernization']
      },
      {
        id: 'business-management-systems',
        title: 'Business Management Systems',
        description: 'Centralized ERP and CRM portals providing unified operational visibility across all departments.',
        deliverables: ['Unified operational control centers', 'Team role-based dashboards', 'Automated inventory tracking', 'Real-time financial analytics']
      },
      {
        id: 'workflow-and-process-solutions',
        title: 'Workflow and Process Solutions',
        description: 'Smart pipelines that route approvals and accelerate project velocity across distributed teams.',
        deliverables: ['Automated approval escalations', 'Zero-friction team handoffs', 'SLA monitoring dashboards', 'Standardized compliance workflows']
      }
    ]
  },
  {
    id: 'ai-and-automation',
    categoryNumber: 'CATEGORY 03',
    title: 'AI & AUTOMATION',
    tagline: 'Practical machine intelligence and autonomous processing that unlock compound speed.',
    buildingName: 'AI & Bot Lab',
    architecturalStyle: 'White hemispherical lattice illuminated by red neural gateways',
    problemSolved: 'Smart AI assistants, intelligent data bots, and automated workflows that eliminate repetitive work.',
    zevoDialogue: '“Smart automation takes care of repetitive tasks effortlessly.”',
    characterImg: '/assets/mascot/zevo-cloud-ai.png',
    subtopics: [
      {
        id: 'ai-powered-solutions',
        title: 'AI-Powered Solutions',
        description: 'Custom AI copilot tools, semantic search engines, and automated document analysis trained on your data.',
        deliverables: ['Custom LLM integrations & RAG', 'Automated invoice & doc parsing', 'Predictive business heuristics', 'Context-aware AI copilot interfaces']
      },
      {
        id: 'business-process-automation',
        title: 'Business Process Automation',
        description: 'Autonomous software bots handling scheduled data entry, system reconciliation, and multi-app syncing.',
        deliverables: ['Event-driven automated triggers', 'Zero-error data reconciliation', 'Automated customer support queues', 'Multi-app sync pipelines']
      },
      {
        id: 'intelligent-integrations',
        title: 'Intelligent Integrations',
        description: 'Resilient API bridges connecting payment gateways, CRMs, logistics software, and custom systems.',
        deliverables: ['Resilient webhook orchestration', 'Custom API middleware layers', 'Data transformation & validation gates', 'Fault-tolerant message queues']
      }
    ]
  },
  {
    id: 'digital-experience-and-growth',
    categoryNumber: 'CATEGORY 04',
    title: 'DIGITAL EXPERIENCE & GROWTH',
    tagline: 'Intuitive user experiences and digital roadmaps that turn customers into brand evangelists.',
    buildingName: 'Design & Growth Studio',
    architecturalStyle: 'Cantilevered white galleries overlooking bright red atmospheric portals',
    problemSolved: 'User-centric UI/UX design, technical SEO, and IT consulting to drive adoption and commercial growth.',
    zevoDialogue: '“Crafting intuitive digital experiences that your customers love.”',
    characterImg: '/assets/mascot/zevo-experience-vr.png',
    subtopics: [
      {
        id: 'ui-ux-design',
        title: 'UI/UX Design',
        description: 'Intuitive design systems, interactive prototypes, and behavioral user journey mapping that boost engagement.',
        deliverables: ['Comprehensive Figma design systems', 'Interactive micro-interaction prototypes', 'Behavioral user journey mapping', 'Accessibility (WCAG) compliance']
      },
      {
        id: 'digital-marketing',
        title: 'Digital Marketing & SEO',
        description: 'Conversion rate optimization (CRO) and organic search foundations that bring qualified business traffic.',
        deliverables: ['Conversion rate optimization', 'Technical programmatic SEO foundations', 'Campaign attribution telemetry', 'Data-backed landing page experiments']
      },
      {
        id: 'it-consulting',
        title: 'IT Consulting & Strategy',
        description: 'Pragmatic technical advisory, cloud infrastructure architecture, and roadmapping for ambitious founders.',
        deliverables: ['Technology stack audits & selection', 'Cloud migration & cost optimization', 'Engineering roadmap blueprints', 'Scalability & failover strategies']
      }
    ]
  }
];

// Universal, simple, clean steps applicable to all services
export const WORK_STAGES = [
  {
    step: '01',
    title: 'Understanding the Idea',
    shortTitle: 'Idea Discovery',
    description: 'We listen to your vision, goals, and needs to understand what you want to achieve.',
    deliverable: 'Clear project scope and goals',
    dialogue: '“Every great build starts with an honest question.”',
    characterImg: '/assets/mascot/zevo-step-idea.png'
  },
  {
    step: '02',
    title: 'Discovering the Problem',
    shortTitle: 'Problem Analysis',
    description: 'We review existing challenges to ensure we fix the root problem effectively.',
    deliverable: 'Solution blueprint and priority list',
    dialogue: '“Finding the real friction point unlocks breakthroughs.”',
    characterImg: '/assets/mascot/zevo-step-magnify.png'
  },
  {
    step: '03',
    title: 'Planning the Solution',
    shortTitle: 'Architecture Plan',
    description: 'We create a straightforward roadmap and technical plan so work begins smoothly.',
    deliverable: 'Step-by-step roadmap and timeline',
    dialogue: '“A clear plan means we build once and build right.”',
    characterImg: '/assets/mascot/zevo-step-plan.png'
  },
  {
    step: '04',
    title: 'Designing the Experience',
    shortTitle: 'UI/UX Design',
    description: 'We design easy-to-use, modern layouts that make your product pleasant for users.',
    deliverable: 'User-friendly layouts and visual designs',
    dialogue: '“Great design makes everything simple to use.”',
    characterImg: '/assets/mascot/zevo-step-build.png'
  },
  {
    step: '05',
    title: 'Developing Technology',
    shortTitle: 'Agile Engineering',
    description: 'We write clean, reliable code and test everything to ensure top speed and security.',
    deliverable: 'Fully tested, working solution',
    dialogue: '“Clean code, built to work reliably every day.”',
    characterImg: '/assets/mascot/zevo-step-boost.png'
  },
  {
    step: '06',
    title: 'Delivering & Improving',
    shortTitle: 'Launch & Scale',
    description: 'We launch your project smoothly and provide continuous support as your business grows.',
    deliverable: 'Live launch and ongoing support',
    dialogue: '“Launch day is just the start. We grow with you.”',
    characterImg: '/assets/mascot/zevo-step-launch.png'
  }
];

export const WHY_ZEVO_POINTS = [
  {
    title: 'Business-Focused Thinking',
    description: 'We build technology that solves tangible commercial problems and drives actual bottom-line growth.'
  },
  {
    title: 'Purposeful Technology',
    description: 'We select modern, resilient architectures that prevent technical debt and scale seamlessly.'
  },
  {
    title: 'Quality-Driven Development',
    description: 'Clean TypeScript, structured microservices, and automated tests ensure stability under heavy traffic.'
  },
  {
    title: 'Practical, Frictionless Solutions',
    description: 'Sophisticated engineering that feels effortless and intuitive to your team and customers.'
  },
  {
    title: 'Transparent Communication',
    description: 'Direct collaboration with senior engineers, regular sprint updates, and zero hidden surprises.'
  },
  {
    title: 'Long-Term Partnership',
    description: 'We act as your dedicated technology partner supporting your roadmap as your business grows.'
  }
];
