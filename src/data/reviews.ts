export interface Review {
  id: number;
  name: string;
  rating: number;
  title: string;
  text: string;
  barber: string | null;
  location: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: 'Jordan Walker',
    rating: 5,
    title: 'First barbershop experience — blown away',
    text: "This was my first time at a Barber Shop. I had Paul and he was absolutely incredible. Super personable guy. I can tell the crew works well together. They were vibing well and it was a fun atmosphere. Everyone was friendly and the place smells good with a nice ambiance. I will definitely be a returning customer.",
    barber: 'Paul',
    location: 'Charlotte',
  },
  {
    id: 2,
    name: 'Thane Pardue',
    rating: 5,
    title: 'Paul is the real deal',
    text: 'I experienced this place and the barber was named Paul. I had heard about him by my other friends. He was great. He does short hair, fades and beards. The people I know who have been to him are all happy and they are all different ages young and old. He does all kinds of hair — white hair and African hair. The place is great. I really relaxed.',
    barber: 'Paul',
    location: 'Charlotte',
  },
  {
    id: 3,
    name: 'Ashley Barre',
    rating: 5,
    title: 'Payton is incredible with kids',
    text: "Absolutely top-notch service! My experience at Hawk & Fade was fantastic from start to finish. The atmosphere was clean, welcoming, and relaxed. Payton really knows her craft — attention to detail, great conversation, and most importantly, a flawless haircut. She took the time to listen to what my boys wanted and made sure everything was perfect before they left the chair. Highly recommend to anyone looking for a skilled and professional barber. We'll definitely be back!",
    barber: 'Payton',
    location: 'Charlotte',
  },
  {
    id: 4,
    name: 'Ankit Chainani',
    rating: 4,
    title: 'Very unique shop — love the Jordan wall',
    text: 'Not my regular store, I had to get an emergency cut and decided to visit this shop. Had a decent experience. Very unique shop though — love the wall with Jordans, very creative.',
    barber: null,
    location: 'Charlotte',
  },
];

export const averageRating =
  reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

export const reviewCount = reviews.length;
