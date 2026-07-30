export interface ProductSpecification {
  // Specifications can be strings, numbers, booleans, or optionally undefined
  [key: string]: string | number | boolean | undefined;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  discountPrice: number;
  rating: number;
  reviews: number;
  stock: number;
  description: string;
  features: string[];
  specifications: ProductSpecification;
  image: string;
  gallery: string[];
  featured: boolean;
  newArrival: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "guest" | "member";
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface ThemeMode {
  mode: "light" | "dark";
}
