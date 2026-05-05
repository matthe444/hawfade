export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; sublabel?: string }[];
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  {
    label: 'Locations',
    href: '/charlotte/',
    children: [
      { label: 'Charlotte', href: '/charlotte/', sublabel: 'South End — 1422 S Tryon St' },
      { label: 'Kernersville', href: '/kernersville/', sublabel: '1060 S. Main Street' },
      { label: 'Durham', href: '/durham/', sublabel: '4015 University Drive' },
      { label: 'Greenville', href: '/greenville/', sublabel: '125 N Main St — Downtown' },
    ],
  },
  { label: 'About', href: '/about/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

export const FACEBOOK_URL = 'https://www.facebook.com/hudsonhawk/';
export const INSTAGRAM_URL = 'https://www.instagram.com/hawkandfade/';

export const SITE_URL = 'https://www.hawkfade.com';
export const BRAND_NAME = 'Hawk & Fade Barbershop';
export const TAGLINE = 'Precision Cuts. Premium Grooming. Unmatched Experience.';
export const SECONDARY_TAGLINE =
  'Your destination for quality barbers and grooming in the Carolinas';
