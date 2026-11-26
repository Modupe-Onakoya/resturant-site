export type Dish = {
  name: string;
  description: string;
  price: number;
  tag?: string;
};

export const menu: Record<string, Dish[]> = {
  Starters: [
    { name: "Bread from the coals", description: "Warm sourdough, smoked cultured butter, flaky sea salt.", price: 6, tag: "Vegetarian" },
    { name: "Coal-roasted beetroot", description: "Whipped goat’s curd, blackberry, toasted hazelnuts.", price: 10, tag: "Vegetarian" },
    { name: "Smoked beef croquettes", description: "Slow-smoked brisket, mustard cream, pickled shallot.", price: 12 },
    { name: "Fire-blistered prawns", description: "Garlic butter, fermented chilli, grilled lemon.", price: 14, tag: "Spicy" },
    { name: "Charred hispi cabbage", description: "Brown butter, crispy capers, aged Parmesan.", price: 9, tag: "Vegetarian" },
  ],
  Mains: [
    { name: "Oak-smoked short rib", description: "Slow-cooked beef, ember-roasted carrots, rich bone marrow jus.", price: 29 },
    { name: "Wood-fired ribeye", description: "28-day aged beef, peppercorn butter, watercress, hand-cut chips.", price: 34 },
    { name: "Charred cauliflower", description: "Butter bean purée, tahini, pomegranate, herb oil.", price: 19, tag: "Vegetarian" },
    { name: "Ember-roasted sea bream", description: "Whole Cornish fish, fennel, caper and lemon dressing.", price: 26 },
    { name: "Smoked half chicken", description: "Free-range chicken, fire-roasted corn, house hot sauce.", price: 23, tag: "Spicy" },
  ],
  Desserts: [
    { name: "Burnt Basque cheesecake", description: "Soft-centred cheesecake, seasonal berry compote.", price: 9, tag: "Vegetarian" },
    { name: "Chocolate & smoke", description: "Dark chocolate crémeux, smoked cream, sea salt.", price: 9, tag: "Vegetarian" },
    { name: "Ember-baked apple", description: "Oat crumble, warm caramel, vanilla ice cream.", price: 8, tag: "Vegetarian" },
    { name: "A scoop of something good", description: "Vanilla bean, salted caramel or seasonal fruit sorbet.", price: 5, tag: "Vegetarian" },
  ],
  Drinks: [
    { name: "Ember old fashioned", description: "Bourbon, smoked maple, orange bitters.", price: 12 },
    { name: "Garden & tonic", description: "London dry gin, rosemary, grapefruit, Indian tonic.", price: 11 },
    { name: "House red", description: "A generous, smoky Garnacha from Aragón. 175ml.", price: 8 },
    { name: "House white", description: "Crisp, bright Portuguese Vinho Verde. 175ml.", price: 8 },
    { name: "Charred citrus soda", description: "Grilled lemon, honey, thyme, sparkling water. Alcohol-free.", price: 6 },
  ],
};
