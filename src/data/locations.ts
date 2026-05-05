export interface Location {
  slug: string;
  name: string;
  city: string;
  state: string;
  region: string;
  shortLabel: string;
  street: string;
  street2?: string;
  zip: string;
  fullAddress: string;
  phone: string;
  phoneTel: string;
  bookingUrl: string;
  bookingProvider: 'Mangomint' | 'Waitwhile';
  lat: number;
  lng: number;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
  image: string;
  imageAlt: string;
  walkInsWelcome: boolean;
  freeParking: boolean;
  notes?: string;
  nearbyAreas: string[];
}

export const locations: Location[] = [
  {
    slug: 'charlotte',
    name: 'South End Charlotte',
    city: 'Charlotte',
    state: 'NC',
    region: 'North Carolina',
    shortLabel: 'Charlotte',
    street: '1422 S Tryon Street',
    street2: 'Suite 150',
    zip: '28203',
    fullAddress: '1422 S Tryon Street, Suite 150, Charlotte, NC 28203',
    phone: '(704) 412-3100',
    phoneTel: '+17044123100',
    bookingUrl: 'https://booking.mangomint.com/hawkfadebarbershop/southendcharlotte',
    bookingProvider: 'Mangomint',
    lat: 35.2171,
    lng: -80.8582,
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3259.5721735780508!2d-80.85824272423288!3d35.2171241727406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88569f82529e29b3%3A0x9885e42b46e60223!5e0!3m2!1sen!2sin!4v1721111790640!5m2!1sen!2sin',
    mapDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Hawk+%26+Fade+Barbershop+1422+S+Tryon+Street+Charlotte+NC+28203',
    image: '/images/location-charlotte.jpg',
    imageAlt: 'Hawk & Fade Barbershop South End Charlotte storefront',
    walkInsWelcome: true,
    freeParking: true,
    notes:
      'Flagship location. Famous for the Air Jordan sneaker wall display. Steps from South End restaurants and nightlife.',
    nearbyAreas: ['South End', 'Dilworth', 'South Park', 'Uptown Charlotte', 'Wesley Heights'],
  },
  {
    slug: 'kernersville',
    name: 'Kernersville',
    city: 'Kernersville',
    state: 'NC',
    region: 'North Carolina',
    shortLabel: 'Kernersville',
    street: '1060 S. Main Street',
    street2: 'Suite D',
    zip: '27284',
    fullAddress: '1060 S. Main Street, Suite D, Kernersville, NC 27284',
    phone: '(336) 515-8000',
    phoneTel: '+13365158000',
    bookingUrl: 'https://waitwhile.com/locations/hawkfadekernersville/services',
    bookingProvider: 'Waitwhile',
    lat: 36.1201,
    lng: -80.0731,
    mapEmbedUrl:
      'https://www.google.com/maps?q=1060+S+Main+Street+Kernersville+NC+27284&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Hawk+%26+Fade+Barbershop+1060+S+Main+Street+Kernersville+NC+27284',
    image: '/images/location-kernersville.jpg',
    imageAlt: 'Hawk & Fade Barbershop Kernersville NC storefront',
    walkInsWelcome: true,
    freeParking: true,
    nearbyAreas: ['Kernersville', 'Winston-Salem', 'High Point', 'Greensboro', 'Oak Ridge'],
  },
  {
    slug: 'durham',
    name: 'Durham — University Area',
    city: 'Durham',
    state: 'NC',
    region: 'North Carolina',
    shortLabel: 'Durham',
    street: '4015 University Drive',
    zip: '27707',
    fullAddress: '4015 University Drive, Durham, NC 27707',
    phone: '(984) 377-6780',
    phoneTel: '+19843776780',
    bookingUrl: 'https://booking.mangomint.com/hawkfadebarbershop/durham',
    bookingProvider: 'Mangomint',
    lat: 35.9723,
    lng: -78.9462,
    mapEmbedUrl:
      'https://www.google.com/maps?q=4015+University+Drive+Durham+NC+27707&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Hawk+%26+Fade+Barbershop+4015+University+Drive+Durham+NC+27707',
    image: '/images/location-durham.jpg',
    imageAlt: 'Hawk & Fade Barbershop Durham NC storefront',
    walkInsWelcome: true,
    freeParking: true,
    nearbyAreas: ['Hope Valley', 'Southpoint', 'Duke University', 'Chapel Hill', 'Forest Hills'],
  },
  {
    slug: 'greenville',
    name: 'Downtown Greenville',
    city: 'Greenville',
    state: 'SC',
    region: 'South Carolina',
    shortLabel: 'Greenville',
    street: '125 N Main St',
    zip: '29601',
    fullAddress: '125 N Main St, Greenville, SC 29601',
    phone: '(864) 867-0080',
    phoneTel: '+18648670080',
    bookingUrl: 'https://booking.mangomint.com/hawkfadebarbershop/greenvillesouthcarolina',
    bookingProvider: 'Mangomint',
    lat: 34.8526,
    lng: -82.394,
    mapEmbedUrl:
      'https://www.google.com/maps?q=125+N+Main+St+Greenville+SC+29601&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Hawk+%26+Fade+Barbershop+125+N+Main+St+Greenville+SC+29601',
    image: '/images/location-greenville.jpg',
    imageAlt: 'Hawk & Fade Barbershop Downtown Greenville SC storefront',
    walkInsWelcome: true,
    freeParking: false,
    nearbyAreas: ['Downtown Greenville', 'West End', 'North Main', 'Augusta Road', 'Falls Park'],
  },
];

export const getLocation = (slug: string): Location | undefined =>
  locations.find((l) => l.slug === slug);

export const charlotteLocation = locations[0];
