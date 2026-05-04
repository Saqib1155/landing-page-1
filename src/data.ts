import { DealItem, FoodItem, TestimonialItem } from './types';

export const DEALS: DealItem[] = [
  {
    id: 1,
    title: "Double Cheeseburger Deal",
    description: "Get 2 Double Cheeseburgers and 2 large fries",
    price: "$15.99",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
    tag: "Limited Time"
  },
  {
    id: 2,
    title: "Family Pizza Feast",
    description: "2 Large Pizzas + 1.5L Coke + Garlic Bread",
    price: "$24.99",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
    tag: "Best Value"
  },
  {
    id: 3,
    title: "Crispy Duo",
    description: "2 Fried Chicken Burgers + Large Fries",
    price: "$12.99",
    image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=1000&auto=format&fit=crop",
    tag: "Popular"
  }
];

export const POPULAR_ITEMS: FoodItem[] = [
  {
    id: 1,
    name: "Classic Cheeseburger",
    price: "$5.99",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=1000&auto=format&fit=crop",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Pepperoni Passion",
    price: "$12.99",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
    badge: "Hot"
  },
  {
    id: 3,
    name: "Golden Fries",
    price: "$3.49",
    category: "Sides",
    image: "https://images.unsplash.com/photo-1573016608244-7d523dc6fd81?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "BBQ Chicken Wings",
    price: "$8.99",
    category: "Wings",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?q=80&w=1000&auto=format&fit=crop",
    badge: "Featured"
  },
  {
    id: 5,
    name: "Spicy Zinger Burger",
    price: "$6.99",
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1521305916504-4a1121188589?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Garden Fresh Pizza",
    price: "$11.99",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1000&auto=format&fit=crop"
  }
];

export const CATEGORIES = ["All", "Burgers", "Pizza", "Pasta", "Fries"];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Alex Johnson",
    comment: "The best burgers in town! The delivery was super fast and the food was still piping hot.",
    rating: 5,
    role: "Food Blogger"
  },
  {
    id: 2,
    name: "Sarah Williams",
    comment: "Love their pizza crust. The 'Pepperoni Passion' is my absolute favorite. Highly recommended!",
    rating: 5,
    role: "Local Guide"
  },
  {
    id: 3,
    name: "Michael Chen",
    comment: "Affordable prices and great quality. The 앱 interface is also very user-friendly.",
    rating: 4,
    role: "Regular Customer"
  }
];
