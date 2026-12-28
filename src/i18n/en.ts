import type { Dictionary } from './es'

export const en: Dictionary = {
  nav: {
    label: 'Main navigation',
    home: 'Home',
    projects: 'Projects',
    services: 'Services',
    about: 'About me',
    technologies: 'Technologies',
    contact: 'Contact',
    resources: 'Resources',
    actions: 'Actions',
    cv: 'Download CV',
    cvFile: 'CV-JuanPS-EN.pdf',
    write: 'Email me',
    themeAuto: 'Automatic theme. Press to use light.',
    themeLight: 'Light theme. Press to use dark.',
    themeDark: 'Dark theme. Press to use automatic.',
  },
  hero: {
    badge: 'Web developer',
    before: "I'm Juan Pe",
    after: 'alver. I build',
    phrases: ['websites and apps', 'AI products', 'Web3 interfaces', 'automations'],
    text: 'I design, code and ship the whole product, from the first screen to the server.',
    seeProjects: 'See projects',
    write: 'Email me',
    facts: [
      { value: '5 years', label: 'coding' },
      { value: '{projects} projects', label: 'on this site' },
      { value: 'Remote', label: 'or in Murcia' },
    ],
    photoAlt: 'Juan Peñalver, full stack web developer in Murcia, Spain',
    pause: 'Pause the animation',
    resume: 'Resume the animation',
  },
  projects: {
    title: 'Projects',
    text: 'My own products and websites for clients. Several are live: open them and try them out.',
    more: 'More projects',
    filter: 'Filter projects',
    filters: { Todos: 'All', Webs: 'Websites', IA: 'AI', 'Para empresas': 'For business' },
    showAll: 'See all projects',
    gallery: 'Project gallery',
    close: 'Close',
    shots: 'screenshots',
    seeShots: 'See screenshots of',
    enlarge: 'Enlarge',
    open: 'Open',
    openSite: 'Open the site',
    code: 'View code',
  },
  about: {
    title: 'I like building things people use',
    sceneAlt: 'Animation: code is typed, the screen comes together and it ships to a server',
    paragraphs: [
      'I started in 2021 on a team of 15 looking after the website of a multinational energy company. Then I built the tools a company used every day. Now I work in Web3.',
      'I build things outside work too: a calculator for crypto taxes, a map of drone pilots, a chat that answers from your documents. Almost all of them started with “what if I made…?”.',
    ],
    traitsTitle: "What I'm like",
    more: 'More about me',
  },
  traits: [
    {
      title: 'I get to the point',
      text: "I'd rather show you something that works than describe it in a meeting.",
    },
    {
      title: "If it doesn't convince me, I redo it",
      text: "I'm stubborn about details: a background, a sentence, the way a logo comes in.",
    },
    {
      title: 'Curiosity gets the better of me',
      text: 'AI, Web3, 3D, drones. I learn new things by making something with them.',
    },
    {
      title: 'I see it through',
      text: "From first sketch to server. A project in a drawer is no use to anyone.",
    },
    {
      title: 'Tidy with code',
      text: 'Every change is kept separate and reviewed before it goes live, in my own projects too.',
    },
    {
      title: 'Only the data I need',
      text: 'In Hodlienda, for example, everything is calculated in your browser and nothing reaches me.',
    },
  ],
  next: {
    title: "What's next",
    text: "What's in the workshop right now. None of it is live yet.",
    items: [
      {
        title: 'Artistic QR code shop',
        status: 'In progress',
        text: 'Each code will be a one-off illustration. Buyers get a dashboard to change where it points whenever they like, with no need to print it again.',
      },
      {
        title: 'FindYourPilot on mobile',
        status: 'In testing',
        text: 'The drone pilot map, as an app for iPhone and Android.',
      },
      {
        title: 'PharmaNotes',
        status: 'Prototype',
        text: 'Reminds you when to take each medicine and records when you actually took it.',
      },
    ],
    cta: 'Interested in one of them? Email me',
  },
  services: {
    title: 'What I can do for you',
    text: "I can take on the whole project or just the part you're missing.",
    example: 'Example',
    items: [
      {
        title: 'Websites and apps',
        text: 'From a website for your business to a product with users and maps. Fast, and comfortable on a phone.',
        example: 'FindYourPilot',
      },
      {
        title: 'AI that solves a specific problem',
        text: 'Assistants that answer from your documentation, meeting summaries or image editing.',
        example: 'Assistant for websites',
      },
      {
        title: 'Automation and integrations',
        text: 'I connect your website to your ERP, CRM or email so nobody has to copy data by hand.',
        example: 'n8n automations',
      },
      {
        title: 'Hosting and servers',
        text: 'I put the project online with Docker and Dokploy, and set up updates so they stay painless.',
        example: 'Hodlienda',
      },
    ],
  },
  method: {
    title: 'How I work',
    text: 'Four steps, so you always know where we are.',
    steps: [
      {
        title: 'Understand',
        text: 'We talk about what you need, who will use it and which systems have to be connected.',
      },
      {
        title: 'Build',
        text: 'I work in stages you can see as they land, with tidy code that is easy to maintain.',
      },
      {
        title: 'Connect',
        text: 'I link it to the tools you already use and automate the repetitive work.',
      },
      {
        title: 'Launch',
        text: 'I put it online and leave things ready to release new versions without surprises.',
      },
    ],
  },
  timeline: {
    title: 'My background',
    text: "Where I've worked and what I did there.",
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    experience: [
      {
        date: 'September 2026 – now',
        title: 'Web3 developer',
        place: 'Trustyfy',
        text: 'I build the wallet interface (balances, transfers, swaps and cards) and connect it to the blockchain to read data and sign transactions.',
      },
      {
        date: '2024 – 2026',
        title: 'Full stack developer',
        place: 'JNC · San Javier, Murcia',
        text: 'I ran the internal technical support system, connected to the A3ERP business software, and built custom apps: CRM, order picking, time tracking and accounting.',
      },
      {
        date: '2022 – 2024',
        title: 'Mid-level developer',
        place: 'NTT Data · Remote',
        text: 'Two promotions in just over a year. I also supported and trained other areas of the company.',
      },
      {
        date: '2021 – 2022',
        title: 'Web developer',
        place: 'NTT Data · Murcia',
        text: 'React components for the commercial website of a multinational energy company, on a team of 15.',
      },
    ],
    education: [
      {
        date: '2019 – 2021',
        title: 'Higher vocational diploma in Web Application Development',
        place: 'IES Dos Mares · San Pedro del Pinatar, Murcia',
        text: 'Interfaces, databases and application deployment.',
      },
      {
        date: '2018 – 2019',
        title: 'IT Systems Administration (not completed)',
        place: 'CIPF Carlos Tercero · Cartagena, Murcia',
        text: 'Networks, systems and security.',
      },
    ],
  },
  technologies: {
    title: 'Technologies I use',
    text: 'The ones I work with, and what I use each one for.',
  },
  faq: {
    title: 'Before you write',
    text: 'What people usually ask before we start.',
    items: [
      {
        q: 'Do you work remotely?',
        a: "Yes. I've worked remotely with teams spread across Spain. If you'd rather meet in person, I'm in Murcia.",
      },
      {
        q: 'Can you connect the website to my ERP?',
        a: "Yes. I've synced stock, customers, orders and invoices between web portals and A3ERP, so the data stays up to date on both sides.",
      },
      {
        q: 'How is the project published and updated?',
        a: 'I use Git to track changes and Docker to publish them. Releases can be automated with Azure DevOps or Jenkins.',
      },
    ],
  },
  contact: {
    title: 'Tell me what you need',
    text: "Three lines are enough: what you want to do, who it's for and when you need it. I read it and reply myself.",
    button: 'Send me an email',
    subject: 'Hi Juan, I have a project',
  },
  footer: {
    text: 'Websites, AI products and automations. Remote or in Murcia, Spain.',
    here: 'On this site',
    contact: 'Contact',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    made: 'Built with React + TypeScript + Tailwind v4',
  },
  cookies: {
    title: 'Cookies and privacy',
    before: 'We use ',
    after:
      ' and our own analytics tools to understand how you use this site and make it better. If you accept, we collect anonymous data about your visit. You can reject analytics cookies and keep browsing with nothing missing.',
    reject: 'Reject analytics',
    accept: 'Accept all',
    note: 'We comply with the GDPR. You can change your mind at any time by clearing your browser cookies.',
  },
  aboutPage: {
    title: "Hi, I'm ",
    paragraphs: [
      "I code for a living and also once the working day is over. What I enjoy most is watching someone use a thing that was only an idea a month ago.",
      'I studied Web Application Development and joined NTT Data in 2021, where I was promoted twice and ended up training other areas. Then, at JNC, I learned what a small company really needs: a website, a warehouse and invoices that talk to each other.',
      'I now work at Trustyfy on a wallet interface and its blockchain connection. The products I make on my own live on my own server.',
    ],
    contact: 'Get in touch',
    github: 'View GitHub',
    role: 'Web developer',
    place: 'Murcia, Spain',
    birth: '18 November 1998',
    focus: 'A3ERP and SQL Server integrations',
    traitsText: "What you'll notice if we work together.",
    ctaTitle: 'Shall we talk about your next project?',
    ctaText: "Write to me if you have a commission, a job offer or a question about anything you've seen here.",
    ctaButton: 'Write a message',
    ctaGithub: 'Visit GitHub',
  },
}
