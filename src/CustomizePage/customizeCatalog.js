import mug from "../assets/Images/Customize/mug.png";
import frame from "../assets/Images/Customize/frame.png";
import lamp from "../assets/Images/Customize/lamp.png";

// Each option's `cost` is added to the base price only if the customer
// enables that option on the order page.
const customizeCatalog = [
  {
    slug: "personalized-mug",
    title: "Personalized Mug",
    subtitle:
      "Print your favorite memories on a premium ceramic mug and create a gift they'll cherish every day.",
    image: mug,
    basePrice: 349,
    options: [
      { key: "name", label: "Add a Name", cost: 99, type: "text", placeholder: "e.g. Priya" },
      { key: "initials", label: "Add Initials", cost: 49, type: "text", placeholder: "e.g. P.K", maxLength: 4 },
      { key: "photo", label: "Add a Photo", cost: 149, type: "file" },
    ],
  },
  {
    slug: "wooden-photo-frame",
    title: "Wooden Photo Frame",
    subtitle:
      "Transform your beautiful moments into elegant handcrafted wooden frames.",
    image: frame,
    basePrice: 599,
    reverse: true,
    options: [
      { key: "name", label: "Engrave a Name", cost: 129, type: "text", placeholder: "e.g. The Sharma Family" },
      { key: "initials", label: "Add Initials", cost: 59, type: "text", placeholder: "e.g. A & R", maxLength: 6 },
      { key: "photo", label: "Upload the Photo to Frame", cost: 0, type: "file", required: true },
    ],
  },
  {
    slug: "custom-night-lamp",
    title: "Custom Night Lamp",
    subtitle:
      "Design an engraved acrylic lamp with your own photo, name or message.",
    image: lamp,
    basePrice: 899,
    options: [
      { key: "name", label: "Engrave a Name / Message", cost: 149, type: "text", placeholder: "e.g. Happy Birthday Mom" },
      { key: "initials", label: "Add Initials", cost: 69, type: "text", placeholder: "e.g. M.S", maxLength: 5 },
      { key: "photo", label: "Add a Photo Engraving", cost: 199, type: "file" },
    ],
  },
];

export default customizeCatalog;
