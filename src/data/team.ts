export interface TeamMember {
  name: string;
  title: string;
  location: string;
  bio: string;
  image?: string;
  alt?: string;
  isJoinCard?: boolean;
}

export const team: TeamMember[] = [
  {
    name: 'Paul',
    title: 'Senior Barber',
    location: 'South End Charlotte',
    bio: 'Paul is one of the most-requested barbers in South End — known for fades that read sharp from across the room and a chair-side energy that makes even first-timers feel at home. Skilled across all hair types, all ages.',
    image: '/images/barber-expert-01.png',
    alt: 'Paul, senior barber at Hawk & Fade South End Charlotte',
  },
  {
    name: 'Payton',
    title: 'Master Barber',
    location: 'South End Charlotte',
    bio: 'Payton brings precision, patience, and conversation to every chair. A favorite for kids cuts and detail-driven scissor work, with a reputation for getting the look exactly right the first time.',
    image: '/images/barber-expert-02.png',
    alt: 'Payton, master barber at Hawk & Fade South End Charlotte',
  },
  {
    name: 'Join Our Team',
    title: 'Now Hiring',
    location: 'All Locations',
    bio: 'We are always looking for skilled barbers who take their craft seriously. If you live to make people look great and want to work in a high-energy, supportive shop — get in touch.',
    isJoinCard: true,
  },
];
