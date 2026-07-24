import product1 from "../assets/Images/product1.png";
import product2 from "../assets/Images/product2.png";
import product3 from "../assets/Images/product3.png";
import product4 from "../assets/Images/product4.png";
import product5 from "../assets/Images/product5.png";
import product6 from "../assets/Images/product6.png";
import gbox from "../assets/Images/gbox.png";

// Category values must match the labels used in Sidebar.jsx exactly
// (minus the emoji), so filtering can compare them directly.
export const CATEGORIES = [
  "All Products",
  "Gifts",
  "Accessories",
  "Stationery",
  "Personalised",
  "Home Decors",
];

const products = [
  {
    id: 1,
    image: product1,
    category: "Gifts",
    name: "Luxury Gift Box",
    price: 1499,
    inStock: true,
  },
  {
    id: 2,
    image: product2,
    category: "Accessories",
    name: "Leather Wallet",
    price: 899,
    inStock: true,
  },
  {
    id: 3,
    image: product3,
    category: "Accessories",
    name: "Classic Watch",
    price: 2199,
    inStock: false,
  },
  {
    id: 4,
    image: product4,
    category: "Stationery",
    name: "Premium Journal",
    price: 499,
    inStock: true,
  },
  {
    id: 5,
    image: product5,
    category: "Personalised",
    name: "Photo Frame",
    price: 699,
    inStock: true,
  },
  {
    id: 6,
    image: product6,
    category: "Gifts",
    name: "Luxury Hamper",
    price: 2499,
    inStock: true,
  },
  {
    id: 7,
    image: gbox,
    category: "Home Decors",
    name: "Ceramic Vase Set",
    price: 1199,
    inStock: true,
  },
  {
    id: 8,
    image: product6,
    category: "Home Decors",
    name: "Wooden Wall Art",
    price: 1599,
    inStock: false,
  },
  {
    id: 9,
    image: product3,
    category: "Personalised",
    name: "Engraved Keychain",
    price: 349,
    inStock: true,
  },
];

export default products;
