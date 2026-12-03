import type { Experience } from '../types/content'

const EXPERIENCE: Experience[] = [
  {
    type: 'work',
    title: {
      sv: 'LIA 2, utvecklare',
      en: 'Internship 2 (LIA), developer',
    },
    organization: 'Irori Security',
    start: '2026-08',
    description: {
      sv: [
        'En intern läroplattform där medarbetare föreslår presentationer som administratörer godkänner och lägger in i schemat. Kollegor kan sedan anmäla sig. Jag ansvarar för databas, backend, frontend och drift.',
        'Backend i Java och Spring Boot, med ett REST API i tre lager och behörigheter via Spring Security.',
        'Frontend i React och TypeScript.',
        'Infrastrukturen skriver jag som kod i Bicep. Appen körs i Azure Container Apps med Cosmos DB, Key Vault och ett privat nätverk.',
        'Automatiska tester och driftsättning (CI/CD) i GitHub Actions. Integrationstesterna körs mot en emulator för Cosmos DB i Testcontainers.',
        'Utvecklingsmiljön kan rivas och byggas upp igen för att spara pengar.',
      ],
      en: [
        "An internal learning platform where employees propose talks that admins approve and put on the schedule. Colleagues can then sign up. I'm responsible for the database, backend, frontend and operations.",
        'Backend in Java and Spring Boot, with a three-layer REST API and access control through Spring Security.',
        'Frontend in React and TypeScript.',
        'I write the infrastructure as code in Bicep. The app runs on Azure Container Apps with Cosmos DB, Key Vault and a private network.',
        'Automated tests and deployment (CI/CD) in GitHub Actions. The integration tests run against a Cosmos DB emulator in Testcontainers.',
        'The dev environment can be torn down and rebuilt to save money.',
      ],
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
    project: 'learning-platform',
  },
  {
    type: 'education',
    title: {
      sv: 'Fullstack-utvecklare',
      en: 'Full-stack developer',
    },
    organization: 'Företagsuniversitetet',
    start: '2024-08',
    end: '2026-12',
    description: {
      sv: [
        'Kurser i bland annat HTML och CSS, JavaScript, React och Angular, databaser, backend med Node.js och Java, säker applikationslivscykel och agilt arbetssätt.',
      ],
      en: [
        'Courses in HTML and CSS, JavaScript, React and Angular, databases, backend with Node.js and Java, secure application lifecycle and agile working.',
      ],
    },
  },
  {
    type: 'work',
    title: {
      sv: 'LIA 1, utvecklare',
      en: 'Internship 1 (LIA), developer',
    },
    organization: 'Irori Security',
    start: '2025-10',
    end: '2026-01',
    description: {
      sv: [
        'Byggde en intern webbplats för projektidéer. Lärde mig grunderna i Azure.',
        'Serverlöst API i C# med Azure Functions och frontend i TypeScript på Static Web Apps.',
        'Inloggning med Microsoft Entra ID via MSAL. Infrastrukturen skrev jag i Bicep.',
      ],
      en: [
        'Built an internal website for project ideas. Learned the basics of Azure.',
        'Serverless API in C# with Azure Functions, and a TypeScript frontend on Static Web Apps.',
        'Login with Microsoft Entra ID through MSAL. I wrote the infrastructure in Bicep.',
      ],
    },
  },
  {
    type: 'work',
    title: {
      sv: 'Technical Support Specialist',
      en: 'Technical Support Specialist',
    },
    organization: 'Qbtech AB',
    start: '2021-11',
    end: '2023-08',
    description: {
      sv: [
        'Ansvarade ensam för kundsupporten i Europa, via mejl och telefon.',
        'Tog fram en rutin för lagerhantering.',
        'Hjälpte kunder med hårdvara och mjukvara, och skötte logistiken för hårdvaran.',
      ],
      en: [
        'Ran the customer support for Europe on my own, by email and phone.',
        'Set up a routine for inventory management.',
        'Helped customers with hardware and software, and handled the hardware logistics.',
      ],
    },
  },
  {
    type: 'work',
    title: {
      sv: 'Teknisk support',
      en: 'Technical Support',
    },
    organization: 'Teleperformance',
    start: '2020-01',
    end: '2021-11',
    description: {
      sv: [
        'Hjälpte privatkunder med Apples produkter via telefon och chatt. Befordrad två gånger.',
      ],
      en: [
        'Helped consumers with Apple products by phone and chat. Promoted twice.',
      ],
    },
  },
  {
    type: 'education',
    title: {
      sv: 'Teknik och samhällsbyggnad',
      en: 'Technology and civil engineering',
    },
    organization: 'Fredrika Bremergymnasiet',
    start: '2015-08',
    end: '2018-06',
    description: {
      sv: [
        'Stort fokus på tekniska ämnen som matte och fysik.',
        'Även arkitektur och stadsplanering.',
      ],
      en: [
        'Big focus on technical subjects like maths and physics.',
        'Also architecture and urban planning.',
      ],
    },
  },
]

// Ongoing entries (no end) first, then newest start first.
export function getAllExperience(): Experience[] {
  return [...EXPERIENCE].sort((a, b) => {
    if (!a.end !== !b.end) {
      return a.end ? 1 : -1
    }
    return b.start.localeCompare(a.start)
  })
}
