import Burger from "../utils/Images/CategoriesImages/Burger.jpg";
import Pizza from "../utils/Images/CategoriesImages/Pizza.avif";
import Biryani from "../utils/Images/CategoriesImages/Biryani.jpeg";
import Desserts from "../utils/Images/CategoriesImages/Dessert.jpg";
import Beverages from "../utils/Images/CategoriesImages/Beverages.jpg";
import Rolls from "../utils/Images/CategoriesImages/Rolls.jpg";
import Chicken from "../utils/Images/CategoriesImages/Chicken.jpg";
import Momos from "../utils/Images/CategoriesImages/Momos.jpg";
import Dosa from "../utils/Images/CategoriesImages/Dosa.jpg";

export const category = [
  {
    img: Burger,
    name: "Burger",
    off: "20-40% OFF",
  },
  {
    img: Pizza,
    name: "Pizza",
    off: "10-20% OFF",
  },
  {
    img: Biryani,
    name: "Biryani",
    off: "20-40% OFF",
  },
  {
    img: Rolls,
    name: "Rolls",
    off: "10-20% OFF",
  },
  {
    img: Dosa,
    name: "Dosa",
    off: "10-40% OFF",
  },
  {
    img: Chicken,
    name: "Chicken",
    off: "20-40% OFF",
  },
  {
    img: Desserts,
    name: "Desserts",
    off: "30-40% OFF",
  },
  {
    img: Momos,
    name: "Momos",
    off: "30-40% OFF",
  },
  {
    img: Beverages,
    name: "Beverages",
    off: "10-40% OFF",
  }, 
];

export const filter = [
  {
    name: "Food Categories",
    value: "category",
    items: [
      "Noodles",
      "Burger",
      "Pizza",
      "Pasta",
      "Sushi",
      "Tacos",
      "Salads",
      "Sandwiches",
      "Dessert",
      "Beverages",
      
    ],
  },
  {
    name: "Filter by Price",
    value: "price",
    items: [],
  },
];


