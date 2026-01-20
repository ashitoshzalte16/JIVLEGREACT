import ProductDeteils from "./pages/ProductDeteils";
const products = [
  {
    id: 1,
    title: "Asus ProArt GeForce RTX 4070",
    price: 999.99,
    category: "Graphic Cards",
    description: "Creator-focused GPU with minimalist design and RTX 40 series power.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "MSI GeForce RTX 4060 Gaming X",
    price: 749.99,
    category: "Graphic Cards",
    description: "High-performance gaming GPU with advanced cooling.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Gigabyte RTX 4090 AORUS Master",
    price: 1999.99,
    category: "Graphic Cards",
    description: "Extreme performance GPU for 4K gaming and AI workloads.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "ZOTAC RTX 4080 Trinity",
    price: 1599.99,
    category: "Graphic Cards",
    description: "Powerful RTX 4080 with compact and efficient design.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "ASRock Radeon RX 7900 XTX",
    price: 1399.99,
    category: "Graphic Cards",
    description: "AMD flagship GPU for ultra-high refresh rate gaming.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Sapphire Nitro+ RX 7800 XT",
    price: 899.99,
    category: "Graphic Cards",
    description: "Premium AMD GPU with excellent thermal performance.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    title: "PowerColor Red Devil RX 7700 XT",
    price: 799.99,
    category: "Graphic Cards",
    description: "Overclocked GPU designed for hardcore gamers.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    title: "NVIDIA GeForce RTX 3090 Founders Edition",
    price: 1299.99,
    category: "Graphic Cards",
    description: "High-end GPU for creators and professionals.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    title: "EVGA RTX 3080 FTW3 Ultra",
    price: 1199.99,
    category: "Graphic Cards",
    description: "High-performance GPU with triple-fan cooling.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    title: "PNY RTX 4070 Ti XLR8",
    price: 1099.99,
    category: "Graphic Cards",
    description: "Optimized GPU for gaming and content creation.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    title: "Asus TUF RTX 3060",
    price: 499.99,
    category: "Graphic Cards",
    description: "Durable GPU for reliable gaming performance.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    title: "MSI RTX 3050 Ventus",
    price: 399.99,
    category: "Graphic Cards",
    description: "Entry-level RTX GPU with DLSS support.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 13,
    title: "Gigabyte GTX 1660 Super",
    price: 299.99,
    category: "Graphic Cards",
    description: "Budget-friendly GPU for 1080p gaming.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 14,
    title: "ZOTAC RTX 2060",
    price: 349.99,
    category: "Graphic Cards",
    description: "Reliable RTX card for casual gaming.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 15,
    title: "AMD Radeon RX 6600",
    price: 329.99,
    category: "Graphic Cards",
    description: "Efficient GPU for smooth 1080p performance.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
  ,
  {
    id: 16,
    title: "AMD Radeon RX 6600",
    price: 329.99,
    category: "Graphic Cards",
    description: "Efficient GPU for smooth 1080p performance.",
    image: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
  
];


export default products