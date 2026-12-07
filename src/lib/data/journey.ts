import type { TimelineItemProps } from '#lib/components/site/TimelineItem.svelte';

/** Education and work, newest first. */
export const journey: TimelineItemProps[] = [
  {
    logo: '/images/logo_heig-vd.png',
    title: 'HEIG-VD',
    description:
      'I am currently studying at HEIG-VD in order to deepen my knowledge in machine learning. I am also working as a student assistant working on various ML and MLOps projects.',
    date: '2023 - Present',
  },
  {
    logo: '/images/logo_scrapeout.png',
    logoClass: 'w-8',
    title: 'Scrapeout',
    description:
      'I founded a data analytics company tackling fraud prevention and detection of conflicts of interest. I was able to learn about real life entrepreneurship and manage challenges along the business growth.',
    date: '2021 - 2023',
  },
  {
    logo: '/images/logo_epflentrepreneurclub.png',
    logoClass: 'h-10',
    title: 'EPFL Entrepreneur Club',
    description:
      'During my studies, I was a member of the EPFL Entrepreneur Club where I was able to learn from and collaborate with other entrepreneurs.',
    date: '2021 - 2023',
  },
  {
    logo: '/images/logo_epfl.png',
    logoClass: 'w-18',
    title: 'École Polytechnique Fédérale de Lausanne (EPFL)',
    description:
      'I discovered my passion for computer science here at EPFL. I studied OOP in Java and Numerical Computation.',
    date: '2020 - 2023',
  },
];
