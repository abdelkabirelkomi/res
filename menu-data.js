/* ═══════════════════════════════════════════════════════════
   CasaBites — js/menu-data.js
   ✏️ MODIFIEZ CE FICHIER pour changer le menu, les offres et les avis.
      Pas besoin de toucher aux autres fichiers !
   ════════════════════════════════════════════════════════════ */


/* ───────────────────────────────────────────────────────────
   📱 CONFIGURATION GÉNÉRALE
   ─────────────────────────────────────────────────────────── */
const CONFIG = {
  restaurantName:   "CasaBites",           /* ✏️ Nom du restaurant */
  whatsappNumber:   "212600000000",         /* ✏️ Numéro WhatsApp (sans le +) */
  currency:         "DH",                  /* ✏️ Devise */
  freeDeliveryFrom: 60,                    /* ✏️ Livraison gratuite à partir de (DH) */
};


/* ───────────────────────────────────────────────────────────
   🍽️ MENU — Ajoutez / modifiez / supprimez des plats ici
   
   Chaque plat a :
     emoji    → l'icône du plat
     name     → nom du plat
     desc     → description courte
     price    → prix en DH
     cat      → catégorie : "sandwich" | "tacos" | "pizza" | "boissons"
     badge    → type : "hot" | "new" | "pop" (ou "" pour pas de badge)
     badgeText→ texte du badge
     featured → true = carte grande (seulement 1 par menu)
   ─────────────────────────────────────────────────────────── */
const MENU_ITEMS = [
  {
    emoji:      "🥖",
    name:       "Sandwich Kefta",
    desc:       "Pain marocain grillé, kefta maison aux épices, harissa, tomates fraîches et persil",
    price:      18,
    cat:        "sandwich",
    badge:      "hot",
    badgeText:  "⭐ Star",
    featured:   true,
  },
  {
    emoji:      "🌮",
    name:       "Tacos Viande",
    desc:       "Galette croustillante, viande hachée épicée, fromage fondu, sauce maison",
    price:      25,
    cat:        "tacos",
    badge:      "new",
    badgeText:  "Nouveau",
    featured:   false,
  },
  {
    emoji:      "🍗",
    name:       "Tacos Poulet",
    desc:       "Poulet croustillant, sauce blanche, oignons caramélisés, fromage",
    price:      22,
    cat:        "tacos",
    badge:      "pop",
    badgeText:  "Populaire",
    featured:   false,
  },
  {
    emoji:      "🌭",
    name:       "Sandwich Merguez",
    desc:       "Merguez grillée, pain cuit au feu, moutarde, harissa verte",
    price:      15,
    cat:        "sandwich",
    badge:      "hot",
    badgeText:  "🔥 Spicy",
    featured:   false,
  },
  {
    emoji:      "🍕",
    name:       "Pizza Kefta",
    desc:       "Base tomate, kefta épicée, fromage, olives noires, poivrons",
    price:      45,
    cat:        "pizza",
    badge:      "new",
    badgeText:  "Nouveau",
    featured:   false,
  },
  {
    emoji:      "🫓",
    name:       "Msemen Farci",
    desc:       "Msemen maison, viande hachée, œuf, fromage fondu et légumes",
    price:      20,
    cat:        "sandwich",
    badge:      "pop",
    badgeText:  "Populaire",
    featured:   false,
  },
  {
    emoji:      "🍟",
    name:       "Frites Épicées",
    desc:       "Frites croustillantes, sel aux épices marocaines, sauce ketchup",
    price:      10,
    cat:        "sandwich",
    badge:      "pop",
    badgeText:  "Best Seller",
    featured:   false,
  },
  {
    emoji:      "🥑",
    name:       "Jus Avocat",
    desc:       "Avocat frais, lait, sucre, arôme fleur d'oranger",
    price:      18,
    cat:        "boissons",
    badge:      "new",
    badgeText:  "Fait maison",
    featured:   false,
  },
  {
    emoji:      "🍋",
    name:       "Citronnade Menthe",
    desc:       "Citron pressé, menthe fraîche, eau gazeuse, sirop naturel",
    price:      12,
    cat:        "boissons",
    badge:      "pop",
    badgeText:  "Rafraîchissant",
    featured:   false,
  },
];


/* ───────────────────────────────────────────────────────────
   💥 OFFRES / PROMOTIONS — Modifiez les offres ici
   ─────────────────────────────────────────────────────────── */
const OFFERS = [
  {
    emoji:    "🥖🍟",
    label:    "Offre Midi",
    name:     "Menu Complet",
    desc:     "Sandwich + Frites + Boisson de votre choix",
    newPrice: 35,
    oldPrice: 48,
  },
  {
    emoji:    "🌮🌮",
    label:    "Duo Deal",
    name:     "2 Tacos",
    desc:     "2 tacos au choix (viande ou poulet) + sauce offerte",
    newPrice: 40,
    oldPrice: 50,
  },
  {
    emoji:    "🍕🥤",
    label:    "Soirée",
    name:     "Pizza + Jus",
    desc:     "Grande pizza kefta + jus avocat ou citronnade",
    newPrice: 55,
    oldPrice: 63,
  },
  {
    emoji:    "👨‍👩‍👧‍👦",
    label:    "Famille",
    name:     "Pack Famille",
    desc:     "4 sandwichs + 2 frites + 4 boissons, livraison offerte",
    newPrice: 120,
    oldPrice: 160,
  },
];


/* ───────────────────────────────────────────────────────────
   ❤️ AVIS CLIENTS — Modifiez ou ajoutez des avis ici
   ─────────────────────────────────────────────────────────── */
const REVIEWS = [
  {
    stars:  5,
    text:   "Le meilleur sandwich kefta que j'ai mangé ! Pain frais, viande bien épicée, livraison rapide. Je commande tous les jours maintenant 😄",
    name:   "Yassine B.",
    avatar: "Y",
    loc:    "📍 Casablanca, Maarif",
  },
  {
    stars:  5,
    text:   "Les tacos sont incroyables ! La sauce maison est vraiment différente de partout ailleurs. Prix très abordable.",
    name:   "Fatima Z.",
    avatar: "F",
    loc:    "📍 Casablanca, Hay Hassani",
  },
  {
    stars:  5,
    text:   "Commande en 2 minutes sur WhatsApp, livraison en 25 min, tout chaud ! Service vraiment top, je recommande à tous mes amis.",
    name:   "Khalid M.",
    avatar: "K",
    loc:    "📍 Casablanca, Sidi Bernoussi",
  },
];
