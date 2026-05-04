export interface FoodItem {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
  badge?: string;
}

export interface DealItem {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  tag: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  comment: string;
  rating: number;
  role: string;
}
