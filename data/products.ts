import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "1",
    name: "Nike Air Max Shoes",
    slug: "nike-air-max-shoes",
    description: "Comfortable running shoes for everyday use",
    price: 120,
    image: "/products-img/a3.jpg",
    category: "Shoes",
    stock: 15,
  },
  {
    id: "2",
    name: "Classic Leather Backpack",
    slug: "classic-leather-backpack",
    description: "A stylish backpack suitable for work and travel",
    price: 85,
    image: "/products-img/a4.jpg",
    category: "Bags",
    stock: 8,
  },
  {
    id: "3",
    name: "Smart Watch Pro",
    slug: "smart-watch-pro",
    description: "Modern smartwatch with fitness tracking features",
    price: 199,
    image: "/products-img/a2.jpg",
    category: "Electronics",
    stock: 20,
  },
];