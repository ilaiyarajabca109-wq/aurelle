export interface Product {
  id: string;
  name: string;
  images: string[];
  price: number;
  mrp: number;
  fabric: string;
  occasion: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  tagline: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "evening-gown-01",
    name: "Aura Silk Gown",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop"
    ],
    price: 1850,
    mrp: 2200,
    fabric: "100% Pure Mulberry Silk",
    occasion: "Evening & Bridal",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Emerald Green", hex: "#0F2E23" },
      { name: "Champagne Gold", hex: "#C9A24B" },
      { name: "Midnight Onyx", hex: "#1C1512" }
    ],
    tagline: "Woven poetry for the midnight hour.",
    description: "Flowing silhouette tailored in pure Mulberry silk, featuring an elegant low-back drape and a hand-pleated sweetheart neckline."
  },
  {
    id: "cocktail-dress-02",
    name: "Crimson Velvet Cocktail",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop"
    ],
    price: 1250,
    mrp: 1500,
    fabric: "Premium Italian Velvet",
    occasion: "Evening",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Crimson Red", hex: "#6B1724" },
      { name: "Royal Sapphire", hex: "#0F284C" },
      { name: "Onyx Black", hex: "#111111" }
    ],
    tagline: "A silhouette that commands the room.",
    description: "Architectural shoulders and a defined waist crafted in rich Italian velvet. Adorned with microscopic hand-sewn embellishments."
  },
  {
    id: "bridal-lehenga-03",
    name: "Zardozi Bridal Lehenga",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop"
    ],
    price: 4200,
    mrp: 4800,
    fabric: "Handwoven Raw Silk & Tulle",
    occasion: "Wedding & Bridal",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Blush Rose", hex: "#F3E6E0" },
      { name: "Traditional Vermilion", hex: "#8A1C14" },
      { name: "Champagne Gold", hex: "#C9A24B" }
    ],
    tagline: "Centuries of heritage in every weave.",
    description: "Takes over 120 hours of manual zardozi hand-embroidery. Layered with fine gold-foil tulle and a raw silk base."
  },
  {
    id: "summer-midi-04",
    name: "Elysian Linen Midi",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
    ],
    price: 680,
    mrp: 800,
    fabric: "100% Organic Belgian Linen",
    occasion: "Casual Day",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Warm Ivory", hex: "#FAF7F2" },
      { name: "Sage Mist", hex: "#8D9A8D" },
      { name: "Sun-bleached Apricot", hex: "#D29C83" }
    ],
    tagline: "Whisper-light breeze on sun-drenched days.",
    description: "Unstructured, relaxed fit midi with delicate tie-shoulder straps, side slits, and a subtle raw frayed border detailing."
  },
  {
    id: "festive-saree-05",
    name: "Kanchipuram Silk Saree",
    images: [
      "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop"
    ],
    price: 2450,
    mrp: 2900,
    fabric: "Pure Zari Silk",
    occasion: "Festive Ethnic",
    sizes: ["One Size"],
    colors: [
      { name: "Imperial Purple", hex: "#4B0082" },
      { name: "Royal Mustard", hex: "#E1A95F" }
    ],
    tagline: "Timeless drape of royal court traditions.",
    description: "Featuring pure gold zari borders, hand-loomed over a span of 3 weeks. Elegant and striking for festive occasions."
  },
  {
    id: "gala-gown-06",
    name: "Monique Corset Gown",
    images: [
      "https://images.unsplash.com/photo-1539008885128-443b237ee37d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=800&auto=format&fit=crop"
    ],
    price: 3100,
    mrp: 3500,
    fabric: "Premium French Tulle & Satin",
    occasion: "Evening & Bridal",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory Pearl", hex: "#FAF7F2" },
      { name: "Dusty Blush", hex: "#DCAE96" }
    ],
    tagline: "Structural elegance meets sheer fantasy.",
    description: "Built-in waist corset drape with architectural layering of French tulle, culminating in a dramatic floor-sweeping train."
  }
];
