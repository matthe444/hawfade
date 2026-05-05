export interface Service {
  id: string;
  name: string;
  shortName: string;
  price: number;
  description: string;
  duration: string;
  image: string;
  imageRemote: string;
  alt: string;
  featured: boolean;
}

export const services: Service[] = [
  {
    id: 'haircut',
    name: 'Precision Haircut',
    shortName: 'Haircut',
    price: 40,
    description:
      'Precision haircut with optional hot lather and straight razor neck shave. Our most popular service — tailored to your style, whether classic or contemporary.',
    duration: '45 min',
    image: '/images/service-haircut.png',
    imageRemote:
      'https://hawkfade.com/wp-content/uploads/2024/05/HAWK-AND-FADE-CHARLOTTE-NC-BEST-BARBERSHOP-edited.png',
    alt: 'Precision haircut at Hawk & Fade Barbershop',
    featured: true,
  },
  {
    id: 'straight-razor-shave',
    name: 'Straight Razor Shave',
    shortName: 'Razor Shave',
    price: 40,
    description:
      'Classic shave experience: hot towel prep, cold towel close, pre-shave lotion, hot lather, straight razor, and aftershave finish. The full ritual.',
    duration: '30 min',
    image: '/images/service-razor-shave.jpg',
    imageRemote: 'https://hawkfade.com/wp-content/uploads/2024/06/pexels-cottonbro-3998429-scaled.jpg',
    alt: 'Straight razor shave service at Hawk & Fade Barbershop',
    featured: true,
  },
  {
    id: 'beard-trim',
    name: 'Simple Beard Trim',
    shortName: 'Beard Trim',
    price: 20,
    description:
      'Shape up your beard with a precision trim plus straight razor line-up. Clean edges, sharp definition.',
    duration: '20 min',
    image: '/images/service-beard-trim.jpg',
    imageRemote:
      'https://hawkfade.com/wp-content/uploads/2024/05/SIMPLE-BARD-TRIM-HAWK-AND-FADE-BARBERSHOP-CHARLOTTE-NC-edited.jpeg',
    alt: 'Simple beard trim at Hawk & Fade Barbershop',
    featured: false,
  },
  {
    id: 'beard-trim-half-shave',
    name: 'Beard Trim & ½ Shave',
    shortName: 'Beard & ½ Shave',
    price: 25,
    description:
      'Scissor or clipper trim to sculpt and shape your beard. Includes half-shave finishing detail.',
    duration: '25 min',
    image: '/images/service-beard-half-shave.jpg',
    imageRemote: 'https://hawkfade.com/wp-content/uploads/2024/06/360_F_288480491_sSOxyfSGfwPlMrHCvpNEQZHTbEiEgkIO.jpg',
    alt: 'Beard trim and half shave at Hawk & Fade Barbershop',
    featured: false,
  },
  {
    id: 'buzz-cut',
    name: 'Buzz Cut',
    shortName: 'Buzz Cut',
    price: 30,
    description:
      'Clean one-length clipper cut with optional hot lather and straight razor neck shave. Low maintenance, sharp results.',
    duration: '30 min',
    image: '/images/service-buzz-cut.jpg',
    imageRemote: 'https://hawkfade.com/wp-content/uploads/2024/06/pexels-maksgelatin-4422102-scaled.jpg',
    alt: 'Buzz cut at Hawk & Fade Barbershop',
    featured: false,
  },
  {
    id: 'shave-and-haircut',
    name: 'Shave & Haircut',
    shortName: 'Shave & Haircut',
    price: 75,
    description:
      'The complete experience — precision haircut plus full straight razor shave. Come in looking good, leave looking exceptional.',
    duration: '75 min',
    image: '/images/service-shave-haircut.jpg',
    imageRemote: 'https://hawkfade.com/wp-content/uploads/2024/06/pexels-instasky-9992819-scaled.jpg',
    alt: 'Shave and haircut combo at Hawk & Fade Barbershop',
    featured: true,
  },
];

export const featuredServices = services.filter((s) => s.featured);
