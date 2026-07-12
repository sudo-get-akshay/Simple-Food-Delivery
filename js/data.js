// Simple Food Delivery - Restaurants & Menu Database (Bangalore Location)

// Dynamic Food SVG generator (100% offline-friendly, zero network dependencies)
export function generateFoodSvg(name, category, type) {
  let iconMarkup = '';

  if (type === 'facade') {
    // Restaurant facade illustration
    iconMarkup = `
      <rect x="80" y="140" width="240" height="150" rx="12" fill="none" stroke="#121212" stroke-width="3"/>
      <rect x="120" y="190" width="60" height="100" rx="4" fill="none" stroke="#121212" stroke-width="2.5"/>
      <circle cx="165" cy="240" r="4" fill="#121212"/>
      <rect x="210" y="190" width="70" height="60" rx="6" fill="none" stroke="#c5a880" stroke-width="2.5"/>
      <line x1="210" y1="220" x2="280" y2="220" stroke="#c5a880" stroke-width="1.5"/>
      <!-- Awning -->
      <polygon points="60,140 340,140 320,165 80,165" fill="#FF5A36" stroke="#121212" stroke-width="2.5" stroke-linejoin="round"/>
    `;
  } else if (type === 'burger') {
    iconMarkup = `
      <!-- Burger bun top -->
      <path d="M120 180 C 120 120, 280 120, 280 180 Z" fill="#F5A623" stroke="#121212" stroke-width="3"/>
      <!-- Seeds on bun -->
      <circle cx="170" cy="150" r="2" fill="#FFFFFF"/>
      <circle cx="200" cy="140" r="2" fill="#FFFFFF"/>
      <circle cx="230" cy="155" r="2" fill="#FFFFFF"/>
      <!-- Lettuce -->
      <path d="M110 190 C 120 180, 140 200, 160 190 C 180 200, 200 180, 220 190 C 240 200, 260 180, 280 190 C 290 180, 295 195, 290 190" fill="none" stroke="#2E7D32" stroke-width="4" stroke-linecap="round"/>
      <!-- Tomato & Cheese -->
      <line x1="120" y1="205" x2="280" y2="205" stroke="#C62828" stroke-width="6" stroke-linecap="round"/>
      <polygon points="120,210 280,210 260,225 140,225" fill="#F5A623" opacity="0.8"/>
      <!-- Patty -->
      <rect x="115" y="222" width="170" height="20" rx="10" fill="#6D4C41" stroke="#121212" stroke-width="3"/>
      <!-- Bun bottom -->
      <rect x="120" y="245" width="160" height="25" rx="8" fill="#F5A623" stroke="#121212" stroke-width="3"/>
    `;
  } else if (type === 'pizza') {
    iconMarkup = `
      <!-- Pizza plate -->
      <circle cx="200" cy="200" r="110" fill="none" stroke="#121212" stroke-width="3"/>
      <!-- Crust -->
      <circle cx="200" cy="200" r="95" fill="none" stroke="#F5A623" stroke-width="12" opacity="0.9"/>
      <!-- Cheese base -->
      <circle cx="200" cy="200" r="85" fill="none" stroke="#FFD54F" stroke-width="8"/>
      <!-- Pepperoni slices -->
      <circle cx="160" cy="170" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="240" cy="170" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="165" cy="230" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="235" cy="230" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <circle cx="200" cy="200" r="12" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <!-- Herbs sprinkled -->
      <path d="M180 150 L185 155" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
      <path d="M210 240 L215 245" stroke="#2E7D32" stroke-width="3" stroke-linecap="round"/>
    `;
  } else if (type === 'salad') {
    iconMarkup = `
      <!-- Salad bowl -->
      <path d="M90 190 C 90 270, 310 270, 310 190 Z" fill="none" stroke="#121212" stroke-width="3"/>
      <rect x="80" y="180" width="240" height="12" rx="6" fill="#c5a880"/>
      <!-- Greens leaves -->
      <path d="M110 170 C 130 150, 150 180, 170 160 C 190 180, 210 150, 230 175 C 250 160, 270 180, 290 170" fill="none" stroke="#2E7D32" stroke-width="12" stroke-linecap="round"/>
      <!-- Tomato chunks -->
      <circle cx="150" cy="170" r="10" fill="#C62828"/>
      <circle cx="250" cy="175" r="10" fill="#C62828"/>
      <!-- Cucumber slices -->
      <circle cx="200" cy="165" r="8" fill="#81C784" stroke="#2E7D32" stroke-width="2"/>
    `;
  } else if (type === 'sushi') {
    iconMarkup = `
      <!-- Platter board -->
      <rect x="80" y="220" width="240" height="20" rx="4" fill="#c5a880" stroke="#121212" stroke-width="2.5"/>
      <line x1="100" y1="240" x2="100" y2="260" stroke="#121212" stroke-width="3"/>
      <line x1="300" y1="240" x2="300" y2="260" stroke="#121212" stroke-width="3"/>
      <!-- Left roll -->
      <rect x="110" y="160" width="50" height="50" rx="10" fill="none" stroke="#121212" stroke-width="3"/>
      <circle cx="135" cy="185" r="12" fill="#E05A47"/>
      <!-- Right roll -->
      <rect x="180" y="160" width="50" height="50" rx="10" fill="none" stroke="#121212" stroke-width="3"/>
      <circle cx="205" cy="185" r="12" fill="#E05A47"/>
      <!-- Ginger & Wasabi blobs -->
      <circle cx="260" cy="205" r="10" fill="#E8F5E9" stroke="#81C784" stroke-width="1.5"/>
      <circle cx="280" cy="208" r="8" fill="#FFEBEE" stroke="#FFCDD2" stroke-width="1.5"/>
    `;
  } else if (type === 'curry') {
    iconMarkup = `
      <!-- Rice mound or Dosa fold -->
      <path d="M100 220 C 100 160, 200 160, 200 220 Z" fill="none" stroke="#121212" stroke-width="2.5"/>
      <path d="M80 230 L220 200" stroke="#F5A623" stroke-width="6" stroke-linecap="round"/>
      <!-- Curry bowl -->
      <path d="M200 220 C 200 270, 300 270, 300 220 Z" fill="none" stroke="#121212" stroke-width="2.5"/>
      <circle cx="250" cy="235" r="15" fill="#FF5A36" opacity="0.2"/>
      <circle cx="250" cy="235" r="5" fill="#FF5A36"/>
      <!-- Flat plate -->
      <rect x="70" y="248" width="260" height="12" rx="6" fill="none" stroke="#121212" stroke-width="3"/>
    `;
  } else if (type === 'noodles') {
    iconMarkup = `
      <!-- Ramen Bowl -->
      <path d="M100 180 C 100 260, 300 260, 300 180 Z" fill="none" stroke="#121212" stroke-width="3"/>
      <!-- Noodle strands looping -->
      <path d="M110 180 Q 150 160 200 180 Q 250 160 290 180" fill="none" stroke="#FFD54F" stroke-width="3"/>
      <path d="M120 180 Q 170 150 200 180 Q 230 150 280 180" fill="none" stroke="#FFD54F" stroke-width="3"/>
      <!-- Boiled egg slice -->
      <ellipse cx="200" cy="180" rx="14" ry="20" fill="#FFFFFF" stroke="#121212" stroke-width="1.5"/>
      <ellipse cx="200" cy="180" rx="7" ry="10" fill="#FFC107"/>
      <!-- Chopsticks -->
      <line x1="80" y1="120" x2="260" y2="170" stroke="#121212" stroke-width="4" stroke-linecap="round"/>
      <line x1="75" y1="130" x2="255" y2="180" stroke="#121212" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (type === 'dessert') {
    iconMarkup = `
      <!-- Cupcake liner base -->
      <polygon points="140,260 260,260 280,200 120,200" fill="none" stroke="#121212" stroke-width="3" stroke-linejoin="round"/>
      <line x1="160" y1="260" x2="155" y2="200" stroke="#121212" stroke-width="1.5"/>
      <line x1="200" y1="260" x2="200" y2="200" stroke="#121212" stroke-width="1.5"/>
      <line x1="240" y1="260" x2="245" y2="200" stroke="#121212" stroke-width="1.5"/>
      <!-- Cream swirl -->
      <path d="M110 200 C 110 160, 160 170, 180 150 C 200 170, 290 160, 290 200 Z" fill="none" stroke="#FF5A36" stroke-width="3" opacity="0.15"/>
      <path d="M125 190 C 125 155, 175 160, 200 140 C 225 160, 275 155, 275 190" fill="none" stroke="#121212" stroke-width="2.5"/>
      <!-- Cherry on top -->
      <circle cx="200" cy="125" r="10" fill="#C62828" stroke="#121212" stroke-width="1.5"/>
      <path d="M200 115 Q 210 90 230 95" fill="none" stroke="#121212" stroke-width="1.5" stroke-linecap="round"/>
    `;
  } else if (type === 'drink') {
    iconMarkup = `
      <!-- Drink tumbler glass -->
      <polygon points="140,280 260,280 280,130 120,130" fill="none" stroke="#121212" stroke-width="3" stroke-linejoin="round"/>
      <!-- Liquid fill -->
      <polygon points="145,270 255,270 270,160 130,160" fill="#FF5A36" opacity="0.3"/>
      <!-- Ice cubes -->
      <rect x="160" y="180" width="30" height="30" rx="4" transform="rotate(15 175 195)" fill="none" stroke="#121212" stroke-width="1.5"/>
      <!-- Straw -->
      <line x1="220" y1="240" x2="270" y2="80" stroke="#121212" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Lime wheel on rim -->
      <circle cx="120" cy="130" r="16" fill="none" stroke="#121212" stroke-width="2"/>
      <line x1="120" y1="114" x2="120" y2="146" stroke="#121212" stroke-width="1"/>
    `;
  } else {
    // Default fallback icon
    iconMarkup = `
      <rect x="110" y="110" width="180" height="180" rx="20" fill="none" stroke="#121212" stroke-width="3"/>
      <circle cx="200" cy="200" r="40" fill="none" stroke="#FF5A36" stroke-width="4"/>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
      <defs>
        <radialGradient id="grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#FDFBF9"/>
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#grad)"/>
      <g stroke-linecap="round" stroke-linejoin="round">
        ${iconMarkup}
      </g>
      <text x="30" y="360" font-family="'Outfit', sans-serif" font-size="11" font-weight="700" fill="#121212" letter-spacing="2">SIMPLE.</text>
      <text x="370" y="360" font-family="'Inter', sans-serif" font-size="8.5" fill="#FF5A36" font-weight="600" text-anchor="end" letter-spacing="0.5">${category.toUpperCase()}</text>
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
    image: generateFoodSvg("Vidyarthi Bhavan", "Indian", "facade"),
    menu: [
      {
        id: "masala-dosa",
        name: "Special Masala Dosa",
        price: 90,
        description: "Bangalore's legendary thick, crispy, golden dosa served with rich ghee, potato sagu, and fresh coconut chutney.",
        isVeg: true,
        rating: 4.9,
        image: generateFoodSvg("Special Masala Dosa", "Indian", "curry"),
        category: "Mains"
      },
      {
        id: "rava-idli",
        name: "Classic Rava Idli",
        price: 75,
        description: "Steamed semolina cake loaded with cashews, carrots, and coriander, served with pure ghee and sagu.",
        isVeg: true,
        rating: 4.7,
        image: generateFoodSvg("Classic Rava Idli", "Indian", "curry"),
        category: "Starters"
      },
      {
        id: "filter-coffee",
        name: "Bangalore Filter Coffee",
        price: 45,
        description: "Traditional chicory coffee brewed with hot frothy milk and served in a brass tumbler and dabarah.",
        isVeg: true,
        rating: 4.9,
        image: generateFoodSvg("Bangalore Filter Coffee", "Beverages", "drink"),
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
    image: generateFoodSvg("Truffles", "Burgers", "facade"),
    menu: [
      {
        id: "cheese-burst-burger",
        name: "All-American Cheese Burger",
        price: 269,
        description: "Flame-grilled chicken/beef patty topped with double molten cheddar cheese slice, fresh pickles, and Truffles' secret burger sauce.",
        isVeg: false,
        rating: 4.8,
        image: generateFoodSvg("All-American Cheese Burger", "Burgers", "burger"),
        category: "Mains"
      },
      {
        id: "truffles-veg-burger",
        name: "Truffles Veg Special Burger",
        price: 199,
        description: "Crispy fried patty made of potato, peas, and green vegetables, topped with onions, tomatoes, and garlic mayonnaise.",
        isVeg: true,
        rating: 4.6,
        image: generateFoodSvg("Truffles Veg Burger", "Burgers", "burger"),
        category: "Mains"
      },
      {
        id: "fudge-shake",
        name: "Gooey Chocolate Fudge Shake",
        price: 169,
        description: "Premium cocoa fudge blended with whole milk, vanilla bean ice cream, and topped with hot chocolate swirls.",
        isVeg: true,
        rating: 4.7,
        image: generateFoodSvg("Chocolate Fudge Shake", "Beverages", "drink"),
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
    image: generateFoodSvg("Toit Indiranagar", "Italian", "facade"),
    menu: [
      {
        id: "toit-margherita",
        name: "Toit Margherita Sourdough",
        price: 449,
        description: "Wood-fired sourdough crust topped with premium San Marzano tomato sauce, fresh buffalo mozzarella, and organic basil leaves.",
        isVeg: true,
        rating: 4.8,
        image: generateFoodSvg("Toit Margherita Sourdough", "Pizza", "pizza"),
        category: "Mains"
      },
      {
        id: "toit-pepperoni",
        name: "Toit Pepperoni Special Pizza",
        price: 549,
        description: "Spiced Italian pork pepperoni rounds, low-moisture mozzarella, and crushed red chillies on custom wood-fired sourdough crust.",
        isVeg: false,
        rating: 4.9,
        image: generateFoodSvg("Toit Pepperoni Pizza", "Pizza", "pizza"),
        category: "Mains"
      },
      {
        id: "toit-tiramisu",
        name: "Toit Signature Tiramisu",
        price: 279,
        description: "Layers of coffee-dipped ladyfinger biscuits, mascarpone cream cheese whipped with dark cocoa dust and single-origin espresso.",
        isVeg: true,
        rating: 4.8,
        image: generateFoodSvg("Toit Signature Tiramisu", "Desserts", "dessert"),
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
    image: generateFoodSvg("Empire Restaurant", "Biryani", "facade"),
    menu: [
      {
        id: "empire-chicken-biryani",
        name: "Empire Special Chicken Biryani",
        price: 329,
        description: "Aromatic, long-grain basmati rice cooked on slow dum steam with tender marinated chicken pieces and classic Malabar spices.",
        isVeg: false,
        rating: 4.7,
        image: generateFoodSvg("Empire Chicken Biryani", "Biryani", "curry"),
        category: "Mains"
      },
      {
        id: "empire-paneer-tikka",
        name: "Empire Tandoori Paneer Tikka",
        price: 279,
        description: "Cubes of soft paneer marinated in Kashmiri chili yogurt and tandoor-grilled to char-coal perfection.",
        isVeg: true,
        rating: 4.6,
        image: generateFoodSvg("Empire Paneer Tikka", "Indian", "curry"),
        category: "Starters"
      },
      {
        id: "empire-lime-juice",
        name: "Empire Fresh Mint Lime Juice",
        price: 79,
        description: "Fresh lime squeezed over iced water with fresh garden mint leaves and sugar syrup.",
        isVeg: true,
        rating: 4.5,
        image: generateFoodSvg("Empire Lime Juice", "Beverages", "drink"),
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
    image: generateFoodSvg("Burma Burma", "Asian", "facade"),
    menu: [
      {
        id: "burmese-khow-suey",
        name: "Burmese Oh No Khow Suey",
        price: 429,
        description: "Our signature dish. Noodles in a fragrant, spiced coconut milk broth, served with an assortment of crispy toppings and lemon.",
        isVeg: true,
        rating: 4.9,
        image: generateFoodSvg("Burmese Khow Suey", "Noodles", "noodles"),
        category: "Mains"
      },
      {
        id: "avocado-sushi",
        name: "Avocado Cream Sushi Roll",
        price: 449,
        description: "Six pieces of seasoned sushi rice filled with fresh avocado, cucumber, and vegan cream cheese, served with pickled ginger.",
        isVeg: true,
        rating: 4.7,
        image: generateFoodSvg("Avocado Cream Sushi Roll", "Sushi", "sushi"),
        category: "Starters"
      },
      {
        id: "green-tea-cooler",
        name: "Burmese Green Tea Cooler",
        price: 189,
        description: "Organic iced green tea flavored with lime, lemongrass, and a touch of wild honey.",
        isVeg: true,
        rating: 4.6,
        image: generateFoodSvg("Green Tea Cooler", "Beverages", "drink"),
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
    image: generateFoodSvg("Corner House Ice Cream", "Desserts", "facade"),
    menu: [
      {
        id: "death-by-chocolate",
        name: "Death by Chocolate Cupcake",
        price: 129,
        description: "Rich chocolate cupcake with a warm hot-fudge chocolate sauce core, topped with whipped dark chocolate icing.",
        isVeg: true,
        rating: 4.9,
        image: generateFoodSvg("Death by Chocolate Cupcake", "Desserts", "dessert"),
        category: "Desserts"
      },
      {
        id: "mocha-fudge-brew",
        name: "Iced Mocha Fudge Brew",
        price: 159,
        description: "Cold-steeped coffee blend layered with Corner House signature hot fudge sauce and whole milk cream.",
        isVeg: true,
        rating: 4.8,
        image: generateFoodSvg("Iced Mocha Fudge Brew", "Beverages", "drink"),
        category: "Beverages"
      }
    ]
  }
];
