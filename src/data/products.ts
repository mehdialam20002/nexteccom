import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  badge?: string;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Artisan Crossbody",
    price: 189,
    originalPrice: 249,
    description: "Hand-crafted Italian leather crossbody bag with adjustable strap and premium brass hardware. Perfect for everyday elegance.",
    category: "Bags",
    rating: 4.8,
    reviews: 124,
    image: product1,
    images: [product1, product1, product1],
    badge: "Best Seller",
    inStock: true,
  },
  {
    id: "2",
    name: "Studio Pro Headphones",
    price: 349,
    description: "Premium noise-cancelling wireless headphones with 40-hour battery life and studio-grade sound quality.",
    category: "Electronics",
    rating: 4.9,
    reviews: 89,
    image: product2,
    images: [product2, product2, product2],
    badge: "New",
    inStock: true,
  },
  {
    id: "3",
    name: "Minimal Ceramic Watch",
    price: 275,
    description: "Swiss-designed ceramic watch with sapphire crystal glass and Japanese quartz movement.",
    category: "Watches",
    rating: 4.7,
    reviews: 67,
    image: product3,
    images: [product3, product3, product3],
    inStock: true,
  },
  {
    id: "4",
    name: "Aviator Sunglasses",
    price: 165,
    originalPrice: 210,
    description: "Titanium frame aviator sunglasses with polarized lenses and UV400 protection.",
    category: "Accessories",
    rating: 4.6,
    reviews: 203,
    image: product4,
    images: [product4, product4, product4],
    badge: "Sale",
    inStock: true,
  },
  {
    id: "5",
    name: "Leather Laptop Sleeve",
    price: 129,
    description: "Full-grain leather laptop sleeve with microfiber lining. Fits up to 15\" laptops.",
    category: "Bags",
    rating: 4.5,
    reviews: 45,
    image: product5,
    images: [product5, product5, product5],
    inStock: true,
  },
  {
    id: "6",
    name: "Slim Card Wallet",
    price: 79,
    description: "Minimalist card wallet in vegetable-tanned leather. Holds up to 8 cards with RFID protection.",
    category: "Accessories",
    rating: 4.8,
    reviews: 312,
    image: product6,
    images: [product6, product6, product6],
    badge: "Popular",
    inStock: true,
  },
];

export const categories = ["All", "Bags", "Electronics", "Watches", "Accessories"];
