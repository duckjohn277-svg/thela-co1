import heroImg from "@/assets/hero.jpg";
import dishPav from "@/assets/dish-pav.jpg";
import dishBiryani from "@/assets/dish-biryani.jpg";
import dishTadka from "@/assets/dish-tadka.jpg";
import dishChai from "@/assets/dish-chai.jpg";

export type Dish = {
  name: string;
  desc: string;
  price: string;
  image: string;
  category: string;
  tag?: string;
};

export const signatures: Dish[] = [
  {
    name: "Thela Butter Pav",
    desc: "Crispy pav, spiced butter, thela masala",
    price: "₹149",
    image: dishPav,
    category: "Street Classics",
    tag: "Popular",
  },
  {
    name: "Matka Biryani",
    desc: "Slow cooked with love in an earthen pot",
    price: "₹299",
    image: dishBiryani,
    category: "From the Clay Oven",
  },
  {
    name: "Kolhapuri Tadka",
    desc: "Fiery, rustic and full of flavour",
    price: "₹199",
    image: dishTadka,
    category: "Village Kitchen",
  },
  {
    name: "Gud Waali Chai",
    desc: "Our elaichi chai sweetened with jaggery",
    price: "₹69",
    image: dishChai,
    category: "Chai & Sweets",
  },
];

export const menu: Dish[] = [
  ...signatures,
  {
    name: "Bhajji Platter",
    desc: "Kanda, batata and mirchi bhajji with chutneys",
    price: "₹179",
    image: dishPav,
    category: "Street Classics",
  },
  {
    name: "Misal Pav",
    desc: "Sprouted usal, tarri, farsan and warm pav",
    price: "₹189",
    image: dishTadka,
    category: "Street Classics",
    tag: "Chef's Pick",
  },
  {
    name: "Handi Mutton Rassa",
    desc: "Slow simmered mutton in Malvani spices",
    price: "₹449",
    image: dishTadka,
    category: "Village Kitchen",
  },
  {
    name: "Matka Paneer Tikka",
    desc: "Charred paneer, smoked coal, mint chutney",
    price: "₹329",
    image: dishBiryani,
    category: "From the Clay Oven",
  },
  {
    name: "Bhakri Thali",
    desc: "Jowar bhakri, thecha, pithla and seasonal bhaji",
    price: "₹359",
    image: dishPav,
    category: "Village Kitchen",
  },
  {
    name: "Ukadiche Modak",
    desc: "Steamed rice modak with jaggery and coconut",
    price: "₹149",
    image: dishChai,
    category: "Chai & Sweets",
  },
  {
    name: "Copper Pot Jalebi",
    desc: "Hot jalebi with saffron rabdi",
    price: "₹169",
    image: dishChai,
    category: "Chai & Sweets",
  },
  {
    name: "Dahi Puri Chaat",
    desc: "Crisp puris, chilled dahi, tamarind, sev",
    price: "₹159",
    image: dishPav,
    category: "Street Classics",
  },
];

export const categories = [
  "All",
  "Street Classics",
  "From the Clay Oven",
  "Village Kitchen",
  "Chai & Sweets",
] as const;

export { heroImg };
