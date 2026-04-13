import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  // Pizza items for restaurant 1
  {
    id: 'm1',
    name: 'Caprice',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 1500,
    originalPrice: 2000,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=120&h=120&fit=crop',
    category: 'Pizza',
    restaurantId: '1',
  },
  {
    id: 'm2',
    name: "Children's Pizza - Large",
    description: 'tomato sauce, cheese, ham, olives',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=120&h=120&fit=crop',
    category: 'Pizza',
    restaurantId: '1',
  },
  {
    id: 'm3',
    name: 'Cheese Pizza',
    description: 'tomato sauce, cheese, ham, mushrooms, oregano',
    price: 2300,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=120&h=120&fit=crop',
    category: 'Pizza',
    restaurantId: '1',
  },
  {
    id: 'm4',
    name: 'Double Cheese',
    description: 'tomato sauce, cheese, ham, olives',
    price: 1350,
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=120&h=120&fit=crop',
    category: 'Pizza',
    restaurantId: '1',
  },
  // Cold Appetizers
  {
    id: 'm5',
    name: 'Bruschetta',
    description: 'toasted bread, tomato, garlic, basil, olive oil',
    price: 650,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=120&h=120&fit=crop',
    category: 'Cold Appetizers',
    restaurantId: '1',
  },
  {
    id: 'm6',
    name: 'Caprese Salad',
    description: 'fresh mozzarella, tomatoes, basil, olive oil',
    price: 850,
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=120&h=120&fit=crop',
    category: 'Cold Appetizers',
    restaurantId: '1',
  },
  {
    id: 'm7',
    name: 'Antipasto Platter',
    description: 'cured meats, olives, pickles, cheese',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=120&h=120&fit=crop',
    category: 'Cold Appetizers',
    restaurantId: '1',
  },
  {
    id: 'm8',
    name: 'Prosciutto & Melon',
    description: 'fresh melon, prosciutto, mint',
    price: 950,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=120&h=120&fit=crop',
    category: 'Cold Appetizers',
    restaurantId: '1',
  },
  // Beverages
  {
    id: 'm9',
    name: 'Fresh Orange Juice',
    description: 'freshly squeezed orange juice',
    price: 350,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=120&h=120&fit=crop',
    category: 'Beverages',
    restaurantId: '1',
  },
  {
    id: 'm10',
    name: 'Sparkling Water',
    description: 'Italian sparkling mineral water',
    price: 200,
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=120&h=120&fit=crop',
    category: 'Beverages',
    restaurantId: '1',
  },
  {
    id: 'm11',
    name: 'Espresso',
    description: 'double shot Italian espresso',
    price: 280,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=120&h=120&fit=crop',
    category: 'Beverages',
    restaurantId: '1',
  },
  {
    id: 'm12',
    name: 'House Red Wine',
    description: 'Italian Chianti, glass',
    price: 800,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=120&h=120&fit=crop',
    category: 'Beverages',
    restaurantId: '1',
  },
  // Menu (Main Course)
  {
    id: 'm13',
    name: 'Spaghetti Carbonara',
    description: 'pasta, eggs, pancetta, pecorino, black pepper',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=120&h=120&fit=crop',
    category: 'Menu',
    restaurantId: '1',
  },
  {
    id: 'm14',
    name: 'Risotto ai Funghi',
    description: 'arborio rice, porcini mushrooms, parmesan',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=120&h=120&fit=crop',
    category: 'Menu',
    restaurantId: '1',
  },
  {
    id: 'm15',
    name: 'Osso Buco',
    description: 'braised veal, gremolata, saffron risotto',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&h=120&fit=crop',
    category: 'Menu',
    restaurantId: '1',
  },
  {
    id: 'm16',
    name: 'Grilled Sea Bass',
    description: 'sea bass, lemon, capers, olive oil, herbs',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=120&h=120&fit=crop',
    category: 'Menu',
    restaurantId: '1',
  },
];

export const getMenuByRestaurant = (restaurantId: string): MenuItem[] => {
  return menuItems.filter(m => m.restaurantId === restaurantId);
};

export const getMenuCategories = (restaurantId: string): string[] => {
  const items = getMenuByRestaurant(restaurantId);
  const categories = Array.from(new Set(items.map(item => item.category)));
  return categories;
};

export const getMenuByCategory = (restaurantId: string, category: string): MenuItem[] => {
  return menuItems.filter(m => m.restaurantId === restaurantId && m.category === category);
};
