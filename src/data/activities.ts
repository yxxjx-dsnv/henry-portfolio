import type { Activity } from '../types';

export const activities: Activity[] = [
  {
    prefix: 'Software Engineer (SWE) / Project Manager (PM) at ',
    link: { label: 'LIVEALL', url: 'https://liveall.kr' },
    suffix: ' (리브올)',
    date: 'Sep 2026 - Present',
    logo: '/Images/liveall.png',
    detail: [
      "I own LIVEALL's product engineering, from data modeling through deployment.",
      'I built and shipped ITKKUM (잇꿈), the participant app and admin dashboard for an 80-participant youth program. The participant app is an installable PWA built with React 19, TypeScript, Vite and TanStack Query, with check-ins validated by Zod. The admin side is a Refine dashboard that tracks each flagged case from new to closed and keeps a full audit trail. The backend is Supabase Postgres with row-level security. Risk detection runs in database triggers and pg_cron jobs, sign-up goes through an Edge Function behind Cloudflare Turnstile, and the system is tested with pgTAP and Playwright.',
      'LIVEWORK (리브워크) is a disability-employment platform in development. As project manager I am scoping its employer and operations dashboards. The groundwork is in place: a pnpm monorepo with an Expo worker app and a Refine operations console on Supabase, with access rules verified by pgTAP tests.',
      'I built the company website, liveall.kr, from day one and continue to ship updates. It is a static site with scroll-driven UI in vanilla JavaScript, hosted on Cloudflare Pages, with edge redirects, DNS and email routing also on Cloudflare. For search it uses hreflang tags, JSON-LD structured data and multilingual sitemaps.',
    ],
  },
  {
    prefix: 'AI/Robotics Engineering Intern at ',
    link: { label: 'Incheon Robotics', url: 'https://incheonrobotics.com' },
    suffix: ' (주식회사 인천로보틱스)',
    date: 'Aug 2026 - Oct 2026',
    slug: 'incheon-robotics',
    logo: '/Images/incheon-robotics.png',
    detail: [
      'Incheon Robotics builds ASRS (automated storage and retrieval systems) for warehouse logistics: a grid of bins, a fleet of low-power robots that each carry up to 30 kg, a modular elevator that scales the rack vertically, and a kiosk where an operator calls for a bin the way you would order from a vending machine. Its Deep-N AI retrieval, patented in Korea, reaches a bin stacked ten layers deep in about 36 seconds and cuts the floor space a warehouse needs by roughly 80%. The first full deployment, a logistics hub in Gwangju, went live in December 2025 and took the site from eighteen operators to six. The company is headquartered at the Incheon Global Campus in Songdo, with an R&D centre in Mapo, Seoul.',
      'I joined on August 10, 2026 and was there until October 2026, reporting directly to the CEO. My main assignment was the voice layer on that kiosk: an operator speaks, an AI works out what they asked for, and a robot on the floor goes to get it. Alongside that I worked on the robot build itself, the hardware.',
      'The company is foreign-founded but operates in Korea, so the role had a second half: as a fluent Korean speaker I worked on the company website and on its communication with partners and customers.',
    ],
  },
  {
    prefix: 'The Greenstone Grind',
    suffix: ' — mine-life immersion with the Ontario Mining Association × Equinox Gold',
    date: 'Feb 2026',
    slug: 'greenstone-grind',
    logo: ['/Images/oma.svg', '/Images/equinox-gold.svg'],
    detail: [
      'Selected as one of 11 U of T Engineering students from 75+ applicants for a week inside an operating gold mine in Geraldton, Ontario, rotating through open-pit operations, the mill, geology, maintenance, and emergency response. The full story, with photographs, lives on its own page.',
    ],
  },
  {
    prefix: 'Event Dept. Executive at ',
    link: { label: 'UTKESA', url: 'https://www.instagram.com/utkesa_official/' },
    suffix: ' (Korean Engineering Students\' Association)',
    date: 'Sep 2025 - Aug 2026',
    slug: 'utkesa',
    logo: '/Images/utkesa.png',
    detail: [
      'The University of Toronto Korean Engineering Students\' Association connects Korean engineering students through academic support, professional development, and social networking. I joined the Event Department as an intern in September 2025, became an executive in January 2026, and served until August 2026.',
      'In the Event Department I helped plan and run UTKESA\'s social and professional events, handling logistics and collaborations.',
      'On the event team I supported UTKESA\'s Samil-jeol donation with the Korea Root Initiative toward preserving the Royal Ontario Museum\'s Korean Gallery, Canada\'s only permanent Korean gallery, which faced possible closure for lack of a dedicated curator. The executive team raised the contribution over the year; it is documented on UTKESA\'s LinkedIn.',
    ],
  },
  {
    prefix: 'Founder & CEO at ',
    link: { label: 'MONO', url: '/projects/aerious#mono' }, // its story, inside the ÆRIOUS page
    suffix: ' (Startup)',
    date: 'May 2025 - On hold',
    logo: '/media/mono/mono-logo.png',
    detail: [
      'Designed an AI resale analytics platform meant to predict a product\'s resale profit and automate its Shopify listing, to take the guesswork out of sourcing and pricing. It has not launched and is on hold.',
    ],
  },
  {
    prefix: 'Project Leader at WGSS Grad Council 2025 ',
    link: { label: '(@wgssgrads25)', url: 'https://www.instagram.com/wgssgrads25/' },
    date: 'May 2024 - Jun 2025',
    logo: '/Images/wgss-grads25.png',
    detail: [
      'Elected to run the Class of 2025’s senior events: Spirit Week, the Grad Cruise, and the graduation ceremony. I handled the budgets and the problems that came up.',
    ],
  },
  {
    prefix: 'President at WGSS LEO Club ',
    link: { label: '(@wgssleos)', url: 'https://www.instagram.com/wgssleos/' },
    date: 'Sep 2023 - Jun 2025',
    logo: '/Images/leo.png',
    detail: [
      'Treasurer, then President, of a club whose fundraising and community service had gone quiet. I set up financial tracking, grew membership through eco-awareness projects like campus recycling, and expanded its local volunteering.',
    ],
  },
  {
    prefix: 'Co-President / Director of Planning & Development Dept. at ',
    link: { label: 'Unity 4 Charity (U4C)', url: 'https://unity4charity.com' },
    date: 'Aug 2023 - Apr 2025',
    logo: '/Images/u4c.png',
    detail: [
      'Took a loose group and made it a certified BC non-profit, with proper departments and automated volunteer systems. We ran refugee aid campaigns, grew donations by 40%, and partnered with local organizations.',
    ],
  },
  {
    prefix: 'Vice-President at WGSS Korean Culture Club ',
    link: { label: '(@wgsskoreancultureclub)', url: 'https://www.instagram.com/wgsskoreancultureclub/' },
    date: 'Jun 2024 - Mar 2025',
    logo: '/Images/kcc.png',
    detail: [
      'Organized the club’s cultural showcases, traditional food festivals, and Korean language workshops for the school, and grew participation.',
    ],
  },
  {
    prefix: 'Teaching Assistant (TA) at ',
    link: { label: 'Canada Kwanglim Korean School', url: 'https://www.kwanglim.ca/school' },
    date: 'Aug 2024 - Dec 2024',
    logo: '/Images/kwanglim.svg',
    detail: [
      'Assisted the advanced Korean classes, preparing students for the TOPIK exam with custom lesson plans and real-life examples, plus Q&A and one-on-one tutoring.',
    ],
  },
];
