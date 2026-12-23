/* ============================================================
   PRIYANSHU LOHAR — FULL PORTFOLIO & GITHUB DATA
   Sourced from Resume, Old Vercel Portfolio & GitHub API
   ============================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Priyanshu Lohar',
    roles: [
      'AI Application Developer',
      'Generative AI & LangGraph Builder',
      'AI Automation Architect',
      'Full-Stack Web Developer'
    ],
    email: 'priyanshulohar18@gmail.com',
    phone: '+91 9672158903',
    location: 'Ahmedabad / Rajasthan, India',
    availability: 'Open to Remote Opportunities',
    github: 'https://github.com/priyanshulohar8233',
    linkedin: 'https://www.linkedin.com/in/priyanshu-lohar-82b7201a7',
    oldPortfolio: 'https://priyanshu-portfolio-iota-wheat.vercel.app/'
  },

  projects: [
    {
      id: 'social-media-growth-ai',
      title: 'Social Media Growth AI (BrainGrow)',
      category: 'ai',
      categoryLabel: 'AI Product · Social Media',
      status: 'Demo — In Production',
      statusType: 'live',
      summary:
        'An AI-powered social media growth platform for businesses and creators that unifies multi-client content planning, LangGraph agent workflows, LLM-assisted drafting, competitor war rooms, and human-in-the-loop publishing review.',
      challenge:
        'Social media teams managing multiple client accounts often scatter planning, content drafts, competitor research, and growth tracking across disconnected spreadsheets and tools. Without a clear review gate, AI-generated content also risks losing brand voice.',
      solution:
        'Built a dedicated multi-client workspace powered by Python and LangGraph workflows that orchestrate content research, planning, and LLM-assisted drafting. Every suggested post passes through a mandatory human review step before publishing, with client-level progress and growth analytics in one dashboard.',
      approach: [
        'Designed a clean multi-client dashboard supporting both light and dark themes for planning, drafts, and activity monitoring.',
        'Developed stateful Python & LangGraph agent workflows for content research, ideation, and LLM-assisted drafting.',
        'Built a human-in-the-loop approval gate so teams can refine and approve suggested content before going live.',
        'Combined audience intelligence, competitor war rooms, and adaptive growth signals into a single operational workspace.'
      ],
      outcome:
        'A production-deployed multi-client workflow connecting research, AI-assisted drafting, human oversight, and growth analytics in one cohesive product.',
      workflow: ['Client Brief', 'LangGraph Research', 'LLM Draft Agent', 'Human Review Gate', 'Growth Dashboard'],
      tech: ['Python', 'LangGraph', 'TypeScript', 'React', 'LLM APIs', 'REST APIs', 'Human-in-the-Loop'],
      gallery: [
        { src: 'assets/images/social-growth-light.png', caption: 'BrainGrow AI Dashboard — Light Theme' },
        { src: 'assets/images/social-growth-dark.png', caption: 'BrainGrow AI Dashboard — Dark Theme' }
      ],
      liveUrl: 'https://brain-growth-dashboard.vercel.app/',
      liveLabel: 'Open Live Demo',
      githubUrl: 'https://github.com/priyanshulohar8233/Social-Media-Growth-AI'
    },
    {
      id: 'restaurant-cafe-assistant',
      title: 'AI Assistant for Restaurant & Cafe',
      category: 'ai',
      categoryLabel: 'Conversational AI · Hospitality',
      status: 'Live Demo Available',
      statusType: 'live',
      summary:
        'A dual-sided conversational reservation assistant that lets guests describe booking needs naturally while giving restaurant administrators a structured dashboard to review, confirm, and manage incoming requests.',
      challenge:
        'Rigid booking forms struggle to capture flexible timing, seating preferences, and special guest requests. Meanwhile, hospitality staff need an organized view to review incoming bookings without missing messages.',
      solution:
        'Built a natural-language guest chat experience paired with a dedicated admin workflow. Guest messages are structured into clear booking details and routed directly into the staff dashboard for fast review and confirmation.',
      approach: [
        'Created a friendly customer-facing conversational interface for natural reservation requests.',
        'Structured guest details (date, time, party size, preferences) so staff can review bookings effortlessly.',
        'Built a dedicated admin workflow to inspect, track, and manage ongoing reservation conversations.'
      ],
      outcome:
        'Smooth guest booking conversations paired with clear, reliable administrative oversight for hospitality teams.',
      workflow: ['Guest Chat', 'Intent Extraction', 'Structured Request', 'Admin Dashboard', 'Confirmation'],
      tech: ['Conversational AI', 'LLM Integration', 'Prompt Engineering', 'React', 'API Integration'],
      gallery: [
        { src: 'assets/images/restaurant-cafe-customer.png', caption: 'Customer-Facing Reservation Assistant' },
        { src: 'assets/images/restaurant-cafe-admin.png', caption: 'Admin Booking Management Dashboard' }
      ],
      liveUrl: 'https://frontend-nu-seven-99.vercel.app/',
      liveLabel: 'Open Live Demo',
      githubUrl: ''
    },
    {
      id: 'email-automation-system',
      title: 'Email Automation & Tracking System (MailFlow)',
      category: 'fullstack',
      categoryLabel: 'Full-Stack · Automation',
      status: 'Live Demo Available',
      statusType: 'live',
      summary:
        'A high-performance email outreach, recurring scheduling, and analytics platform built with React, Node.js, Express, MongoDB, Python (FastAPI), and SMTP — featuring open, click, and bounce tracking.',
      challenge:
        'Outreach campaigns require consistent timing, follow-up cadences, and deliverability insight. Handling scheduling, SMTP dispatch, and response tracking in separate tools makes it easy for follow-ups to slip through the cracks.',
      solution:
        'Engineered a centralized full-stack platform combining a React campaign dashboard, Node.js/Express + Python (FastAPI) backend services, MongoDB storage, and SMTP integration — complete with recurring schedules and real-time analytics for opens, clicks, and bounces.',
      approach: [
        'Built a full-stack web dashboard for organizing campaigns, recurring email schedules, and follow-up sequences.',
        'Integrated SMTP delivery pipelines for reliable outgoing message dispatch.',
        'Added comprehensive tracking and analytics covering email bounces, opens, and click-through engagement.',
        'Combined Node.js/Express and Python (FastAPI) services for clean, scalable automation workflows.'
      ],
      outcome:
        'A unified outreach workspace enabling recurring email automation, automated follow-ups, and clear campaign analytics.',
      workflow: ['Campaign Setup', 'Schedule Queue', 'SMTP Dispatch', 'Open/Click Tracking', 'Analytics View'],
      tech: ['React', 'Node.js', 'Express', 'Python (FastAPI)', 'TypeScript', 'MongoDB', 'SMTP Integration'],
      gallery: [
        { src: 'assets/images/email-automation-dashboard.png', caption: 'MailFlow Campaign Dashboard' },
        { src: 'assets/images/email-automation-analytics.png', caption: 'MailFlow Delivery & Tracking Analytics' }
      ],
      liveUrl: 'https://email-automation-system-phi.vercel.app/',
      liveLabel: 'Open Live Demo',
      githubUrl: 'https://github.com/priyanshulohar8233/Email-Automation-System'
    },
    {
      id: 'friday-ai-assistant',
      title: 'Friday — Dual-Persona Desktop AI Assistant',
      category: 'ai',
      categoryLabel: 'AI Assistant · Desktop HUD',
      status: 'GitHub Repository',
      statusType: 'yellow',
      summary:
        'An advanced dual-persona desktop AI assistant featuring both Friday and Jarvis modes, voice interaction, offline intelligence capabilities, system control utilities, and a futuristic HUD interface.',
      challenge:
        'Standard chat windows feel disconnected from day-to-day desktop workflows and rely heavily on constant cloud connectivity for basic commands.',
      solution:
        'Designed a voice-interactive desktop assistant with switchable Friday and Jarvis personas, combining local system control helpers, offline-capable intelligence patterns, and a clean interactive HUD built in JavaScript.',
      approach: [
        'Implemented dual-persona switching (Friday & Jarvis) for tailored assistant tone and workflow modes.',
        'Integrated voice interaction patterns and system-level helper commands for hands-free productivity.',
        'Designed a custom HUD-style interface to surface live assistant state and responses clearly.'
      ],
      outcome:
        'A creative desktop AI prototype demonstrating voice UX, persona design, and system automation concepts.',
      workflow: ['Voice / Text Input', 'Persona Router', 'Command Engine', 'System Action', 'HUD Response'],
      tech: ['JavaScript', 'Voice Interaction', 'AI Assistant Architecture', 'System Automation', 'HUD UI'],
      gallery: [],
      liveUrl: '',
      liveLabel: '',
      githubUrl: 'https://github.com/priyanshulohar8233/Friday'
    },
    {
      id: 'customer-care-portal',
      title: 'Customer Care Portal — Enterprise SaaS',
      category: 'design',
      categoryLabel: 'UI/UX Design · Enterprise SaaS',
      status: 'Product Design Concept',
      statusType: 'yellow',
      summary:
        'Comprehensive user and admin dashboard UI/UX design for an enterprise customer operations portal covering lead/enquiry CRM, order fulfilment and logistics, complaints, and warranty/claims management.',
      challenge:
        'Enterprise operations move continuously between enquiries, orders, logistics updates, complaints, and warranty claims. Disconnected interfaces make it hard for teams and customers to track next steps.',
      solution:
        'Designed connected customer and admin experiences that unify the entire post-sales journey inside one structured, role-aware dashboard architecture.',
      approach: [
        'Mapped customer and admin dashboards for lead/enquiry CRM and pipeline follow-ups.',
        'Integrated order fulfilment and logistics tracking smoothly into the support portal.',
        'Designed clear, trackable workflows for complaint resolution and warranty/claims processing.'
      ],
      outcome:
        'A cohesive enterprise SaaS product concept covering every major customer care and after-sales support touchpoint.',
      workflow: ['Lead / Enquiry CRM', 'Order Fulfilment', 'Logistics Tracking', 'Complaints Desk', 'Warranty Claims'],
      tech: ['UI/UX Design', 'Enterprise SaaS', 'CRM Workflows', 'Admin Dashboards', 'Information Architecture'],
      gallery: [],
      liveUrl: '',
      liveLabel: '',
      githubUrl: ''
    },
    {
      id: 'leostar-metals',
      title: 'Leostar Metals — Global Trading Website',
      category: 'freelance',
      categoryLabel: 'Freelance · Website Development',
      status: 'Live Client Website',
      statusType: 'live',
      summary:
        'Freelance corporate B2B website for Leostar Metals, showcasing oilfield tubulars, pipe, steel, scrap trading, and global recycling across four divisions under one trading desk.',
      challenge:
        'Industrial B2B trading businesses need to communicate credibility, material verification standards, global logistics capability, and a broad product catalog without overwhelming buyers.',
      solution:
        'Designed and developed a clean, structured multi-section corporate website highlighting Leostar Metals’ four core divisions — OCTG & Drill Pipes, Line/Poly & Specialty Pipe, Piling & Structural Steel, and Value-Added Services & Logistics — paired with a direct inquiry experience.',
      approach: [
        'Structured product and division pages clearly for global industrial and oilfield buyers.',
        'Highlighted direct sourcing, material verification, and logistics excellence prominently.',
        'Built a responsive, fast-loading layout with clear "Let’s Talk Business" inquiry pathways.'
      ],
      outcome:
        'A live, professional B2B corporate web presence representing Leostar Metals across international trading and recycling markets.',
      workflow: ['Discovery & Sitemap', 'UI/UX Structure', 'Responsive Build', 'Product Divisions', 'Live Deployment'],
      tech: ['Website Development', 'Responsive UI/UX', 'B2B Corporate Site', 'HTML / CSS / JS', 'SEO Structure'],
      gallery: [
        { src: 'assets/images/leostar-hero.jpg', caption: 'Leostar Metals — Global Oilfield & Metals Trading Hero' },
        { src: 'assets/images/leostar-octg.jpg', caption: 'OCTG & Drill Pipes Division Showcase' }
      ],
      liveUrl: 'https://leostarmetals.com/',
      liveLabel: 'Visit Leostar Metals',
      githubUrl: ''
    },
    {
      id: 'matkotech',
      title: 'Matkotech — Engineering Hub Website',
      category: 'freelance',
      categoryLabel: 'Freelance · Website Development',
      status: 'Live Client Website',
      statusType: 'live',
      summary:
        'Freelance web development project for Matkotech, an Ahmedabad-based engineering hub and full-service product development company bridging design and mass production.',
      challenge:
        'Full-service product engineering firms offer diverse technical capabilities — from electrical and mechanical design to firmware, AI, and contract manufacturing — requiring crisp positioning and intuitive navigation.',
      solution:
        'Developed a modern, responsive corporate website presenting Matkotech’s end-to-end engineering capabilities (electrical, mechanical, industrial, firmware, and software design, AI solutions, supply chain/program management, and custom assembly) in a clear, scannable flow.',
      approach: [
        'Organized multidisciplinary services into clear sections connecting concept design through mass production.',
        'Built a responsive, modern frontend tailored for technical decision-makers and hardware founders.',
        'Streamlined visitor flow toward capability exploration and direct business inquiries.'
      ],
      outcome:
        'A polished, live engineering hub website effectively communicating Matkotech’s full product development lifecycle.',
      workflow: ['Brand Positioning', 'Service Architecture', 'Responsive Frontend', 'Optimization', 'Live Deployment'],
      tech: ['Website Development', 'Responsive Design', 'Modern Frontend', 'UI/UX Design', 'Performance'],
      gallery: [
        { src: 'assets/images/matkotech-preview.jpg', caption: 'Matkotech — Engineering Hub & Product Development Showcase' },
        { src: 'assets/images/matkotech-logo.png', caption: 'Matkotech Brand Identity' }
      ],
      liveUrl: 'https://matkotech.com/',
      liveLabel: 'Visit Matkotech',
      githubUrl: ''
    }
  ],

  githubRepos: [
    {
      name: 'Delivery-Tracking-System',
      language: 'PHP · MySQL',
      description:
        'Web-based Delivery Tracking System where customers place orders and receive an auto-generated unique Order ID and Tracking Token to track delivery status in real time.',
      github: 'https://github.com/priyanshulohar8233/Delivery---Tracking-System',
      live: ''
    },
    {
      name: 'RESTful-Book-API',
      language: 'Node.js · Express',
      description:
        'Clean REST API demonstrating full CRUD operations (list, fetch by ID, add, update, delete) with proper Express routing and JSON request/response handling.',
      github: 'https://github.com/priyanshulohar8233/RESTful-Book-API',
      live: 'https://res-tful-book-api.vercel.app'
    },
    {
      name: 'Premium-Product-Website',
      language: 'PHP · MySQL',
      description:
        'Dynamic product catalog with secure prepared SQL statements and responsive frontend sections styled like modern e-commerce storefronts.',
      github: 'https://github.com/priyanshulohar8233/Premium-Product-Website',
      live: ''
    },
    {
      name: 'TastyBite-Responsive-Food-Website',
      language: 'HTML · CSS',
      description:
        'Mobile-friendly restaurant website featuring a vibrant hero section, specials showcase, flexible grid layouts, and responsive media queries.',
      github: 'https://github.com/priyanshulohar8233/TastyBite-Responsive-Food-Website',
      live: 'https://tasty-bite-responsive-food-website.vercel.app/'
    },
    {
      name: 'SkyLaunch-Landing-Page',
      language: 'HTML · CSS',
      description:
        'Startup landing page template with a blurred sticky header, clean hero section, and card-based layout highlighting speed, security, and scalability.',
      github: 'https://github.com/priyanshulohar8233/Sky-Launch---Responsive-Website-Landing-Page',
      live: 'https://sky-launch-responsive-website-landi-gamma.vercel.app/'
    },
    {
      name: 'To-Do-List-Web-App',
      language: 'JavaScript',
      description:
        'Responsive single-page task manager built with Vanilla JavaScript, HTML, and CSS to effortlessly add, complete, and remove tasks.',
      github: 'https://github.com/priyanshulohar8233/Build-a-To-Do-List-Web-App',
      live: 'https://build-a-to-do-list-web-app.vercel.app/'
    },
    {
      name: 'contact-form-validation',
      language: 'JavaScript',
      description:
        'Client-side validated contact form using regex checks and real-time error feedback for Name, Email, and Message inputs with success confirmation.',
      github: 'https://github.com/priyanshulohar8233/contact-form-validation',
      live: 'https://contact-form-validation-ecru.vercel.app/'
    },
    {
      name: 'Wordpress-Handmade-Wooden-Crafts',
      language: 'WordPress',
      description:
        'E-commerce showcase website crafted in WordPress to highlight handmade wooden crafts with a clean product catalog and intuitive navigation.',
      github: 'https://github.com/priyanshulohar8233/Wordpress---Handmade-Wooden-crafts',
      live: ''
    }
  ]
};
