import type { Project } from '../types/content'
import { SITE_URL } from './profile'

const PROJECTS: Project[] = [
  {
    slug: 'learning-platform',
    title: {
      sv: 'Intern läroplattform',
      en: 'Internal learning platform',
    },
    summary: {
      sv: 'Webbplats där medarbetare föreslår, godkänner och bokar interna presentationer för att dela kunskap med varandra.',
      en: 'A website where employees propose, approve and book internal talks to share knowledge with each other.',
    },
    description: {
      sv: [
        'En intern läroplattform på Irori där medarbetare föreslår presentationer för att dela kunskap. Administratörer godkänner och lägger in dem i schemat, och kollegor kan anmäla sig. Internt heter presentationerna Yokoten, och det är därför namnet syns på skärmbilderna.',
        'Jag bygger den ensam under min LIA hos Irori Security, med en handledare som hjälper mig. Backend byggs fortfarande.',
        'Skärmbilderna visar frontend med mockdata. Alla namn och uppgifter är påhittade.',
      ],
      en: [
        'An internal learning platform at Irori where employees propose talks to share knowledge. Admins approve them and put them on the schedule, and colleagues can sign up. Internally the talks are called Yokoten, which is why that name shows up in the screenshots.',
        "I'm building it on my own during my internship (LIA) at Irori Security, with a supervisor who helps me. The backend is still being built.",
        'The screenshots show the frontend with mock data. All names and information are made up.',
      ],
    },
    role: {
      sv: 'Utvecklare (LIA)',
      en: 'Developer (internship)',
    },
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'Cosmos DB',
      'Azure',
      'Bicep',
    ],
    images: [
      {
        src: '/images/yokoten-home.jpg',
        alt: {
          sv: 'Yokotens startsida med nästa Yokoten och ett formulär för att ansöka',
          en: 'The Yokoten start page with the next Yokoten and a form to apply',
        },
      },
      {
        src: '/images/yokoten-upcoming.jpg',
        alt: {
          sv: 'Kommande Yokoten som kort med RSVP, och föregående session',
          en: 'Upcoming Yokotens as cards with RSVP, and the previous session',
        },
      },
      {
        src: '/images/yokoten-archive.jpg',
        alt: {
          sv: 'Arkivet med tidigare Yokoten, filter och sökfält',
          en: 'The archive of past Yokotens with filters and search',
        },
      },
      {
        src: '/images/yokoten-leaderboard.jpg',
        alt: {
          sv: 'Leaderboard med flest hållna Yokoten och längsta serier',
          en: 'The leaderboard with most Yokotens held and longest streaks',
        },
      },
      {
        src: '/images/yokoten-profile.jpg',
        alt: {
          sv: 'Profilsida med statistik och RSVP-översikt',
          en: 'A profile page with stats and an RSVP overview',
        },
      },
    ],
    thumbnail: '/images/yokoten-home-thumb.jpg',
    isPrivate: true,
    date: '2026-08',
    featured: true,
  },
  {
    slug: 'portfolio',
    title: {
      sv: 'Portfoliohemsida',
      en: 'Portfolio website',
    },
    summary: {
      sv: 'En statisk sida i React och TypeScript med terminaltema.',
      en: 'A static site in React and TypeScript with a terminal theme.',
    },
    description: {
      sv: [
        'Sidan du tittar på just nu. Den är helt statisk, utan backend, med terminalinspirerad design och en egen lösning för språkval.',
        'Allt innehåll ligger som data i repot, så att lägga till ett projekt är att lägga till data och bilder.',
      ],
      en: [
        "The site you're looking at right now. It's completely static, with no backend, a terminal-inspired design and a language switcher I built myself.",
        'All the content lives as data in the repo, so adding a project means adding data and images.',
      ],
    },
    role: {
      sv: 'Design och utveckling',
      en: 'Design and development',
    },
    tech: ['TypeScript', 'React', 'Vite', 'CSS'],
    images: [
      {
        src: '/images/portfolio-hero.png',
        alt: {
          sv: 'Portfoliots startsida med ett kodblock, statusen "looking for work" och menyn',
          en: 'The portfolio start page with a code block, the status "looking for work" and the menu',
        },
      },
    ],
    liveUrl: SITE_URL,
    repoUrl: 'https://github.com/Viktorxdd/viktor.portfolio',
    isPrivate: false,
    date: '2026-10',
  },
]

export function getAllProjects(): Project[] {
  return [...PROJECTS].sort((a, b) => {
    if (a.featured !== b.featured) {
      return a.featured ? -1 : 1
    }
    return b.date.localeCompare(a.date)
  })
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
