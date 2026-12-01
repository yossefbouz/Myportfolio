import { ICertificate, IProject, IPublication } from '@/types';

export const GENERAL_INFO = {
    name: 'Youssef Bouzgarrou',
    role: 'Management Information Systems Student (Year 1)',
    location: 'Nicosia, Cyprus (Originally from Tunisia)',
    email: 'bouzgarrou.y@live.ac.cy',
    phone: '+357 94 483882',
    tagline:
        'MIS student and co-founder shipping mobile apps, restaurant tech, AI automations and research analytics.',
    hireMeUrl: 'mailto:bouzgarrou.y@live.ac.cy',
    cvUrl: '/cv/youssef-bouzgarrou-cv.docx',
    cvLabel: 'Download CV',
    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Youssef, I am reaching out to you because...',
};

export const HERO = {
    titleLine1: 'MIS',
    titleLine2: 'STUDENT',
    intro: "Hi! I'm",
    name: 'Youssef Bouzgarrou',
    description:
        'MIS student and co-founder shipping mobile apps, restaurant tech, AI automations and research analytics.',
    ctaLabel: 'Hire Me',
};

export const HERO_STATS = [
    {
        value: '6',
        label: 'Products live today: Eventapulse on the App Store & Google Play, Juthoor, Cap Grill, Caprice, CoZette and the Menu4All site',
    },
    {
        value: '3',
        label: 'Restaurant & café clients built with Menu4All: Cap Grill, Caprice and CoZette',
    },
    {
        value: '1',
        label: "Peer-reviewed paper accepted at HDTC'26 (University of Bahrain), co-authored with Dr. Samira Farhat",
    },
];

export const ABOUT = {
    headline:
        'I learn by building and ship products where tech meets entrepreneurship.',
    introLabel: 'This is me.',
    nameLine: "Hi, I'm Youssef.",
    paragraphs: [
        "I'm an MIS student at the University of Nicosia, originally from Tunisia, and I learn by building. I co-found products and ship them end to end: architecture, code, design, deployment, and the business side that makes them last.",
        "Right now that means Eventapulse, our event-discovery app for Cyprus, live on the App Store and Google Play; Menu4All, where I lead the web side and our new NFC table menus, and built Cap Grill's ordering dashboard, Caprice's stock management and CoZette's NFC table menu; and Juthoor, a free Palestinian roots and genealogy platform.",
        "In our AI consultancy I build WhatsApp assistants, lead CRMs and ad-reporting tools for businesses. On the research side I run the statistics and graphs for humanities papers in R, including a bibliometric study of AI in the digital humanities accepted at HDTC'26. I bring communication from MUN leadership and discipline from competitive boxing.",
    ],
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/yossefbouz' },
    {
        name: 'linkedin',
        url: 'https://www.linkedin.com/in/youssef-bouzgarrou-b1a573322/',
    },
    { name: 'igniteguard', url: 'https://ignite-guard.vercel.app/' },
];

