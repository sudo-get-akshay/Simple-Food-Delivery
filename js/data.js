// Simple Food Delivery - Restaurants & Menu Database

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
      <!-- Rice mound -->
      <path d="M100 220 C 100 160, 200 160, 200 220 Z" fill="none" stroke="#121212" stroke-width="2.5"/>
      <circle cx="150" cy="190" r="3" fill="#121212"/>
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
    id: "gourmet-garden",
    name: "Gourmet Garden",
    cuisines: ["Salads", "Healthy", "Soups"],
    rating: 4.8,
    ratingCount: 180,
    deliveryTime: "15-25 min",
    deliveryFee: 50,
    averagePrice: 350,
    image: generateFoodSvg("Gourmet Garden", "Healthy", "facade"),
    menu: [
      {
        id: "garden-salad",
        name: "Avocado Garden Salad",
        price: 249,
        description: "Fresh butterhead lettuce, sliced avocados, organic cherry tomatoes, sliced cucumbers and light olive-lemon dressing.",
        isVeg: true,
        rating: 4.7,
        image: generateFoodSvg("Avocado Garden Salad", "Salads", "salad"),
        category: "Starters"
      },
      {
        id: "quinoa-bowl",
        name: "Merino Protein Quinoa Bowl",
        price: 329,
        description: "Fluffy white quinoa layered with steam broccoli, tofu cubes, toasted pumpkin seeds, and clean garlic tahini.",
        isVeg: true,
        rating: 4.9,
        image: generateFoodSvg("Protein Quinoa Bowl", "Healthy", "salad"),
        category: "Mains"
      },
      {
        id: "detox-juice",
        name: "Fresh Green Detox Cleanse",
        price: 149,
        description: "Cold pressed cucumber, green apple, fresh mint and celery juice with no added sugar.",
        isVeg: true,
        rating: 4.5,
        image: generateFoodSvg("Green Detox Cleanse", "Beverages", "drink"),
        category: "Beverages"
      }
    ]
  },
  {
    id: "bistro-bella",
    name: "Bistro Bella",
    cuisines: ["Italian", "Pizza", "Pasta"],
    rating: 4.6,
    ratingCount: 310,
    deliveryTime: "25-35 min",
    deliveryFee: 50,
    averagePrice: 600,
    image: generateFoodSvg("Bistro Bella", "Italian", "facade"),
    menu: [
      {
        id: "margherita-pizza",
        name: "Classic Margherita Pizza",
        price: 399,
        description: "Sourdough crust topped with premium San Marzano tomato puree, fresh mozzarella rounds, and organic basil leaves.",
        isVeg: true,
        rating: 4.8,
        image: generateFoodSvg("Classic Margherita Pizza", "Pizza", "pizza"),
        category: "Mains"
      },
      {
        id: "pepperoni-pizza",
        name: "Spicy Pepperoni Pizza",
        price: 499,
        description: "Spiced pork pepperoni rounds, low-moisture mozzarella, and crushed red chillies on custom sourdough crust.",
        isVeg: false,
        rating: 4.9,
        image: generateFoodSvg("Spicy Pepperoni Pizza", "Pizza", "pizza"),
        category: "Mains"
      },
      {
        id: "tiramisu",
        name: "Espresso Tiramisu Classic",
        price: 249,
        description: "Layers of coffee-dipped ladyfinger biscuits, mascarpone cream cheese whipped with dark cocoa dust.",
        isVeg: true,
        rating: 4.7,
        image: generateFoodSvg("Espresso Tiramisu Classic", "Desserts", "dessert"),
        category: "Desserts"
      }
    ]
  },
  {
    id: "saffron-spice",
    name: "Saffron Spice",
    cuisines: ["Indian", "Biryani", "Curry"],
    rating: 4.7,
    ratingCount: 420,
    deliveryTime: "30-40 min",
    deliveryFee: 50,
    averagePrice: 400,
    image: generateFoodSvg("Saffron Spice", "Indian", "facade"),
    menu: [
      {
        id: "paneer-tikka",
        name: "Clayoven Paneer Tikka",
        price: 289,
        description: "Cubes of fresh malai paneer marinated in spiced yogurt and grilled to char-coal perfection in tandoor.",
        isVeg: true,
        rating: 4.6,
        image: generateFoodSvg("Clayoven Paneer Tikka", "Starters", "curry"),
        category: "Starters"
      },
      {
        id: "chicken-biryani",
        name: "Royal Chicken Dum Biryani",
        price: 389,
        description: "Aromatic basmati rice cooked on slow dum steam with tender chicken leg pieces, saffron strands, and fresh spices.",
        isVeg: false,
        rating: 4.9,
        image: generateFoodSvg("Royal Chicken Dum Biryani", "Biryani", "curry"),
        category: "Mains"
      },
      {
        id: "gulab-jamun",
        name: "Hot Saffron Gulab Jamun",
        price: 99,
        description: "Two dumplings made from reduced milk solids fried and dipped in warm cardamom and saffron sugar syrup.",
        isVeg: true,
        rating: 4.8,
        image: generateFoodSvg("Saffron Gulab Jamun", "Desserts", "dessert"),
        category: "Desserts"
      }
    ]
  },
  {
    id: "wok-roll",
    name: "Wok & Roll",
    cuisines: ["Asian", "Noodles", "Sushi"],
    rating: 4.5,
    ratingCount: 195,
    deliveryTime: "20-30 min",
    deliveryFee: 50,
    averagePrice: 450,
    image: generateFoodSvg("Wok & Roll", "Asian", "facade"),
    menu: [
      {
        id: "sushi-platter",
        name: "Classic Salmon Sushi Platter",
        price: 499,
        description: "Six pieces of fresh sashimi-grade Norwegian salmon wrapped on vinegar rice, served with hot wasabi and ginger.",
        isVeg: false,
        rating: 4.8,
        image: generateFoodSvg("Salmon Sushi Platter", "Sushi", "sushi"),
        category: "Starters"
      },
      {
        id: "shoyu-ramen",
        name: "Classic Shoyu Ramen Bowl",
        price: 399,
        description: "Traditional wheat noodles in rich soy-dashi broth topped with bamboo shoots, green onions, and half boiled egg.",
        isVeg: false,
        rating: 4.7,
        image: generateFoodSvg("Shoyu Ramen Bowl", "Noodles", "noodles"),
        category: "Mains"
      },
      {
        id: "iced-matcha",
        name: "Iced Ceremonial Matcha Latte",
        price: 199,
        description: "Organic stone-ground Japanese matcha whisked with cold oat milk and a touch of agave nectar.",
        isVeg: true,
        rating: 4.6,
        image: generateFoodSvg("Iced Matcha Latte", "Beverages", "drink"),
        category: "Beverages"
      }
    ]
  },
  {
    id: "burger-box",
    name: "The Burger Box",
    cuisines: ["Burgers", "Fast Food", "Snacks"],
    rating: 4.4,
    ratingCount: 280,
    deliveryTime: "15-25 min",
    deliveryFee: 50,
    averagePrice: 250,
    image: generateFoodSvg("The Burger Box", "Burgers", "facade"),
    menu: [
      {
        id: "cheeseburger",
        name: "Classic Gourmet Cheeseburger",
        price: 249,
        description: "Flame-grilled chicken/beef patty topped with cheddar cheese slice, fresh pickles, and house burger sauce.",
        isVeg: false,
        rating: 4.6,
        image: generateFoodSvg("Gourmet Cheeseburger", "Burgers", "burger"),
        category: "Mains"
      },
      {
        id: "veg-burger",
        name: "Crispy Potato Veggie Burger",
        price: 189,
        description: "Crispy fried patty made of potato, peas and spices, topped with onions, tomatoes and eggless garlic spread.",
        isVeg: true,
        rating: 4.5,
        image: generateFoodSvg("Crispy Potato Veggie Burger", "Burgers", "burger"),
        category: "Mains"
      },
      {
        id: "choc-shake",
        name: "Decadent Double Chocolate Shake",
        price: 159,
        description: "Premium cocoa blended with whole milk, vanilla bean ice cream and topped with dark chocolate curls.",
        isVeg: true,
        rating: 4.7,
        image: generateFoodSvg("Double Chocolate Shake", "Beverages", "drink"),
        category: "Beverages"
      }
    ]
  },
  {
    id: "sweet-treats",
    name: "Sweet Treats Bakery",
    cuisines: ["Desserts", "Bakery", "Beverages"],
    rating: 4.8,
    ratingCount: 160,
    deliveryTime: "10-20 min",
    deliveryFee: 50,
    averagePrice: 200,
    image: generateFoodSvg("Sweet Treats Bakery", "Desserts", "facade"),
    menu: [
      {
        id: "velvet-cupcake",
        name: "Red Velvet Cream Cupcake",
        price: 119,
        description: "Fluffy red velvet sponge base topped with premium cream cheese frosting and sweet sprinkles.",
        isVeg: true,
        rating: 4.9,
        image: generateFoodSvg("Red Velvet Cupcake", "Desserts", "dessert"),
        category: "Desserts"
      },
      {
        id: "cold-brew",
        name: "Vanilla Cold Brew Coffee",
        price: 169,
        description: "18-hour steep black cold brew coffee sweetened with natural Madagascar vanilla syrup.",
        isVeg: true,
        rating: 4.7,
        image: generateFoodSvg("Vanilla Cold Brew Coffee", "Beverages", "drink"),
        category: "Beverages"
      }
    ]
  }
];
