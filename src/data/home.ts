import { menu } from "./menu";
import { photos } from "./site";

// The 3 dishes shown in the "From our fire to your table" section
export const signatures = [
  { ...menu.Mains[0], image: photos.hero, alt: "Sliced smoked beef with roasted vegetables", label: "FROM THE SMOKER" },
  { ...menu.Starters[4], image: photos.vegetables, alt: "A colourful plate of seasonal vegetables", label: "FROM THE GARDEN" },
  { ...menu.Starters[0], image: photos.bread, alt: "Rustic freshly baked sourdough loaves", label: "FROM THE COALS" },
];
