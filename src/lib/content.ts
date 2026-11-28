export type EventItem = {
  id: string;
  name: string;
  description: string;
  event_date: string;
  location: string;
  photo_url: string;
  is_upcoming: boolean;
  sort_order: number;
};

export const events: EventItem[] = [
  {
    id: 'default-upcoming',
    name: 'First Tabling Event',
    description:
      'Introducing Columbia 4 PanCAN through its first tabling event to a Columbia student audience. Come by Lerner Ramps for some yummy Purple PanCAN Ube cookies and to learn more about pancreatic cancer research.',
    event_date: 'Friday, November 13, 2026',
    location: 'Lerner Ramps',
    photo_url: '/images/events/awareness-tabling.webp',
    is_upcoming: true,
    sort_order: 0,
  },
  ...[
    ['Expert Networking Panels', 'Meet pancreatic cancer professionals in research and medicine.', 'professional-panels'],
    ['Patient & Family Panels', 'Hear from pancreatic cancer patients and their families.', 'patient-family-panels'],
    ['Monthly Meetings', 'Bringing together campus life each month.', 'chapter-meetings'],
    ['Awareness Tabling', 'Tabling on campus to raise awareness.', 'awareness-tabling'],
    ['Fundraisers', 'Fun fundraisers throughout the year.', 'fundraisers'],
  ].map(([name, description, photo], i) => ({
    id: `default-${photo}`,
    name,
    description,
    event_date: '',
    location: '',
    photo_url: `/images/events/${photo}.webp`,
    is_upcoming: false,
    sort_order: i + 1,
  })),
];
