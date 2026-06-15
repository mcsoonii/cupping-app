export const flavorCats = {
  Fruit: {
    Citrus: ['Lemon', 'Lime', 'Orange', 'Grapefruit', 'Bergamot', 'Yuzu'],
    Berry: ['Blueberry', 'Raspberry', 'Blackberry', 'Black Cherry', 'Strawberry'],
    'Stone Fruit': ['Peach', 'Apricot', 'Cherry', 'Plum', 'Nectarine'],
    Tropical: ['Mango', 'Passion Fruit', 'Lychee', 'Pineapple', 'Guava'],
    'Dried Fruit': ['Raisin', 'Fig', 'Date', 'Prune', 'Tamarind'],
  },
  Sweet: {
    Caramel: ['Caramel', 'Honey', 'Brown Sugar', 'Molasses', 'Maple Syrup'],
    Chocolate: ['Dark Chocolate', 'Milk Chocolate', 'Cocoa Powder', 'Nougat'],
    Cream: ['Vanilla', 'Cream', 'Butter', 'Custard'],
  },
  Floral: {
    Floral: ['Jasmine', 'Rose', 'Hibiscus', 'Lavender', 'Chamomile'],
    Herbal: ['Mint', 'Basil', 'Green Tea', 'Sage', 'Lemongrass'],
  },
  Spice: {
    Warm: ['Cinnamon', 'Cardamom', 'Clove', 'Nutmeg', 'Allspice'],
    Savory: ['Black Pepper', 'Star Anise', 'Fennel', 'Cumin'],
  },
  'Nut & Grain': {
    Nut: ['Almond', 'Hazelnut', 'Walnut', 'Cashew', 'Pecan'],
    Grain: ['Malt', 'Toast', 'Bread', 'Cereal', 'Oat'],
  },
  Roast: {
    Roast: ['Tobacco', 'Cedar', 'Ash', 'Smoke'],
    Grain: ['Graham Cracker', 'Bran', 'Popcorn'],
  },
};

const wheelColor = (rgb) => ({
  color: `rgb(${rgb})`,
  bg: `rgba(${rgb}, 0.2)`,
  selectedBg: `rgba(${rgb}, 0.34)`,
  border: `rgba(${rgb}, 0.62)`,
});

export const flavorCategoryColors = {
  Floral: wheelColor('156, 82, 190'),
  Herbal: wheelColor('69, 142, 83'),
  Fruit: wheelColor('211, 47, 91'),
  Berry: wheelColor('196, 29, 101'),
  Citrus: wheelColor('232, 112, 31'),
  'Stone Fruit': wheelColor('226, 92, 64'),
  Tropical: wheelColor('226, 154, 28'),
  'Dried Fruit': wheelColor('139, 43, 72'),
  'Sour / Fermented': wheelColor('116, 35, 58'),
  Sweet: wheelColor('224, 178, 43'),
  Caramel: wheelColor('194, 128, 35'),
  Cream: wheelColor('224, 188, 82'),
  Chocolate: wheelColor('93, 54, 35'),
  'Nut & Grain': wheelColor('161, 115, 65'),
  Nut: wheelColor('181, 126, 65'),
  Grain: wheelColor('150, 106, 65'),
  Spice: wheelColor('179, 111, 35'),
  Warm: wheelColor('190, 94, 31'),
  Savory: wheelColor('132, 88, 55'),
  Roast: wheelColor('61, 39, 28'),
  Defect: wheelColor('113, 75, 72'),
};

export function getFlavorMeta(name) {
  for (const [categoryName, subcategories] of Object.entries(flavorCats)) {
    for (const [subcategoryName, flavors] of Object.entries(subcategories)) {
      if (!flavors.includes(name)) continue;

      return {
        category: categoryName,
        subcategory: subcategoryName,
        ...(flavorCategoryColors[subcategoryName] || flavorCategoryColors[categoryName]),
      };
    }
  }

  return {
    category: 'Other',
    color: 'var(--olive)',
    bg: 'var(--olive-bg)',
    selectedBg: 'rgba(138, 155, 96, 0.3)',
    border: 'rgba(138, 155, 96, 0.55)',
  };
}

export function flavorStyleVars(name) {
  const meta = getFlavorMeta(name);
  return {
    '--flavor-color': meta.color,
    '--flavor-bg': meta.bg,
    '--flavor-selected-bg': meta.selectedBg,
    '--flavor-border': meta.border,
  };
}

export const recentFlavors = ['Dark Chocolate', 'Blueberry', 'Jasmine', 'Caramel', 'Bergamot', 'Black Cherry'];
export const favoriteFlavors = ['Dark Chocolate', 'Blueberry', 'Bergamot', 'Cardamom'];