export const MY_STACK: Record<string, { name: string; icon?: string }[]> = {
    frontend: [
        { name: 'HTML', icon: '/logo/html.png' },
        { name: 'CSS', icon: '/logo/css.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'React Native', icon: '/logo/react.png' },
        { name: 'Tailwind CSS' },
        { name: 'GSAP' },
    ],
    backend: [
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'Express' },
        { name: 'Flask', icon: '/logo/flask.png' },
    ],
    fullstack: [{ name: 'Next.js', icon: '/logo/next.png' }],
    languages: [
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'Python', icon: '/logo/python.png' },
        { name: 'R' },
        { name: 'Java' },
        { name: 'C++' },
    ],
    database: [
        { name: 'SQL', icon: '/logo/sql.png' },
        { name: 'MySQL', icon: '/logo/mysql.svg' },
        { name: 'Supabase', icon: '/logo/supabase.png' },
        { name: 'SQLite' },
    ],
    'ai & automation': [
        { name: 'OpenAI API' },
        { name: 'Twilio WhatsApp' },
        { name: 'Meta Ads' },
        { name: 'Claude Code' },
        { name: 'Higgsfield' },
    ],
    'data & research': [
        { name: 'bibliometrix' },
        { name: 'ggplot2' },
        { name: 'ATLAS.ti' },
        { name: 'Scopus' },
    ],
    tools: [
        { name: 'Expo Go', icon: '/logo/expogo.png' },
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'GitHub', icon: '/logo/github.png' },
        { name: 'Vercel' },
        { name: 'Docker' },
        { name: 'Cloudflare' },
        { name: 'OpenAI Codex' },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Eventapulse - Event Discovery App for Cyprus',
        slug: 'eventapulse',
        year: 2025,
        description:
            "Eventapulse is the event-discovery app I co-founded for Cyprus: concerts, beach parties, festivals and workshops from Nicosia to Ayia Napa, all in one place. It is live on the App Store and Google Play. I built the React Native (Expo) app in TypeScript, worked across the backend API and the admin dashboard, built the eventapulse.com website, and lead marketing with AI-generated ad creative, brand visuals and short-form video made with Higgsfield and NanoBanana Pro.",
        role: 'Co-Founder, Developer & Marketing Lead',
        techStack: [
            'React Native',
            'Expo',
            'TypeScript',
            'Node.js',
            'Supabase',
            'Stripe',
            'Docker',
            'Next.js',
            'Higgsfield',
        ],
        caseStudy: {
            problem:
                'Launch an event-discovery product for the Cyprus market while producing the creative volume needed to grow it, without a full engineering or marketing team.',
            approach:
                'Designed the architecture across the mobile app, backend API and admin dashboard; shipped iOS and Android releases with Expo EAS; moved production from AWS to a lean Docker server with Cloudflare DNS to cut hosting costs; and produced ads, brand visuals and short-form video with generative AI tools.',
            outcome:
                'Live on the App Store and Google Play, with the website at eventapulse.com.',
        },
        thumbnail: '/projects/custom/eventapulse.jpg',
        longThumbnail: '/projects/custom/eventapulse.jpg',
        images: [
            '/projects/custom/eventapulse-site.jpg',
            '/projects/custom/eventapulse.jpg',
        ],
        liveUrl: 'https://eventapulse.com/',
        sourceCode: 'https://github.com/yossefbouz/EventPulse',
        links: [
            {
                label: 'App Store',
                url: 'https://apps.apple.com/cy/app/eventapulse/id6762138395',
            },
            {
                label: 'Google Play',
                url: 'https://play.google.com/store/apps/details?id=com.eventapulse.app',
            },
            { label: 'Website', url: 'https://eventapulse.com/' },
        ],
    },
    {
        title: 'Ena - AI Back-Office Agent (BoC Fintech Hackathon 7.0)',
        slug: 'ena',
        year: 2026,
        description:
            "Ena (Greek for \"one\") is an AI agent for a micro-business's back office, built in 48 hours with a team of three at the Bank of Cyprus Fintech Hackathon 7.0 in Nicosia (27-29 Nov 2026). It receives supplier invoices through Jinius, pays them from the owner's Bank of Cyprus account through bocAPI, matches JCC card sales in the books, forecasts cash eight weeks ahead and, before a lean week, sets money aside for the loan instalment or offers a Digital Business Loan. The owner sets a limit: Ena pays on its own below it, asks above it, and leaves a receipt for every action. I pitched Ena on stage.",
        role: 'Pitch Lead, Front-End & Product',
        techStack: [
            'Python',
            'FastAPI',
            'Claude Agent SDK',
            'MCP',
            'React 19',
            'TypeScript',
            'Vite',
            'bocAPI',
            'Jinius API',
            'JCC',
        ],
        caseStudy: {
            problem:
                'A bakery or barber owner pays supplier invoices from a phone, does the books at night and finds out cash is short when a payment bounces.',
            approach:
                "Code decides, the AI explains: the limit check, amounts and eligibility are deterministic rules, and the LLM only restates the figures they return. I interviewed local business owners to set the limits and the story, built the owner's dashboard on top of the chat, wrote the deck and script, and gave the 4-minute pitch with a live demo. The bakery is synthetic, payments ran on the Bank of Cyprus sandbox with test money, and the loan offer is simulated since the sandbox has no lending API.",
            outcome:
                'A working end-to-end demo across bocAPI, Jinius and JCC sandboxes, pitched to the jury on 29 Nov 2026.',
        },
        thumbnail: '/projects/custom/ena.png',
        longThumbnail: '/projects/custom/ena.png',
        images: [
            '/projects/custom/ena.png',
            '/projects/custom/ena-demo.jpg',
            '/projects/custom/ena-how-it-works.png',
            '/projects/custom/ena-architecture.png',
            '/projects/custom/ena-jinius.png',
        ],
        logo: '/projects/custom/ena-logo.svg',
        liveUrl: 'https://ena-demo.onrender.com',
        links: [
            { label: 'Live demo', url: 'https://ena-demo.onrender.com' },
            { label: 'Demo video', url: 'https://youtu.be/B9MKWV-Sd6E' },
            {
                label: 'BoC Fintech Hackathon',
                url: 'https://bochackathon.net',
            },
        ],
    },
    {
        title: 'Cap Grill - Restaurant Website, QR Menu & Manager Dashboard',
        slug: 'cap-grill',
        year: 2026,
        description:
            "Cap Grill is a fine-dining seafood restaurant at the Marina Cap Monastir in Tunisia, and Menu4All's first live client. I led it end to end: a showcase website, a QR menu of 128 dishes in six languages (French, English, Arabic, Italian, German, Russian), QR table cards, and a real-time manager dashboard with waiter order entry, a 60-table floor plan, reservations, a service journal with charts, and a daily menu for price changes and sold-out dishes.",
        role: 'Project Lead & Full-Stack Developer (Menu4All)',
        techStack: [
            'JavaScript',
            'Supabase',
            'Realtime',
            'Row-Level Security',
            'GSAP',
            'Vercel',
            'Cloudflare',
        ],
        caseStudy: {
            problem:
                'Tourists could not read the menu and the staff were overloaded in season; the owner needed one place to follow orders, tables and reservations.',
            approach:
                'Built the site and menu as a lightweight static app on Vercel with a Supabase backend secured by row-level security, so guests can send but never read data. Delivered in ten short loops, from table ordering to a two-level staff account, then trained the team with a staff guide and a training deck.',
            outcome:
                'Live at capgrill.org on its own domain; the QR cards on every table open the menu.',
        },
        thumbnail: '/projects/custom/capgrill.jpg',
        longThumbnail: '/projects/custom/capgrill.jpg',
        images: [
            '/projects/custom/capgrill.jpg',
            '/projects/custom/capgrill-menu.jpg',
        ],
        liveUrl: 'https://capgrill.org',
        links: [
            { label: 'Website', url: 'https://capgrill.org' },
            { label: 'QR menu', url: 'https://capgrill.org/menu.html' },
        ],
    },
    {
        title: 'Caprice - Café Menu & Stock Management System',
        slug: 'caprice',
        year: 2026,
        description:
            'Caprice is a café delivered by Menu4All. My teammate built the trilingual menu (French, English, Arabic; 16 categories with photos) and the admin price editor; I built the stock management module: an inventory register, an append-only journal of stock movements, live stock positions, reorder points, stock-out danger dates, purchase suggestions per supplier, and an owner dashboard with a 14-day projection.',
        role: 'Stock Management Developer (Menu4All)',
        techStack: [
            'Node.js',
            'Express',
            'Supabase',
            'JWT Auth',
            'Data Visualisation',
            'Vercel',
        ],
        caseStudy: {
            problem:
                'A busy café running stock on guesswork: items running out mid-service while cash sat tied up in slow-moving products.',
            approach:
                'Modelled stock as a journal of movements that is never deleted, so every position can be traced; computed consumption speed, days of stock left and reorder points per item; and turned it into an owner view that ranks stock-out risk against tied-up value and groups the next purchases by supplier. Presented it to the client in a 16-slide deck.',
            outcome:
                'Menu live; the stock module is ready for hand-over to the café.',
        },
        thumbnail: '/projects/custom/caprice-stock.jpg',
        longThumbnail: '/projects/custom/caprice-stock.jpg',
        images: [
            '/projects/custom/caprice-stock.jpg',
            '/projects/custom/caprice-site.jpg',
        ],
        liveUrl: 'https://caprice-sage.vercel.app',
        links: [{ label: 'Live menu', url: 'https://caprice-sage.vercel.app' }],
    },
    {
        title: 'Menu4All NFC - Tap-to-Open Table Menus',
        slug: 'menu4all-nfc',
        year: 2026,
        description:
            "Menu4All's newest service, launched in October 2026: an NFC tag on every table, so guests hold their phone near it and the menu opens in their language, with no app and nothing to scan. I'm building it end to end: one permanent link per table written to NTAG213/215 tags, password-protected so nobody can rewrite them to a fake link, anti-metal tags for metal tables, a QR code beside every tag for phones without NFC, and print-ready A6 table cards that combine the tap zone, the menu and the Wi-Fi in one design. CoZette in Tunis is the first rollout.",
        role: 'Product Lead & Developer (Menu4All)',
        techStack: [
            'NFC (NTAG213/215)',
            'QR Codes',
            'Web App',
            'Print Design',
            'Vercel',
        ],
        caseStudy: {
            problem:
                'QR codes make guests open the camera and frame a code. Owners wanted something faster that works on every phone and survives years on a table.',
            approach:
                "Gave each table one link that never changes, because a tag stays on the table for years; tested taps on recent iPhones and Android phones; kept a QR backup for phones without NFC; worked around the iPhone limit (a tag cannot join Wi-Fi) with a Wi-Fi QR on the card; and added NFC to the Menu4All website in French, English and Arabic.",
            outcome:
                'Live as a Menu4All service since 9 October 2026; the first installation, at CoZette, is in progress.',
        },
        thumbnail: '/projects/custom/menu4all-nfc-card.jpg',
        longThumbnail: '/projects/custom/menu4all-nfc-card.jpg',
        images: [
            '/projects/custom/menu4all-nfc-card.jpg',
            '/projects/custom/cozette.jpg',
        ],
        liveUrl: 'https://cozette-menu.vercel.app/t/7',
        links: [
            {
                label: 'Tap demo (table 7)',
                url: 'https://cozette-menu.vercel.app/t/7',
            },
            { label: 'Menu4All', url: 'https://menu4all-site.vercel.app' },
        ],
    },
    {
        title: 'CoZette - NFC Table Menu Web App',
        slug: 'cozette',
        year: 2026,
        description:
            'CoZette is a tea room and restaurant in downtown Tunis. Each table gets an A6 card with an NFC tag: one tap opens a web app with exactly four things, the menu (81 items in 13 sections, in French, English and Arabic), the Wi-Fi code, a Google review button and the Facebook page, with backup QR codes for the Wi-Fi and the menu.',
        role: 'Product Designer & Developer (Menu4All)',
        techStack: ['JavaScript', 'NFC', 'QR Codes', 'Print Design', 'Vercel'],
        caseStudy: {
            problem:
                'Guests kept asking staff for the menu and the Wi-Fi code, and the café wanted more Google reviews without adding work for the team.',
            approach:
                "Designed one tap-to-open card per table and a fast, table-aware web app (every table has its own link), transcribed the owner's printed menu with clear prices, and kept the app to four actions so it opens instantly on any phone.",
            outcome:
                "Web app live with the owner's real menu; the table cards are in production.",
        },
        thumbnail: '/projects/custom/cozette-menu.jpg',
        longThumbnail: '/projects/custom/cozette-menu.jpg',
        images: [
            '/projects/custom/cozette.jpg',
            '/projects/custom/cozette-menu.jpg',
        ],
        liveUrl: 'https://cozette-menu.vercel.app',
        links: [{ label: 'Web app', url: 'https://cozette-menu.vercel.app' }],
    },
    {
        title: 'AI WhatsApp Assistant, Lead CRM & Ad Engine',
        slug: 'ai-whatsapp-crm',
        year: 2026,
        description:
            'Built in our AI consultancy for a renovation contractor in Cyprus running Meta lead ads. Every new lead gets a WhatsApp conversation from an AI assistant, in English or Greek, that asks what, where and when to call, never quotes a price, then hands over to the team. The team works each lead on a CRM board from New to Won and books visits, and the system sends WhatsApp reminders with one-tap confirm or reschedule. A daily ad-engine report reads the ad account and counts real leads per ad to guide spend.',
        role: 'AI Automation Consultant & Developer',
        techStack: [
            'Node.js',
            'OpenAI API',
            'Twilio WhatsApp',
            'SQLite',
            'Supabase',
            'Docker',
            'Meta Ads',
        ],
        caseStudy: {
            problem:
                'Leads from ads went cold when nobody answered within minutes, and the business could not tell which ads brought real customers.',
            approach:
                'Built the lead landing page, the WhatsApp assistant on OpenAI, a CRM board with timelines, visit reminders and delivery ticks, and a per-ad feed back into the ad engine. Shipped it as a Docker container on our own server, covered by 261 automated tests.',
            outcome:
                'Running live as a pilot since October 2026 and demoed end to end on the client phone.',
        },
        images: [],
    },
    {
        title: 'Mapping AI in Digital Humanities - Bibliometric Research',
        slug: 'ai-digital-humanities-research',
        year: 2026,
        description:
            "Statistical and bibliometric analysis for humanities research. With Dr. Samira Farhat (University of Bahrain) I co-authored a Scopus-based study of 335 journal articles on AI in the digital humanities (2015–2025), accepted at HDTC'26. I ran the full analysis in R: growth trends (32.3% compound annual growth), influential authors, journals and countries, collaboration networks, keyword co-occurrence clusters and the shift to generative AI after 2021, and produced the figures and tables.",
        role: 'Co-Author & Data Analyst',
        techStack: [
            'R',
            'bibliometrix',
            'ggplot2',
            'ggraph',
            'Scopus',
            'Python',
            'ATLAS.ti',
        ],
        caseStudy: {
            problem:
                'Humanities researchers have strong questions but rarely the statistical tooling to map a whole field with numbers and graphs.',
            approach:
                "Built a reproducible pipeline: the Scopus search string, data cleaning, performance metrics (Bradford's and Lotka's laws), science mapping and network analysis in R, then publication-ready figures and an IET-format manuscript. The same pipeline powered a 985-article study of systemic functional linguistics in language education, and I set up the ATLAS.ti coding for a discourse analysis of Saudi Vision 2030 education policy.",
            outcome:
                "Accepted at HDTC'26 (University of Bahrain, 13–14 October 2026) after review by three reviewers.",
        },
        thumbnail: '/projects/custom/research-fig3.jpg',
        longThumbnail: '/projects/custom/research-fig3.jpg',
        images: [
            '/projects/custom/research-fig1.jpg',
            '/projects/custom/research-fig3.jpg',
            '/projects/custom/research-fig4.jpg',
        ],
        links: [
            { label: 'HDTC 2026 conference', url: 'https://hdtc.uob.edu.bh/' },
        ],
    },
    {
        title: 'Juthoor - Palestinian Roots & Genealogy Platform',
        slug: 'juthoor',
        year: 2026,
        description:
            "Juthoor is a free, ad-free digital platform I'm co-building to reconnect the 15.2M-strong global Palestinian diaspora through interconnected family trees. The product is centred on three tools: a 3D Arabic family-tree builder, a unified master tree linking all Palestinian families, and an archive documenting 263+ ancestral villages with geographic coordinates.",
        role: 'Co-Founder & Developer',
        techStack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vercel'],
        caseStudy: {
            problem:
                'Build a culturally-sensitive, large-scale genealogy platform that lets diaspora users trace their lineage from a single name back to their ancestral villages, across language, geography, and generations.',
            approach:
                'Owning end-to-end product direction: architecture, UI/UX, data modelling, and content sourcing for the village archive. Designing a 3D Arabic-first family-tree experience and the master-tree merge logic that connects independent users into one shared lineage graph.',
            outcome: 'Live at juthoor.app, bilingual Arabic and English.',
        },
        thumbnail: '/projects/custom/juthoor.jpg',
        longThumbnail: '/projects/custom/juthoor.jpg',
        images: ['/projects/custom/juthoor.jpg'],
        liveUrl: 'https://juthoor.app/',
    },
    {
        title: 'Websites & Front-End Design for Companies',
        slug: 'front-end-design',
        year: 2026,
        description:
            "Front-end design and development for the brands I work with: the Menu4All marketing site (French, English and Arabic, with an animated liquid-metal hero), the Eventapulse website with App Store and Google Play downloads, Cap Grill's restaurant site, CoZette's table app, a lead funnel for a renovation company, and a clickable demo system for an ice-cream maker covering its site, orders, invoices, stock and delivery rounds.",
        role: 'Front-End Designer & Developer',
        techStack: [
            'React 19',
            'Vite',
            'Tailwind CSS',
            'Next.js',
            'TypeScript',
            'GSAP',
            'Vercel',
        ],
        caseStudy: {
            problem:
                'Small businesses need a site that looks premium, loads fast on a phone and works in more than one language, including right-to-left Arabic.',
            approach:
                "Start from the brand and the client's real content, design mobile-first with RTL support, add motion only where it helps, and deploy on Vercel with clean, shareable links.",
        },
        thumbnail: '/projects/custom/menu4all-site.jpg',
        longThumbnail: '/projects/custom/menu4all-site.jpg',
        images: [
            '/projects/custom/menu4all-site.jpg',
            '/projects/custom/eventapulse-site.jpg',
            '/projects/custom/capgrill.jpg',
        ],
        liveUrl: 'https://menu4all-site.vercel.app',
        links: [
            { label: 'Menu4All', url: 'https://menu4all-site.vercel.app' },
            { label: 'Eventapulse', url: 'https://eventapulse.com/' },
            { label: 'Cap Grill', url: 'https://capgrill.org' },
            { label: 'CoZette', url: 'https://cozette-menu.vercel.app' },
        ],
    },
    {
        title: 'Menu4All OS - Team & Project Management Hub',
        slug: 'menu4all-os',
        year: 2026,
        description:
            'The operating system of Menu4All, a six-person startup split into web and marketing. One team site holds the meeting calendar, a news feed, tasks per person, every client with one status and one owner, a dated and signed decision log of 30+ decisions, and a share-based pay model with a simulator that shows who earns what on any contract.',
        role: 'Co-Founder & Project Manager',
        techStack: ['Project Management', 'Business Analysis', 'JavaScript', 'Git', 'Vercel'],
        caseStudy: {
            problem:
                'A growing team of developers and field negotiators needed one source of truth for clients, decisions, tasks and pay.',
            approach:
                "Set four rules (a decision that isn't written down doesn't exist; one client, one state, one owner; we sign; proof lives in the repo), wrote the master plan with client segments, packs and a delivery roadmap, and published it as a static team site whose build step strips client phone numbers.",
        },
        images: [],
    },
    {
        title: 'WTG-Nicosia - Mobile App',
        slug: 'wtg-nicosia',
        techStack: [
            'React Native (Expo Go)',
            'JavaScript',
            'Mobile UI',
            'Project Management',
        ],
        thumbnail: '/projects/custom/wtg-nicosia.png',
        longThumbnail: '/projects/custom/wtg-nicosia.png',
        images: ['/projects/custom/wtg-nicosia.png'],
        liveUrl: 'https://www.youtube.com/watch?v=M_kyIMFPhTE',
        sourceCode: 'https://github.com/yossefbouz/wtgnicosiafrontend',
        year: 2025,
        description:
            'A React Native mobile application developed as part of an early-stage product initiative. I contributed to app development and helped coordinate tasks, timelines, marketing direction, and basic financial planning across the team.',
        role: 'React Native Developer / Project Coordinator',
        caseStudy: {
            problem:
                'Create an MVP mobile app for an early-stage product while aligning the team on delivery.',
            approach:
                'Built the React Native (Expo) app, implemented the core UI flows, and coordinated development, marketing, and finance timelines to keep the team moving together.',
        },
    },
    {
        title: 'DVstreetline - E-commerce Website (Fashion x Music x Web3)',
        slug: 'dvstreetline',
        techStack: ['Python', 'Flask', 'Tailwind CSS', 'REST APIs', 'Payments'],
        thumbnail: '/projects/custom/dvstreetline.png',
        longThumbnail: '/projects/custom/dvstreetline.png',
        images: ['/projects/custom/dvstreetline.png'],
        sourceCode: 'https://github.com/yossefbouz/streetline',
        year: 2025,
        description:
            'A startup website combining fashion, music, and Web3 experiences. I built the full site with Flask and Tailwind, designed backend architecture, integrated APIs and payment flows, and collaborated with a small team across development, branding, and business operations.',
        role: 'Co-Founder / Full-Stack Developer',
        caseStudy: {
            problem:
                'Launch a web presence and ecommerce foundation for a fashion, music, and Web3 startup.',
            approach:
                'Built the full Flask + Tailwind site, designed backend architecture, integrated APIs and payment flows, and collaborated on branding and business operations.',
        },
    },
    {
        title: 'IgniteGuard - Wildfire Early-Warning Concept (Hackathon)',
        slug: 'igniteguard',
        techStack: [
            'Mathematical Modeling',
            'Risk Analysis',
            'Backend Logic',
            'Web App',
        ],
        thumbnail: '/projects/custom/igniteguard.png',
        longThumbnail: '/projects/custom/igniteguard.png',
        images: ['/projects/custom/igniteguard.png'],
        logo: '/projects/custom/igniteguard-logo.png',
        liveUrl: 'https://ignite-guard.vercel.app/',
        sourceCode: 'https://github.com/ChrysKoum/IgniteGuard',
        year: 2025,
        description:
            'Built during a Cyprus hackathon focused on environmental and disaster prevention. Our concept was an early-warning wildfire prediction system using mathematical modeling and risk analysis, paired with preventive mechanisms like automated water-bomb release and fire-break deployment.',
        role: 'Backend / System Architecture Contributor',
        caseStudy: {
            problem:
                'Design a wildfire early-warning system concept for a disaster-prevention hackathon.',
            approach:
                'Contributed to backend logic and system architecture, translating risk analysis into a demo web app concept for the team.',
        },
    },
    {
        title: 'School Management System (Java)',
        slug: 'school-management-system',
        techStack: ['Java', 'NetBeans', 'OOP', 'PDF Export'],
        images: [],
        year: 2025,
        description:
            'A desktop application built with Java and NetBeans to manage students, classes, calculate grades, and export records to PDF. I applied OOP principles, organized documentation and testing, and collaborated with peers while leading technical implementation.',
        role: 'Developer',
        caseStudy: {
            problem:
                'Build a desktop tool to manage students/classes, compute grades, and export reports.',
            approach:
                'Implemented a Java OOP architecture with grade calculations and PDF export, and organized documentation/testing with peers.',
        },
    },
];

