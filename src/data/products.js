
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    brand: "SoundPro",
    category: "Electronics",
    price: 1499,
    discount: 10,
    stock: 10,
    rating: 4.5,
    reviews: 120,
    featured: true,

    description:
      "Enjoy high-quality sound with comfortable wireless headphones. Perfect for listening to music, gaming, watching movies and attending online meetings.",

    specifications: {
      Brand: "SoundPro",
      Connectivity: "Bluetooth 5.0",
      Battery: "Up to 20 Hours",
      Color: "Black",
      Microphone: "Built-in",
      Warranty: "1 Year"
    },

    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },

  {
    id: 2,
    name: "Smart Watch",
    brand: "TechFit",
    category: "Accessories",
    price: 2499,
    discount: 15,
    stock: 8,
    rating: 4.2,
    reviews: 95,
    featured: true,

    description:
      "Track your daily activity, monitor your fitness and stay connected with this stylish smartwatch. A great companion for everyday use and workouts.",

    specifications: {
      Brand: "TechFit",
      Display: "AMOLED",
      Battery: "Up to 7 Days",
      Connectivity: "Bluetooth",
      Features: "Fitness Tracking",
      Warranty: "1 Year"
    },

    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },

  {
    id: 3,
    name: "Bluetooth Speaker",
    brand: "AudioMax",
    category: "Electronics",
    price: 999,
    discount: 5,
    stock: 15,
    rating: 4.0,
    reviews: 80,
    featured: true,

    description:
      "Enjoy powerful sound in a compact portable speaker. Ideal for indoor and outdoor entertainment, parties and everyday music listening.",

    specifications: {
      Brand: "AudioMax",
      Connectivity: "Bluetooth",
      Battery: "Up to 10 Hours",
      Color: "Black",
      Type: "Portable Speaker",
      Warranty: "1 Year"
    },

    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  },

  {
    id: 4,
    name: "Mechanical Keyboard",
    brand: "KeyMaster",
    category: "Gaming",
    price: 799,
    discount: 0,
    stock: 0,
    rating: 4.3,
    reviews: 65,
    featured: false,

    description:
      "A comfortable mechanical keyboard designed for everyday typing, productivity and gaming. Enjoy a responsive typing experience.",

    specifications: {
      Brand: "KeyMaster",
      Type: "Mechanical",
      Connectivity: "Wired USB",
      Color: "Black",
      Compatibility: "Windows and Mac",
      Warranty: "1 Year"
    },

    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  },

  {
    id: 5,
    name: "Gaming Mouse",
    brand: "GamePro",
    category: "Gaming",
    price: 599,
    discount: 10,
    stock: 12,
    rating: 4.1,
    reviews: 70,
    featured: false,

    description:
      "Improve your gaming experience with a comfortable mouse designed for precision, speed and control. Suitable for everyday computing and gaming.",

    specifications: {
      Brand: "GamePro",
      DPI: "6400",
      Connectivity: "Wired USB",
      Color: "Black",
      Buttons: "6",
      Warranty: "1 Year"
    },

    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
  }
];

export default products;
