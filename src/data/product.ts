export const HERO_GALLERY = [
  {
    src: '/715yAKuzB8L._AC_UF1000,1000_QL80_.jpg',
    alt: 'Luxury studio shot of the Golden Dragon T9 trimmer standing beside its retail box on marble',
    label: 'Studio marble shot',
  },
  {
    src: '/IMG_40cb7ca6-4dc5-498c-b50f-f4c6615d4cd9.jpg',
    alt: 'Golden Dragon T9 trimmer full bundle with four labeled combs, USB cable, brush and packaging',
    label: 'Full bundle breakdown',
  },
];

const REVIEW_PACKAGING_URL = '/1797025378760.jpg';
const REVIEW_UNBOXING_URL = '/1797025387176.jpg';
const REVIEW_MACRO_URL = '/1797025454560.jpg';

export interface Bundle {
  id: string;
  label: string;
  units: number;
  price: number;
  compareAtPrice: number;
  tagline: string;
  badge?: string;
  freeGift?: string;
}

export const BUNDLES: Bundle[] = [
  {
    id: '1-unit',
    label: 'Buy 1 Unit',
    units: 1,
    price: 2499,
    compareAtPrice: 3999,
    tagline: 'Standard Pack',
  },
  {
    id: '2-units',
    label: 'Buy 2 Units',
    units: 2,
    price: 4299,
    compareAtPrice: 7998,
    tagline: 'Save Rs. 700',
    badge: 'BEST VALUE',
    freeGift: 'Free Grooming Comb Included',
  },
];

export const PRODUCT = {
  name: 'Vintage T9 Professional Golden Dragon Metal Trimmer',
  brand: 'GroomPro PK',
};

export interface Review {
  name: string;
  city: string;
  rating: number;
  comment: string;
  photo: string;
  photoAlt: string;
  photoCaption: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Hamza Khan',
    city: 'Karachi',
    rating: 5,
    comment:
      "Bhai TCS rider ne parcel check karne diya. Same box deliver hua hai jo video mein tha. Original 'UP+ Upgrade Golden Dragon' box hai. 10/10 original product!",
    photo: REVIEW_PACKAGING_URL,
    photoAlt: 'Customer holding the retail packaging box of the Vintage T9 Golden Dragon trimmer',
    photoCaption: 'Packaging proof - original retail box delivered',
  },
  {
    name: 'Usman Ali',
    city: 'Lahore',
    rating: 5,
    comment:
      'Box khol kar check kiya. Saath mein 4 guide combs, USB fast charging cable aur cleaning brush sab intact hain. Machine ka weight heavy metal ka hai, plastic copy nahi hai.',
    photo: REVIEW_UNBOXING_URL,
    photoAlt: 'Unboxing flat lay showing the golden trimmer with guide combs, USB cable and cleaning brush',
    photoCaption: 'Full accessories unboxing - all items received',
  },
  {
    name: 'Bilal Ahmed',
    city: 'Islamabad',
    rating: 5,
    comment:
      'Hath mein pakar kar feel hota hai luxury cheez hai. Dragon ki carving bohot sharp hai aur blades bilkul zero-gap hain. Shave aur beard fade barber shop jese banti hai.',
    photo: REVIEW_MACRO_URL,
    photoAlt: 'Close-up of hand holding the golden metal trimmer showing dragon engraving detail',
    photoCaption: 'Metal body & dragon engraving detail',
  },
];
