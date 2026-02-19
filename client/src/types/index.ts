export interface ColorVariant {
  color: string;
  image: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  colors: ColorVariant[];
}
