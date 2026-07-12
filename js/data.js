// Simple Food Delivery - Restaurants & Menu Database (Bangalore Location)

// Dynamic Food SVG generator (100% offline-friendly backup fallback)
export function generateFoodSvg(name, category, type) {
  let iconMarkup = '';

  if (type === 'facade') {
    iconMarkup = `
      <rect x="80" y="140" width="240" height="150" rx="12" fill="none" stroke="#121212" stroke-width="3"/>
      <rect x="120" y="190" width="60" height="100" rx="4" fill="none" stroke="#121212" stroke-width="2.5"/>
      <circle cx="165" cy="240" r="4" fill="#121212"/>
      <rect x="210" y="190" width="70" height="60" rx="6" fill="none" stroke="#c5a880" stroke-width="2.5"/>
      <line x1="210" y1="220" x2="280" y2="220" stroke="#c5a880" stroke-width="1.5"/>
      <polygon points="60,140 340,140 320,165 80,165" fill="#FF5A36" stroke="#121212" stroke-width="2.5" stroke-linejoin="round"/>
    `;
  } else if (type === 'burger') {
    iconMarkup = `
      <path d="M120 180 C 120 120, 280 120, 280 180 Z" fill="#F5A623" stroke="#121212" stroke-width="3"/>
      <circle cx="170" cy="150" r="2" fill="#FFFFFF"/>
      <circle cx="200" cy="140" r="2" fill="#FFFFFF"/>
      <circle cx="230" cy="155" r="2" fill="#FFFFFF"/>
      <path d="M110 190 C 120 180, 140 200, 160 190 C 180 200, 200 180, 220 190 C 240 200, 260 180, 280 190 C 290 180, 295 195, 290 190" fill="none" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/>
      <line x1="120" y1="205" x2="280" y2="205" stroke="#C62828" stroke-width="6" stroke-linecap="round"/>
      <polygon points="120,210 280,210 260,225 140,225" fill="#F5A623" opacity="0.8"/>
      <rect x="115" y="222" width="170" height="20" rx="10" fill="#6D4C41" stroke="#121212" stroke-width="3"/>
      <rect x="120" y="245" width="160" height="25" rx="8" fill="#F5A623" stroke="#121212" stroke-width="3"/>
    `;
  } else if (type === 'pizza') {
    iconMarkup = `
      <circle cx="200" cy="200" r="110" fill="none" stroke="#121212" stroke-width="3"/>
      <circle cx="200" cy="200" r="95" fill="none" stroke="#F5A623" stroke-width="12" opacity="0.9"/>
      <circle cx="200" cy="200" r="85" fill="none" stroke="#FFD54F" stroke-width="8"/>
      <circle cx="160" cy="170" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="240" cy="170" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="165" cy="230" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="235" cy="230" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="200" cy="200" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
    `;
  } else {
    iconMarkup = `
      <rect x="110" y="110" width="180" height="180" rx="20" fill="none" stroke="#121212" stroke-width="3"/>
      <circle cx="200" cy="200" r="40" fill="none" stroke="#FF5A36" stroke-width="4"/>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
      <rect width="400" height="400" fill="#FDFBF9"/>
      <g stroke-linecap="round" stroke-linejoin="round">
        ${iconMarkup}
      </g>
      <text x="30" y="360" font-family="'Outfit', sans-serif" font-size="11" font-weight="700" fill="#121212" letter-spacing="2">SIMPLE.</text>
    </svg>
  `;

  const cleanedSvg = svg.replace(/\s+/g, ' ').replace(/%23/g, '#').trim();
  return "data:image/svg+xml," + encodeURIComponent(cleanedSvg);
}

export const restaurants = [
  {
    id: "vidyarthi-bhavan",
    name: "Vidyarthi Bhavan",
    cuisines: ["Indian", "Breakfast", "Veg"],
    rating: 4.8,
    ratingCount: 520,
    deliveryTime: "15-20 min",
    deliveryFee: 50,
    averagePrice: 150,
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ec/VidyarthiBhavanEntrance.jpg",
    menu: [
      {
        id: "masala-dosa",
        name: "Special Masala Dosa",
        price: 90,
        description: "Bangalore's legendary thick, crispy, golden dosa served with rich ghee, potato sagu, and fresh coconut chutney.",
        isVeg: true,
        rating: 4.9,
        image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Vidyarthi_Bhavan_Masala_Dosa.jpg",
        category: "Mains"
      },
      {
        id: "rava-idli",
        name: "Classic Rava Idli",
        price: 75,
        description: "Steamed semolina cake loaded with cashews, carrots, and coriander, served with pure ghee and sagu.",
        isVeg: true,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80",
        category: "Starters"
      },
      {
        id: "filter-coffee",
        name: "Bangalore Filter Coffee",
        price: 45,
        description: "Traditional chicory coffee brewed with hot frothy milk and served in a brass tumbler and dabarah.",
        isVeg: true,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80",
        category: "Beverages"
      }
    ]
  },
  {
    id: "truffles",
    name: "Truffles",
    cuisines: ["Burgers", "American", "Fast Food"],
    rating: 4.7,
    ratingCount: 480,
    deliveryTime: "20-30 min",
    deliveryFee: 50,
    averagePrice: 400,
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
    menu: [
      {
        id: "cheese-burst-burger",
        name: "All-American Cheese Burger",
        price: 269,
        description: "Flame-grilled chicken/beef patty topped with double molten cheddar cheese slice, fresh pickles, and Truffles' secret burger sauce.",
        isVeg: false,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        category: "Mains"
      },
      {
        id: "truffles-veg-burger",
        name: "Truffles Veg Special Burger",
        price: 199,
        description: "Crispy fried patty made of potato, peas, and green vegetables, topped with onions, tomatoes, and garlic mayonnaise.",
        isVeg: true,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=600&q=80",
        category: "Mains"
      },
      {
        id: "fudge-shake",
        name: "Gooey Chocolate Fudge Shake",
        price: 169,
        description: "Premium cocoa fudge blended with whole milk, vanilla bean ice cream, and topped with hot chocolate swirls.",
        isVeg: true,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
        category: "Beverages"
      }
    ]
  },
  {
    id: "toit",
    name: "Toit Indiranagar",
    cuisines: ["Italian", "Pizza", "Pasta"],
    rating: 4.8,
    ratingCount: 390,
    deliveryTime: "25-35 min",
    deliveryFee: 50,
    averagePrice: 700,
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80",
    menu: [
      {
        id: "toit-margherita",
        name: "Toit Margherita Sourdough",
        price: 449,
        description: "Wood-fired sourdough crust topped with premium San Marzano tomato sauce, fresh buffalo mozzarella, and organic basil leaves.",
        isVeg: true,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80",
        category: "Mains"
      },
      {
        id: "toit-pepperoni",
        name: "Toit Pepperoni Special Pizza",
        price: 549,
        description: "Spiced Italian pork pepperoni rounds, low-moisture mozzarella, and crushed red chillies on custom wood-fired sourdough crust.",
        isVeg: false,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=600&q=80",
        category: "Mains"
      },
      {
        id: "toit-tiramisu",
        name: "Toit Signature Tiramisu",
        price: 279,
        description: "Layers of coffee-dipped ladyfinger biscuits, mascarpone cream cheese whipped with dark cocoa dust and single-origin espresso.",
        isVeg: true,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
        category: "Desserts"
      }
    ]
  },
  {
    id: "empire-restaurant",
    name: "Empire Restaurant",
    cuisines: ["Biryani", "North Indian", "Kebabs"],
    rating: 4.5,
    ratingCount: 650,
    deliveryTime: "25-35 min",
    deliveryFee: 50,
    averagePrice: 350,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
    menu: [
      {
        id: "empire-chicken-biryani",
        name: "Empire Special Chicken Biryani",
        price: 329,
        description: "Aromatic, long-grain basmati rice cooked on slow dum steam with tender marinated chicken pieces and classic Malabar spices.",
        isVeg: false,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
        category: "Mains"
      },
      {
        id: "empire-paneer-tikka",
        name: "Empire Tandoori Paneer Tikka",
        price: 279,
        description: "Cubes of soft paneer marinated in Kashmiri chili yogurt and tandoor-grilled to char-coal perfection.",
        isVeg: true,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
        category: "Starters"
      },
      {
        id: "empire-lime-juice",
        name: "Empire Fresh Mint Lime Juice",
        price: 79,
        description: "Fresh lime squeezed over iced water with fresh garden mint leaves and sugar syrup.",
        isVeg: true,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        category: "Beverages"
      }
    ]
  },
  {
    id: "burma-burma",
    name: "Burma Burma",
    cuisines: ["Asian", "Noodles", "Salads"],
    rating: 4.7,
    ratingCount: 230,
    deliveryTime: "30-40 min",
    deliveryFee: 50,
    averagePrice: 500,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
    menu: [
      {
        id: "burmese-khow-suey",
        name: "Burmese Oh No Khow Suey",
        price: 429,
        description: "Our signature dish. Noodles in a fragrant, spiced coconut milk broth, served with an assortment of crispy toppings and lemon.",
        isVeg: true,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
        category: "Mains"
      },
      {
        id: "avocado-sushi",
        name: "Avocado Cream Sushi Roll",
        price: 449,
        description: "Six pieces of seasoned sushi rice filled with fresh avocado, cucumber, and vegan cream cheese, served with pickled ginger.",
        isVeg: true,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80",
        category: "Starters"
      },
      {
        id: "green-tea-cooler",
        name: "Burmese Green Tea Cooler",
        price: 189,
        description: "Organic iced green tea flavored with lime, lemongrass, and a touch of wild honey.",
        isVeg: true,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80",
        category: "Beverages"
      }
    ]
  },
  {
    id: "corner-house",
    name: "Corner House Ice Cream",
    cuisines: ["Desserts", "Ice Cream", "Bakery"],
    rating: 4.9,
    ratingCount: 580,
    deliveryTime: "10-15 min",
    deliveryFee: 50,
    averagePrice: 200,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
    menu: [
      {
        id: "death-by-chocolate",
        name: "Death by Chocolate Cupcake",
        price: 129,
        description: "Rich chocolate cupcake with a warm hot-fudge chocolate sauce core, topped with whipped dark chocolate icing.",
        isVeg: true,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        category: "Desserts"
      },
      {
        id: "mocha-fudge-brew",
        name: "Iced Mocha Fudge Brew",
        price: 159,
        description: "Cold-steeped coffee blend layered with Corner House signature hot fudge sauce and whole milk cream.",
        isVeg: true,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80",
        category: "Beverages"
      }
    ]
  }
];
