export interface OffersProps {
  bed: string;
  shower: string;
  occupants: string;
}

export interface PropertyProps {
  name: string;
  rating: number;
  address: {
    state: string;
    city: string;
    country: string;
  };
  image: string;
  category: string[];
  price: number;
  offers: OffersProps;
  discount: string;
  id?: string;
  description?: string;
  reviews?: ReviewProps[];
}

export interface ReviewProps {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
}
