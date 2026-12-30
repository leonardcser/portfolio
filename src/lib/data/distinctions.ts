import { LuGlobe } from 'svelte-icons-pack/lu';
import type { ProjectLink } from '#lib/data/projects.ts';

export interface Distinction {
  /** Competition or event name */
  event: string;
  /** Organisation that ran the event */
  issuer: string;
  /** Result, e.g. "1st place" */
  result: string;
  /** Year and month, `YYYY-MM` */
  date: string;
  /** Organiser logo, shown at the start of the row */
  logo?: string;
  /** Size adjustment so logos of different shapes look balanced */
  logoClass?: string;
  summary: string;
  /** Project on the site that came out of the event; its links are shown with the result */
  projectId?: string;
  /** Links for a result that has no project on the site */
  links?: ProjectLink[];
}

/** Competition wins, newest first. */
export const distinctions: Distinction[] = [
  {
    event: 'Data-hack Challenge 2026',
    issuer: 'ThinkSport × Spengler Cup Davos',
    result: '1st place',
    date: '2026-12',
    logo: '/images/distinctions/thinksport.svg',
    logoClass: 'h-8',
    summary:
      'Freeze the moment: the goals of the Spengler Cup 2025 final, rebuilt in 3D from the TV broadcast alone. Stop time inside a goal and walk around it in the browser.',
    projectId: 'freeze-the-moment',
  },
  {
    event: 'Hack Apertus, Swiss {ai} Weeks',
    issuer: 'Swiss {ai} Weeks',
    result: 'Winning team, Apertus challenge',
    date: '2026-12',
    logo: '/images/distinctions/swiss-ai-weeks.png',
    summary:
      'Play Apertus: party games where one player is Apertus, the Swiss open LLM, to collect the Swiss human judgment it was never trained on.',
    links: [{ label: 'Visit Site', href: 'https://playapertus.ch', icon: LuGlobe }],
  },
  {
    event: 'CYD Campus LLM Hackathon',
    issuer: 'armasuisse',
    result: '1st place',
    date: '2026-09',
    logo: '/images/distinctions/swiss-confederation.svg',
    logoClass: 'h-9',
    summary:
      'Found disinformation narratives in Twitter posts with statistical and clustering methods, ahead of larger LLM-based approaches.',
  },
  {
    event: 'Hacking Health Besançon',
    issuer: 'Hacking Health',
    result: 'Winning team',
    date: '2025-10',
    logo: '/images/distinctions/hacking-health.png',
    summary:
      'A prototype for non-invasive, multi-analyte health monitoring, built in a multidisciplinary team.',
  },
  {
    event: 'Design Thinking Sprint',
    issuer: 'TL (Transports Lausannois)',
    result: '1st place',
    date: '2024-09',
    logo: '/images/distinctions/tl.svg',
    logoClass: 'w-8',
    summary:
      'A three-day sprint on modernising public transport with transparent LED panels, with a vision for Place de l’Europe.',
  },
  {
    event: 'ACM SIGSPATIAL GISCUP 2023',
    issuer: 'ACM SIGSPATIAL',
    result: '1st place',
    date: '2023-11',
    logo: '/images/distinctions/acm-sigspatial.png',
    summary: 'Detected supraglacial lakes in Greenland from satellite imagery.',
    projectId: 'greenland-lakes',
  },
  {
    event: 'IFWG Suptech Hackathon',
    issuer: 'Intergovernmental Fintech Working Group',
    result: '1st place',
    date: '2021-06',
    logo: '/images/distinctions/ifwg.png',
    summary:
      'The first annual supervisory technology hackathon, on automated data collection, AI for fraud detection and forecasting.',
    projectId: 'scrapeout',
  },
  {
    event: 'EPFL CS-107 Competition',
    issuer: 'EPFL',
    result: '1st place',
    date: '2020-01',
    logo: '/images/logo_epfl.png',
    logoClass: 'w-11',
    summary: 'Recreated Pac-Man in Java, against about 300 teams.',
    projectId: 'pacman',
  },
];
