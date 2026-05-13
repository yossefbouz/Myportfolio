import { ICertificate, IProject } from '@/types';

export const GENERAL_INFO = {
    name: 'Youssef Bouzgarrou',
    role: 'Management Information Systems Student (Year 1)',
    location: 'Nicosia, Cyprus (Originally from Tunisia)',
    email: 'bouzgarrou.y@live.ac.cy',
    phone: '+357 94 483882',
    tagline:
        'MIS student building real products where tech meets entrepreneurship.',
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
        'MIS student building real products where tech meets entrepreneurship.',
    ctaLabel: 'Hire Me',
};

export const HERO_STATS = [
    {
        value: '4',
        label: 'Startups & products in flight — Juthoor, Eventapulse, DVstreetline and WTG-Nicosia',
    },
    {
        value: '+100',
        label: 'hours of shipping experience in React Native, Next.js, Flask and TypeScript',
    },
    {
        value: '1',
        label: 'Hackathon participation - IgniteGuard wildfire early-warning system',
    },
];

export const ABOUT = {
    headline:
        'I learn by building and ship projects where tech meets entrepreneurship.',
    introLabel: 'This is me.',
    nameLine: "Hi, I'm Youssef.",
    paragraphs: [
        "I'm a first-year MIS student based in Nicosia, passionate about learning by building. I've co-founded four early-stage projects that blend entrepreneurship with full-stack development — shipping web and mobile apps, coordinating teams, and running marketing.",
        "Right now I'm building Juthoor, a free Palestinian roots & genealogy platform with a 3D Arabic family tree and an archive of 263+ ancestral villages, and Eventapulse, a React Native event-discovery app for Cyprus where I also lead AI-driven marketing — producing ads, brand visuals and short-form video with Higgsfield and NanoBanana Pro. I code with OpenAI Codex as my AI assistant, and bring communication from MUN leadership and discipline from competitive boxing.",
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

export const MY_STACK = {
    frontend: [
        { name: 'HTML', icon: '/logo/html.png' },
        { name: 'CSS', icon: '/logo/css.png' },
        { name: 'React', icon: '/logo/react.png' },
        { name: 'React Native', icon: '/logo/react.png' },
    ],
    backend: [
        { name: 'Node.js', icon: '/logo/node.png' },
        { name: 'Flask', icon: '/logo/flask.png' },
    ],
    fullstack: [{ name: 'Next.js', icon: '/logo/next.png' }],
    languages: [
        { name: 'JavaScript', icon: '/logo/js.png' },
        { name: 'TypeScript', icon: '/logo/ts.png' },
        { name: 'Python', icon: '/logo/python.png' },
        { name: 'Java' },
        { name: 'C++' },
    ],
    database: [
        { name: 'SQL', icon: '/logo/sql.png' },
        { name: 'MySQL', icon: '/logo/mysql.svg' },
        { name: 'Supabase', icon: '/logo/supabase.png' },
    ],
    tools: [
        { name: 'Expo Go', icon: '/logo/expogo.png' },
        { name: 'Git', icon: '/logo/git.png' },
        { name: 'GitHub', icon: '/logo/github.png' },
        { name: 'Vercel' },
        { name: 'OpenAI Codex' },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Juthoor - Palestinian Roots & Genealogy Platform',
        slug: 'juthoor',
        year: 2026,
        description:
            "Juthoor is a free, ad-free digital platform I'm co-building to reconnect the 15.2M-strong global Palestinian diaspora through interconnected family trees. The product is centred on three tools: a 3D Arabic family-tree builder, a unified master tree linking all Palestinian families, and an archive documenting 263+ ancestral villages with geographic coordinates. Projected public launch in 2026.",
        role: 'Co-Founder & Developer',
        techStack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vercel'],
        caseStudy: {
            problem:
                'Build a culturally-sensitive, large-scale genealogy platform that lets diaspora users trace their lineage from a single name back to their ancestral villages — across language, geography, and generations.',
            approach:
                'Owning end-to-end product direction: architecture, UI/UX, data modelling, and content sourcing for the village archive. Designing a 3D Arabic-first family-tree experience and the master-tree merge logic that connects independent users into one shared lineage graph.',
            outcome: 'In development — projected 2026 public launch.',
        },
        liveUrl: 'https://juthoor.app/',
        images: [],
    },
    {
        title: 'Eventapulse - Event Discovery App for Cyprus',
        slug: 'eventapulse',
        year: 2025,
        description:
            "Eventapulse is an event-discovery mobile app I co-founded to help users find and explore the best events in Cyprus. I'm building it with React Native (Expo) and TypeScript and also leading marketing — producing AI-generated ad creative, brand visuals and short-form video using Higgsfield, NanoBanana Pro and other generative tools, and shipping campaigns end-to-end from concept through delivery.",
        role: 'Co-Founder, Developer & Marketing Lead',
        techStack: [
            'React Native',
            'Expo',
            'TypeScript',
            'Stripe',
            'Higgsfield',
            'NanoBanana Pro',
            'AI Ad Creative',
        ],
        caseStudy: {
            problem:
                'Launch an event-discovery product for the Cyprus market while producing the creative volume needed to grow it — without a full marketing team.',
            approach:
                'Designed the system architecture across frontend, backend, and admin dashboard. Built the React Native app and admin dashboard, integrated Stripe payment flows, and stood up the marketing engine — generating ads, brand visuals and short-form video with Higgsfield and NanoBanana Pro and running campaigns end-to-end.',
            outcome: 'Live at eventapulse.com — core integration and marketing engine in production.',
        },
        thumbnail: '/projects/custom/eventapulse.jpg',
        longThumbnail: '/projects/custom/eventapulse.jpg',
        images: ['/projects/custom/eventapulse.jpg'],
        liveUrl: 'https://eventapulse.com/',
        sourceCode: 'https://github.com/yossefbouz/EventPulse',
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
        title: 'Co-Founder & Developer',
        company: 'Juthoor (juthoor.app)',
        duration: '2025 - Present',
    },
    {
        title: 'Co-Founder, Developer & Marketing Lead',
        company: 'Eventapulse (eventapulse.com)',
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