export const CERTIFICATES: ICertificate[] = [
    {
        title: 'IB International Baccalaureate Diploma',
        slug: 'ib-diploma',
        issuer: 'International Baccalaureate',
        thumbnail: '/certificates/ib-diploma.png',
    },
    {
        title: 'Introduction to Computer Science (CS50)',
        slug: 'cs50-intro',
        issuer: 'Harvard University',
        thumbnail: '/certificates/cs50-harvard.png',
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'AI Automation Consultant',
        company: 'Eventapulse - AI Consultancy (WhatsApp bots, CRM, ad engine)',
        duration: '2026 - Present',
    },
    {
        title: 'Co-Founder & Web Lead',
        company: 'Menu4All (Tunisia) - QR & NFC menus: Cap Grill, Caprice, CoZette',
        duration: 'Jul 2026 - Present',
    },
    {
        title: 'Co-Author & Research Data Analyst',
        company: 'Farhat & Bouzgarrou - Research Analytics for the Humanities',
        duration: '2026 - Present',
    },
    {
        title: 'Co-Founder & Developer',
        company: 'Juthoor (juthoor.app)',
        duration: '2025 - Present',
    },
    {
        title: 'Co-Founder, Developer & Marketing Lead',
        company: 'Eventapulse (App Store & Google Play)',
        duration: '2025 - Present',
    },
    {
        title: 'Co-Founder / Full-Stack Developer',
        company: 'DVstreetline',
        duration: 'Nov 2025 - Present',
    },
    {
        title: 'Mobile App Developer / Project Coordinator',
        company: 'WTG-Nicosia',
        duration: 'Nov 2025 - Present',
    },
    {
        title: 'Marketing & Market Analysis Contributor',
        company: 'Business Hawiyah (Bahrain)',
        duration: 'Mar 2025 - Present',
    },
    {
        title: 'Head of Finance (Student Leadership)',
        company: 'MUN Alrawabi',
        duration: 'Dates not specified',
    },
];

export const PUBLICATIONS: IPublication[] = [
    {
        title: 'Mapping Artificial Intelligence in Digital Humanities: A Scopus-Based Bibliometric Analysis (2015–2025)',
        authors: 'Samira Farhat, Youssef Bouzgarrou',
        venue: "Humanities and Digital Transformation Conference (HDTC'26), University of Bahrain",
        year: 2026,
        status: 'Accepted · proceedings forthcoming',
        summary:
            '335 Scopus-indexed articles analysed in R with bibliometrix: 32.3% compound annual growth, five thematic clusters, and a clear generative-AI turn after 2021, including a first look at Arab and Gulf research output.',
        url: 'https://hdtc.uob.edu.bh/',
        urlLabel: 'Conference website',
    },
];
