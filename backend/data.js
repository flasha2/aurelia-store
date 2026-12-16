const productsData = [
  {
    name: "Solis Travertine Lounge",
    category: "Furniture",
    price: 1890,
    rating: 4.9,
    tag: "Bestseller",
    material: "Italian Travertine & Bouclé",
    dimensions: "88 × 84 × 74 cm",
    leadTime: "5–7 Business Days",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    description: "Sculptural low-profile lounge chair pairing hand-honed travertine plinths with tactile ivory bouclé upholstery."
  },
  {
    name: "Vespera Brass Table Lamp",
    category: "Lighting",
    price: 340,
    rating: 4.8,
    tag: "New Arrival",
    material: "Brushed Brass & Opal Glass",
    dimensions: "26 × 26 × 44 cm",
    leadTime: "2–3 Business Days",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    description: "Warm diffused architectural illumination housed in a mouth-blown opal glass dome with satin brass detailing."
  },
  {
    name: "Kanso Oak Dining Chair",
    category: "Furniture",
    price: 520,
    rating: 4.9,
    tag: "Signature",
    material: "FSC Solid White Oak",
    dimensions: "54 × 52 × 79 cm",
    leadTime: "3–5 Business Days",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80",
    description: "Steam-bent solid oak backrest engineered for ergonomic comfort around contemporary dining tables."
  },
  {
    name: "Terra Hand-Thrown Vessel",
    category: "Decor",
    price: 145,
    rating: 4.7,
    tag: "Limited",
    material: "Raw Stoneware Clay",
    dimensions: "22 × 22 × 36 cm",
    leadTime: "2–3 Business Days",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80",
    description: "Individually wheel-thrown stoneware vase featuring a matte mineral glaze and organic silhouette."
  },
  {
    name: "Linen Cloud Throw Blanket",
    category: "Textiles",
    price: 195,
    rating: 4.8,
    tag: "Organic",
    material: "100% Belgian Flax Linen",
    dimensions: "140 × 200 cm",
    leadTime: "2–3 Business Days",
    image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
    description: "Stonewashed heavyweight linen throw woven for breathable year-round warmth and relaxed drape."
  },
  {
    name: "Monolith Walnut Coffee Table",
    category: "Furniture",
    price: 1240,
    rating: 4.9,
    tag: "Architect Pick",
    material: "Oiled American Walnut",
    dimensions: "130 × 70 × 36 cm",
    leadTime: "5–7 Business Days",
    image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80",
    description: "Architectural plinth coffee table with mitred joinery and rich hand-rubbed matte oil finish."
  },
  {
    name: "Aura Pendant Chandelier",
    category: "Lighting",
    price: 680,
    rating: 4.8,
    tag: "Featured",
    material: "Anodized Aluminum & Frosted Acrylic",
    dimensions: "90 × 90 × 18 cm",
    leadTime: "4–6 Business Days",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80",
    description: "Floating ring pendant casting 360-degree dimmable warm-white light above dining rooms and studios."
  },
  {
    name: "Atlas Hand-Knotted Rug",
    category: "Textiles",
    price: 890,
    rating: 4.9,
    tag: "Artisan Made",
    material: "100% Unbleached Highland Wool",
    dimensions: "200 × 300 cm",
    leadTime: "5–7 Business Days",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=80",
    description: "Plush geometric wool rug hand-knotted by master weavers for quiet acoustic absorption and tactile warmth."
  },
  {
    name: "Sora Fluted Alabaster Sconce",
    category: "Lighting",
    price: 410,
    rating: 4.9,
    tag: "Architect Pick",
    material: "Spanish Alabaster & Aged Bronze",
    dimensions: "18 × 12 × 42 cm",
    leadTime: "3–5 Business Days",
    image: "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=900&q=80",
    description: "Carved translucent alabaster wall sconce emitting a serene candlelight glow along hallways and bedrooms."
  },
  {
    name: "Noma Travertine Plinth Pedestal",
    category: "Decor",
    price: 390,
    rating: 4.8,
    tag: "Bestseller",
    material: "Unfilled Roman Travertine",
    dimensions: "32 × 32 × 65 cm",
    leadTime: "4–6 Business Days",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    description: "Monolithic stone display column showcasing natural open pores and honed edges for sculptures or florals."
  },
  {
    name: "Vero Bouclé Modular Sofa",
    category: "Furniture",
    price: 3250,
    rating: 5.0,
    tag: "Signature",
    material: "Kiln-Dried Ash & Wool Bouclé",
    dimensions: "240 × 98 × 72 cm",
    leadTime: "7–10 Business Days",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
    description: "Deep-seated architectural three-seater sofa engineered with feather-down cushions and concealed ash plinth."
  },
  {
    name: "Dune Raw Silk Cushion Set",
    category: "Textiles",
    price: 135,
    rating: 4.7,
    tag: "New Arrival",
    material: "Hand-Loomed Tussar Silk & Linen",
    dimensions: "55 × 55 cm (Set of 2)",
    leadTime: "2–3 Business Days",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
    description: "Textured slub silk accent cushions with concealed brass zippers and ethically sourced down inserts."
  }
];

module.exports = { productsData };
