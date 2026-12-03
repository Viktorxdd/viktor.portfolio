---
name: portfolio-data
description: Datamodellen för portfolions innehåll – Project, Experience, TechItem, Localized<T> och filerna i src/data/. Använd när du lägger till eller ändrar projekt, erfarenheter, tech stack eller typer.
---

# Datamodell

Allt innehåll ligger i `src/data/` (`projects.ts`, `experience.ts`, `techStack.ts`, `profile.ts` + åtkomstfunktioner). Delade typer i `src/types/`. Att lägga till ett projekt = lägga till data + bilder (`public/images/`, komprimerade JPEG/PNG utan metadata) och pusha.

```ts
type Localized<T> = { sv: T; en: T };

type Project = {
  slug: string;
  title: Localized<string>;
  summary: Localized<string>;      // kort text för listan
  description: Localized<string[]>; // längre text för projektsidan, ett stycke per element
  role?: Localized<string>;        // min roll / vad jag gjorde
  tech: string[];                  // ska matcha namn i techStack
  images: { src: string; alt: Localized<string> }[];
  thumbnail?: string;              // beskuren version av första bilden, bara för projektlistan
  repoUrl?: string;                // saknas för privata repos
  liveUrl?: string;
  isPrivate: boolean;              // privat repo → visa bilder + text istället för länk
  date: string;                    // ISO, t.ex. "2026-05"
  featured?: boolean;
};

type Experience = {
  type: "education" | "work" | "other";
  title: Localized<string>;
  organization: string;
  start: string;
  end?: string;                    // saknas = pågående
  description: Localized<string[]>; // en punkt per element
  tech?: string[];                 // visas som en egen "Teknik: ..."-rad, inte som punkt
  project?: string;                // slug på projektet som redan listar tekniken (CV:t hoppar då över den)
};

type TechItem = {
  name: string;
  category: "language" | "framework" | "tool" | "database" | "cloud";
  icon?: string;                   // sökväg under public/, t.ex. "/icons/react.svg"
};

// Om mig-sidan (src/data/about.ts)
type About = {
  bio: Localized<string[]>;         // ett stycke per element
  hobbies: { label: Localized<string>; description: Localized<string[]> }[];
};
```

## Regler

- Projekt sorteras på `date` (nyast först), `featured` först.
- Tech stack-sidan visar bara teknikerna, grupperade per kategori. Vilka tekniker ett projekt använder visas på projektets egen sida (`Project.tech`).
- Texter i `description` kan ha länkar skrivna som `[text](https://...)` (bara `https`). De läses av `RichText`-komponenten.
- Projekt utan bild visar en streckad ruta i listan och på projektsidan.
- Skriv aldrig in telefonnumret i data eller kod. Repot är publikt, se avsnittet CV i `CLAUDE.md`.
- Alla översatta fält använder `Localized<T>` – se skillen `portfolio-i18n`.
- Komponenter hämtar data via hooks i `logic/hooks/` (`useProjects`, `useExperience`, `useTechStack`, `useAbout`), inte direkt från `data/`.
