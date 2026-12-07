
export const USE_MOCK_PRODUCTS = true;

export const mockBrands = [
  { id: "brand-1", name: "Puratos", slug: "puratos", description: "Professional bakery solutions", logo: "https://placehold.co/300x160/ffffff/153b70?text=PURATOS" },
  { id: "brand-2", name: "Callebaut", slug: "callebaut", description: "Premium Belgian chocolate", logo: "https://placehold.co/300x160/ffffff/58351f?text=CALLEBAUT" },
  { id: "brand-3", name: "Anchor", slug: "anchor", description: "Professional dairy products", logo: "https://placehold.co/300x160/ffffff/164b8a?text=ANCHOR" },
  { id: "brand-4", name: "Lesaffre", slug: "lesaffre", description: "Yeast and baking ingredients", logo: "https://placehold.co/300x160/ffffff/cc3434?text=LESAFFRE" },
  { id: "brand-5", name: "Rich's", slug: "richs", description: "Dessert and bakery solutions", logo: "https://placehold.co/300x160/ffffff/253c70?text=RICHS" },
  { id: "brand-6", name: "Dawn", slug: "dawn", description: "Bakery mixes and solutions", logo: "https://placehold.co/300x160/ffffff/ca3333?text=DAWN" },
];

export const mockCategories = [
  { id: "cat-1", name: "Chocolate & Cocoa", slug: "chocolate-cocoa", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=500&q=85" },
  { id: "cat-2", name: "Dairy & Cream", slug: "dairy-cream", image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=85" },
  { id: "cat-3", name: "Bakery Ingredients", slug: "bakery-ingredients", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=85" },
  { id: "cat-4", name: "Premixes", slug: "premixes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=85" },
  { id: "cat-5", name: "Fillings & Toppings", slug: "fillings-toppings", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=85" },
  { id: "cat-6", name: "Yeast & Improvers", slug: "yeast-improvers", image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500&q=85" },
];

export const mockProducts = [
  {
    id: "product-1", name: "Dark Chocolate Callets", slug: "dark-chocolate-callets",
    brandId: "brand-2", categoryId: "cat-1",
    description: "Professional dark chocolate for baking, desserts and confectionery.",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=800&q=85",
    availability: true,
  },
  {
    id: "product-2", name: "Milk Chocolate Couverture", slug: "milk-chocolate-couverture",
    brandId: "brand-2", categoryId: "cat-1",
    description: "Smooth milk chocolate for moulding, coating and dessert preparation.",
    image: "https://images.unsplash.com/photo-1548907040-4d42e3b5f7b0?w=800&q=85",
    availability: true,
  },
  {
    id: "product-3", name: "Professional Whipping Cream", slug: "professional-whipping-cream",
    brandId: "brand-3", categoryId: "cat-2",
    description: "Cream for cake decoration, whipping and professional desserts.",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800&q=85",
    availability: true,
  },
  {
    id: "product-4", name: "Unsalted Butter", slug: "unsalted-butter",
    brandId: "brand-3", categoryId: "cat-2",
    description: "Versatile butter for bakery production, pastry and cooking.",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=800&q=85",
    availability: true,
  },
  {
    id: "product-5", name: "Premium Bread Improver", slug: "premium-bread-improver",
    brandId: "brand-1", categoryId: "cat-3",
    description: "Professional ingredient solution for consistent bread production.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=85",
    availability: true,
  },
  {
    id: "product-6", name: "Artisan Bread Mix", slug: "artisan-bread-mix",
    brandId: "brand-1", categoryId: "cat-4",
    description: "Bakery mix for artisan-style bread and speciality loaves.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&q=85",
    availability: true,
  },
  {
    id: "product-7", name: "Instant Dry Yeast", slug: "instant-dry-yeast",
    brandId: "brand-4", categoryId: "cat-6",
    description: "Yeast for bread, buns and professional bakery production.",
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=800&q=85",
    availability: true,
  },
  {
    id: "product-8", name: "Chocolate Cake Premix", slug: "chocolate-cake-premix",
    brandId: "brand-6", categoryId: "cat-4",
    description: "Convenient premix for consistent chocolate cake production.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=85",
    availability: true,
  },
  {
    id: "product-9", name: "Fruit Filling", slug: "fruit-filling",
    brandId: "brand-5", categoryId: "cat-5",
    description: "Fruit filling for cakes, pastries and bakery applications.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=85",
    availability: true,
  },
  {
    id: "product-10", name: "Chocolate Dessert Topping", slug: "chocolate-dessert-topping",
    brandId: "brand-5", categoryId: "cat-5",
    description: "Chocolate topping for desserts, cakes and confectionery.",
    image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800&q=85",
    availability: true,
  },
  {
    id: "product-11", name: "Vanilla Cake Premix", slug: "vanilla-cake-premix",
    brandId: "brand-6", categoryId: "cat-4",
    description: "Vanilla cake mix for professional bakery applications.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=85",
    availability: true,
  },
  {
    id: "product-12", name: "Baking Chocolate Chips", slug: "baking-chocolate-chips",
    brandId: "brand-2", categoryId: "cat-1",
    description: "Chocolate chips for cookies, muffins and baked desserts.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=85",
    availability: true,
  },
];
