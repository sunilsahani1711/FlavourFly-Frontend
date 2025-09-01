import p1 from "./Images/p1.avif";
import p2 from "./Images/p2.jpg";
import p3 from "./Images/p3.jpg";
import p4 from "./Images/p4.jpeg";
import p5 from "./Images/p5.jpg";
import p6 from "./Images/p6.webp";
import p7 from "./Images/p7.jpg";
import p8 from "./Images/p8.jpeg";
import p9 from "./Images/p9.jpg";
import p10 from "./Images/p10.webp";
import p11 from "./Images/p11.jpg";
import p12 from "./Images/p12.jpg";
import p13 from "./Images/p13.jpg";
import p14 from "./Images/p14.jpg";
import p15 from "./Images/p15.jpg";
import p16 from "./Images/p16.jpg";


export const AllProductsData=[
  {
    "_id": "65f082acfea87c0a224ce7a1",
    "name": "Classic Chicken Cheese Burger",
    "desc": "A mouthwatering classic cheeseburger with a juicy chicken patty, melted cheese, fresh lettuce, tomatoes, onions, and our special sauce.",
    "img":p1,
    "price": {
      "org": 120,
      "mrp": 220,
      "off": 55,
      "_id": "65f082acfea87c0a224ce7a2"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place","Hauz Khas"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Burger",
      "Non Veg",
      "Chicken",
      "Patty"
    ],
    "ingredients": [
      "Chicken patty",
      "Cheese",
      "Lettuce",
      "Tomatoes",
      "Onions",
      "Special sauce",
      "Burger bun"
    ],
    "createdAt": "2024-03-12T16:28:28.849Z",
    "updatedAt": "2024-03-12T16:28:28.849Z",
    "__v": 0
  },
  {
    "_id": "65f084a442108ea0fac833b4",
    "name": "Veggie Delight Pizza",
    "desc": "A delightful vegetarian pizza loaded with fresh vegetables, cheese, and our signature tomato sauce.",
    "img": p2,
    "price": {
      "org": 150,
      "mrp": 250,
      "off": 40,
      "_id": "65f084a442108ea0fac833b5"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place","Karol Bagh","Hauz Khas"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Pizza",
      "Vegetarian",
      "Italian"
    ],
    "ingredients": [
      "Cheese",
      "Tomatoes",
      "Bell peppers",
      "Mushrooms",
      "Onions",
      "Olives",
      "Pizza dough",
      "Tomato sauce"
    ],
    "createdAt": "2024-03-12T16:36:52.367Z",
    "updatedAt": "2024-03-12T16:36:52.367Z",
    "__v": 0
  },
  {
    "_id": "65f084d546a1e53f9b30dff2",
    "name": "Grilled Salmon Steak",
    "desc": "A succulent grilled salmon steak seasoned to perfection, served with a side of roasted vegetables.",
    "img": p3,
    "price": {
      "org": 180,
      "mrp": 280,
      "off": 35,
      "_id": "65f084d546a1e53f9b30dff3"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place","Karol Bagh","Green Park"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Seafood",
      "Grilled",
      "Salmon"
    ],
    "ingredients": [
      "Salmon steak",
      "Lemon",
      "Olive oil",
      "Salt",
      "Black pepper",
      "Mixed vegetables"
    ],
    "createdAt": "2024-03-12T16:37:41.793Z",
    "updatedAt": "2024-03-12T16:37:41.793Z",
    "__v": 0
  },
  {
    "_id": "65f084d546a1e53f9b30dff6",
    "name": "Chocolate Brownie Sundae",
    "desc": "A decadent chocolate brownie topped with vanilla ice cream, chocolate sauce, and whipped cream.",
    "img": p4,
    "price": {
      "org": 80,
      "mrp": 120,
      "off": 33,
      "_id": "65f084d546a1e53f9b30dff7"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place","Karol Bagh","Green Park"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Dessert",
      "Chocolate",
      "Ice Cream"
    ],
    "ingredients": [
      "Chocolate brownie",
      "Vanilla ice cream",
      "Chocolate sauce",
      "Whipped cream",
      "Nuts"
    ],
    "createdAt": "2024-03-12T16:37:41.946Z",
    "updatedAt": "2024-03-12T16:37:41.946Z",
    "__v": 0
  },
  {
    "_id": "65f084d646a1e53f9b30dffa",
    "name": "Spicy Chicken Noodles",
    "desc": "Delicious and spicy chicken noodles with a mix of fresh vegetables and savory spices.",
    "img": p5,
    "price": {
      "org": 100,
      "mrp": 180,
      "off": 45,
      "_id": "65f084d646a1e53f9b30dffb"
    },
    "availability": [
      {
        city: "Delhi",
        outlets:["Saket", "Connaught Place","Karol Bagh","Green Park"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Noodles",
      "Spicy",
      "Chinese",
      "Chicken"
    ],
    "ingredients": [
      "Chicken",
      "Noodles",
      "Bell peppers",
      "Carrots",
      "Spring onions",
      "Soy sauce",
      "Chili sauce"
    ],
    "createdAt": "2024-03-12T16:37:42.103Z",
    "updatedAt": "2024-03-12T16:37:42.103Z",
    "__v": 0
  },
  {
    "_id": "65fa862a0eaeb76a41d7463b",
    "name": "Classic Beef Burger",
    "desc": "A classic beef burger with a juicy patty, melted cheese, fresh lettuce, tomatoes, onions, and our special sauce.",
    "img": p6,
    "price": {
      "org": 120,
      "mrp": 200,
      "off": 40,
      "_id": "65fa862a0eaeb76a41d7463c"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place","Karol Bagh","Green Park"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Burger",
      "Non Veg"
    ],
    "ingredients": [
      "Beef patty",
      "Cheese",
      "Lettuce",
      "Tomatoes",
      "Onions",
      "Special sauce",
      "Burger bun"
    ],
    "createdAt": "2024-03-20T06:46:02.760Z",
    "updatedAt": "2024-03-20T06:46:02.760Z",
    "__v": 0
  },
  {
    "_id": "65fa862a0eaeb76a41d7463f",
    "name": "Creamy Alfredo Pasta",
    "desc": "Delicious pasta cooked in creamy Alfredo sauce, garnished with Parmesan cheese and fresh parsley.",
    "img":p7,
    "price": {
      "org": 180,
      "mrp": 280,
      "off": 35,
      "_id": "65fa862a0eaeb76a41d74640"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place", "Karol Bagh","Hauz Khas"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Pasta",
      "Italian"
    ],
    "ingredients": [
      "Pasta",
      "Cream",
      "Butter",
      "Parmesan cheese",
      "Garlic",
      "Parsley"
    ],
    "createdAt": "2024-03-20T06:46:02.915Z",
    "updatedAt": "2024-03-20T06:46:02.915Z",
    "__v": 0
  },
  {
    "_id": "65fa862a0eaeb76a41d74643",
    "name": "Grilled Chicken Sandwich",
    "desc": "A delicious sandwich filled with grilled chicken, lettuce, tomatoes, and mayonnaise, served on toasted bread.",
    "img":p8,
    "price": {
      "org": 100,
      "mrp": 150,
      "off": 33,
      "_id": "65fa862a0eaeb76a41d74644"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place", "Karol Bagh","Hauz Khas"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Sandwich",
      "Non Veg"
    ],
    "ingredients": [
      "Grilled chicken",
      "Lettuce",
      "Tomatoes",
      "Mayonnaise",
      "Bread"
    ],
    "createdAt": "2024-03-20T06:46:02.997Z",
    "updatedAt": "2024-03-20T06:46:02.997Z",
    "__v": 0
  },
  {
    "_id": "65fa862b0eaeb76a41d74647",
    "name": "Greek Salad",
    "desc": "A refreshing salad with crisp lettuce, juicy tomatoes, cucumbers, olives, onions, and feta cheese, drizzled with olive oil and vinegar.",
    "img": p9,
    "price": {
      "org": 90,
      "mrp": 120,
      "off": 25,
      "_id": "65fa862b0eaeb76a41d74648"
    },
    "availability": [
      {
        city: "Delhi",
        outlets:["Saket", "Connaught Place", "Karol Bagh","Hauz Khas"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Salad",
      "Vegetarian"
    ],
    "ingredients": [
      "Lettuce",
      "Tomatoes",
      "Cucumbers",
      "Olives",
      "Onions",
      "Feta cheese",
      "Olive oil",
      "Vinegar"
    ],
    "createdAt": "2024-03-20T06:46:03.124Z",
    "updatedAt": "2024-03-20T06:46:03.124Z",
    "__v": 0
  },
  {
    "_id": "65fa862b0eaeb76a41d7464b",
    "name": "Beef Tacos",
    "desc": "Delicious tacos filled with seasoned ground beef, lettuce, tomatoes, cheese, and salsa, served in crispy taco shells.",
    "img": p10,
    "price": {
      "org": 150,
      "mrp": 220,
      "off": 32,
      "_id": "65fa862b0eaeb76a41d7464c"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Tacos",
      "Mexican"
    ],
    "ingredients": [
      "Beef",
      "Lettuce",
      "Tomatoes",
      "Cheese",
      "Salsa",
      "Taco shells"
    ],
    "createdAt": "2024-03-20T06:46:03.330Z",
    "updatedAt": "2024-03-20T06:46:03.330Z",
    "__v": 0
  },
  {
    "_id": "65fa862b0eaeb76a41d7464f",
    "name": "Margherita Pizza",
    "desc": "A classic Margherita pizza topped with fresh tomatoes, mozzarella cheese, basil leaves, and olive oil on a thin crust.",
    "img": p11,
    "price": {
      "org": 200,
      "mrp": 280,
      "off": 28,
      "_id": "65fa862b0eaeb76a41d74650"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Pizza",
      "Italian"
    ],
    "ingredients": [
      "Tomatoes",
      "Mozzarella cheese",
      "Basil leaves",
      "Olive oil",
      "Pizza dough",
      "Tomato sauce"
    ],
    "createdAt": "2024-03-20T06:46:03.575Z",
    "updatedAt": "2024-03-20T06:46:03.575Z",
    "__v": 0
  },
  {
    "_id": "65fa862b0eaeb76a41d74653",
    "name": "Vegetable Stir Fry",
    "desc": "A flavorful vegetable stir fry made with a variety of fresh vegetables, tofu, and stir fry sauce, served with steamed rice.",
    "img":p12,
    "price": {
      "org": 120,
      "mrp": 180,
      "off": 33,
      "_id": "65fa862b0eaeb76a41d74654"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Stir Fry",
      "Vegetarian"
    ],
    "ingredients": [
      "Mixed vegetables",
      "Tofu",
      "Stir fry sauce",
      "Rice"
    ],
    "createdAt": "2024-03-20T06:46:03.698Z",
    "updatedAt": "2024-03-20T06:46:03.698Z",
    "__v": 0
  },
  {
    "_id": "65fa862b0eaeb76a41d74657",
    "name": "Fruit Smoothie",
    "desc": "A refreshing fruit smoothie made with a blend of fresh fruits, yogurt, and honey, perfect for a healthy breakfast or snack.",
    "img": p13,
    "price": {
      "org": 80,
      "mrp": 100,
      "off": 20,
      "_id": "65fa862b0eaeb76a41d74658"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place","Green Park"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Smoothie",
      "Healthy"
    ],
    "ingredients": [
      "Mixed fruits",
      "Yogurt",
      "Honey"
    ],
    "createdAt": "2024-03-20T06:46:03.773Z",
    "updatedAt": "2024-03-20T06:46:03.773Z",
    "__v": 0
  },
  {
    "_id": "65fd98eb97c8bedc37fb0278",
    "name": "Chicken Curry",
    "desc": "A flavorful chicken curry made with tender chicken pieces, onions, tomatoes, and a blend of aromatic spices, served with rice or bread.",
    "img": p14,
    "price": {
      "org": 180,
      "mrp": 250,
      "off": 28,
      "_id": "65fd98eb97c8bedc37fb0279"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place","Green Park"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Curry",
      "Non Veg"
    ],
    "ingredients": [
      "Chicken",
      "Onions",
      "Tomatoes",
      "Spices",
      "Rice"
    ],
    "createdAt": "2024-03-22T14:42:51.342Z",
    "updatedAt": "2024-03-22T14:42:51.342Z",
    "__v": 0
  },
  {
    "_id": "65fd98fc9dd49ee37916899f",
    "name": "Chicken Curry",
    "desc": "A flavorful chicken curry made with tender chicken pieces, onions, tomatoes, and a blend of aromatic spices, served with rice or bread.",
    "img": p15,
    "price": {
      "org": 180,
      "mrp": 250,
      "off": 28,
      "_id": "65fd98fc9dd49ee3791689a0"
    },
    "availability": [
      {
        city: "Delhi",
        outlets: ["Saket", "Connaught Place", "Karol Bagh","Nehru Place"],
      },
      {
        city: "Noida",
        outlets: ["Sector 18", "Sector 62"],
      },
    ],
    "category": [
      "Curry",
      "Non Veg"
    ],
    "ingredients": [
      "Chicken",
      "Onions",
      "Tomatoes",
      "Spices",
      "Rice"
    ],
    "createdAt": "2024-03-22T14:43:08.211Z",
    "updatedAt": "2024-03-22T14:43:08.211Z",
    "__v": 0
  },
  // {
  //   "_id": "65fd9e7ad502506c8669948d",
  //   "name": "Chicken Curry",
  //   "desc": "A flavorful chicken curry made with tender chicken pieces, onions, tomatoes, and a blend of aromatic spices, served with rice or bread.",
  //   "img": p16,
  //   "price": {
  //     "org": 180,
  //     "mrp": 250,
  //     "off": 28,
  //     "_id": "65fd9e7ad502506c8669948e"
  //   },
  //   "category": [
  //     "Curry",
  //     "Non Veg"
  //   ],
  //   "ingredients": [
  //     "Chicken",
  //     "Onions",
  //     "Tomatoes",
  //     "Spices",
  //     "Rice"
  //   ],
  //   "createdAt": "2024-03-22T15:06:34.155Z",
  //   "updatedAt": "2024-03-22T15:06:34.155Z",
  //   "__v": 0
  // }
];
