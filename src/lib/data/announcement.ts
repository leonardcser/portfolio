export interface Announcement {
  /** Short name of what is coming up */
  title: string;
  /** When and where, kept short enough for one line on desktop */
  details: string;
  /** One line on what it is about */
  note: string;
  href: string;
  logo: string;
  /** Last day it is shown, `YYYY-MM-DD` */
  until: string;
}

/** An upcoming event shown above the home page hero until it is over. */
export const announcement: Announcement = {
  title: 'AI Days 2027',
  details: '17-19 Feb, Geneva, Yverdon and Fribourg',
  note: 'Applied AI for SMEs',
  href: 'https://ai-days.swiss-ai-center.ch/en',
  logo: '/images/logo_ai-days.png',
  until: '2027-02-19',
};

/** Whether the announcement is still upcoming or running on `now`. */
export function isAnnouncementActive(a: Announcement, now = new Date()) {
  return now <= new Date(`${a.until}T23:59:59`);
}
