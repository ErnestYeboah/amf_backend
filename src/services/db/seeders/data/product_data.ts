import type { Product, ProductImage } from "../../../../utils/types.js";
import { v4 as uuid } from "uuid";

const id_1 = uuid();
const id_2 = uuid();
const id_3 = uuid();
const id_4 = uuid();
const id_5 = uuid();

export const productData: Product[] = [
  {
    id: id_1,
    product_name: "Nike Air",
    description:
      "Experience the perfect blend of comfort and style with the Nike Air. Elevate your performance and make a statement with every step.",
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796747854/nike1.png",
    price: "25.00",
    stock: 2,
    category: "shoes",
  },
  {
    id: id_2,
    product_name: "Air Jordan 1 Low SE",
    description: `Inspired by the original that debuted in 1985, the Air Jordan 1 Low offers a clean, classic look that's familiar yet always fresh. With an iconic design that pairs perfectly with any 'fit, these kicks ensure you'll always be on point.`,
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796750174/nike_jordan.png",
    price: "250.00",
    stock: 2,
    category: "shoes",
  },
  {
    id: id_3,
    product_name: "Air Jordan 1 High",
    description: `Inspired by the original that debuted in 1985, the Air Jordan 1 Low offers a clean, classic look that's familiar yet always fresh. With an iconic design that pairs perfectly with any 'fit, these kicks ensure you'll always be on point.`,
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796749378/nike2.png",
    price: "100.00",
    stock: 4,
    category: "shoes",
  },
  {
    id: id_4,
    product_name: "Denver Nuggets Icon Edition Swingman Jersey",
    description:
      "Every team has its true colours, an unmistakable identity that sets it apart from the rest of the league. Honouring a rich hoops heritage, this Denver Nuggets jersey is inspired by what the pros wear on the hardwood, from squad details to lightweight, sweat-wicking mesh. It helps keep you dry and cool on or off the court while you rep your favourite player and the game you love.",
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796751125/clothing.png",
    price: "100.00",
    stock: 0,
    category: "clothing",
  },
  {
    id: id_5,
    product_name: "Nike Stride",
    description:
      "Using insights from runners like you, we prioritised functionality to refresh our Stride essentials. This lightweight tank top's sweat-wicking knit is built with extra breathability, so you can stay focused on your pace.",
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796751716/clothing2.png",
    price: "100.00",
    stock: 3,
    category: "clothing",
  },
];

export const productImages: ProductImage[] = [
  {
    id: uuid(),
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796747854/nike1.png",
    alt: "Nike Air First Image",
    product_id: id_1,
  },
  {
    id: uuid(),
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796751540/clothin1.png",
    alt: "Denver Nuggets Icon Edition Swingman Jersey First Image",
    product_id: id_4,
  },
  {
    id: uuid(),
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796750598/nike_jordan1.png",
    alt: "Air Jordan 1 Low SE First Image",
    product_id: id_2,
  },
  {
    id: uuid(),
    image_url:
      "https://res.cloudinary.com/sm3chxfp/image/upload/v1796749378/nike2.png",

    alt: "Air Jordan 1 High First Image",
    product_id: id_3,
  },
];
