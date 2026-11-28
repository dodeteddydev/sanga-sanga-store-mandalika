import type { ImageMetadata } from "astro";
import oil from "../assets/images/products/sanga-sanga-oil.png";
import tanamilah from "../assets/images/products/tanamilah-tanahmu-soap.png";
import kaliku from "../assets/images/products/kaliku-kaliku-soap.png";

export interface Product {
  name: string;
  image: ImageMetadata;
}

export const products: Product[] = [
  { name: "Minyak Sanga Sanga", image: oil },
  { name: "Sabun Tanamilah Tanahmu", image: tanamilah },
  { name: "Sabun Kaliku Kaliku", image: kaliku },
];
