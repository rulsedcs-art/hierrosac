
export interface Product {
  id: string;
  name: string;
  category: 'Trailers' | 'Rejas' | 'Asadores' | 'Muebles';
  price: number;
  description: string;
  imageUrls: string[]; // Arreglo para soportar de 3 a 5 fotos
}

export interface User {
  username: string;
  isAdmin: boolean;
}

export enum AppSection {
  Home = 'home',
  Products = 'products',
  Admin = 'admin',
  Contact = 'contact'
}
