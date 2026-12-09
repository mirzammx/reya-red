/* ==========================================================================
   REYA CATALOGUE: the only file you need to edit to change the website.

   To ADD a piece:  put its photos in images/shoot/, copy one block in
                    `pieces` below, and change the details. The first photo
                    is the one on the card; add more for the viewer.
   To REMOVE:       delete its block (from { to },).
   Categories and filters build themselves from the `category` of each piece.

   Piece names and descriptions were written from the photographs. EDIT them
   to match how the store names each piece.
   ========================================================================== */

window.REYA = {

  store: {
    name: "Reya",
    byline: "by Saloni Agarwal",
    tagline: "Crafted with heritage. Curated with intention.",
    announcement: "Now open in Jayanagar, Bangalore · Private styling by appointment",
    area: "Jayanagar, Bangalore",
    address: "Jayanagar, Bangalore",          // EDIT: full street address
    opened: "23 August 2026",
    mapsUrl: "https://maps.app.goo.gl/BQVfnA2LrGap3irr8",
    instagram: "https://www.instagram.com/reya_blr/",
    instagramHandle: "@reya_blr",
    whatsapp: "",                            // EDIT: digits with country code, e.g. "919800000000"
    phone: "",                               // EDIT
    hours: "",                               // EDIT: e.g. "Mon–Sun, 11 am – 8 pm"
  },

  /* The hero: a main photo, a second one set behind it, and the words around them. */
  hero: {
    front: "images/shoot/champagne-lehenga-portrait.webp",
    back: "images/shoot/duo-close.webp",
    lineA: "Crafted with heritage.",
    lineB: "Curated with intention.",
    season: "The Festive Edit · 2026",
  },

  /* Opening film, shown once per visit; a tap skips it. speed: 1.6 plays it 1.6x faster. creamAt is the second (in the film) it turns cream. */
  intro: { video: "images/reels/intro.mp4", poster: "images/reels/intro.jpg", creamAt: 7.6, maxSeconds: 11, speed: 1.6 },

  /* Feature spreads: one word in giant letters around a matted photograph. Keep each word to 7 letters or fewer. */
  features: [
    { word: "SHAADI", title: "For the wedding", image: "images/shoot/champagne-lehenga-smile.webp",
      text: "Champagne tulle, tonal florals and a corset-cut blouse. Lehengas made for the day itself, and every celebration around it.",
      piece: "champagne-lehenga" },
    { word: "RANG", title: "Colour, worn together", image: "images/shoot/duo-close.webp",
      text: "Rouge drapes, haldi jackets and embroidery that catches the light. Pieces chosen to be worn side by side.",
      category: "Drapes & Jackets" },
    { word: "ZARI", title: "Thread that shines", image: "images/shoot/bronze-saree.webp",
      text: "A bronze tissue saree with a hand-embroidered blouse: metal thread worked one stitch at a time in Jaipur.",
      piece: "bronze-saree" },
  ],

  /* "In the details": close-ups of the handwork. */
  details: [
    { image: "images/shoot/navy-lehenga-detail.webp", craft: "Zardozi", note: "Gold trees and florals on midnight navy" },
    { image: "images/shoot/zardozi-vest-detail.webp", craft: "Dabka", note: "A plum vest edged in antique gold" },
    { image: "images/shoot/bronze-saree-detail.webp", craft: "Zari", note: "The neckline of the bronze saree" },
    { image: "images/shoot/embroidery-floral.webp", craft: "Resham", note: "Silk-thread blossoms on ivory" },
    { image: "images/shoot/gold-lehenga-detail.webp", craft: "Gota", note: "Antique gold tissue and gota borders" },
    { image: "images/shoot/chevron-peplum-detail.webp", craft: "Mirror work", note: "Chevrons of thread and tiny mirrors" },
    { image: "images/shoot/olive-drape-detail.webp", craft: "Tassels", note: "A gold blouse finished in falling threads" },
    { image: "images/shoot/printed-jacket-detail.webp", craft: "Patchwork", note: "Embroidered panels on a long jacket" },
    { image: "images/shoot/ivory-cape-detail.webp", craft: "Sequin", note: "Ivory, pearl and sequin by hand" },
    { image: "images/shoot/plum-sharara-detail.webp", craft: "Kantha", note: "The hem of the plum sharara" },
  ],

  /* The store: photographs of the Jayanagar house. */
  store_photos: {
    wide: "images/shoot/store-platform.webp",
    lounge: "images/shoot/store-lounge.webp",
    tall: ["images/shoot/store-mural-sofa.webp", "images/shoot/dupatta-rack.webp", "images/shoot/store-swing.webp"],
  },

  /* "Reya in motion": short vertical films, 9:16. */
  reels: [
    { video: "images/reels/reel-festive.mp4", poster: "images/reels/reel-festive.jpg", label: "Festive Edit 2026", title: "A look for every occasion" },
    { video: "images/reels/reel-flagship.mp4", poster: "images/reels/reel-flagship.jpg", label: "Flagship", title: "From vision to final detail" },
    { video: "images/reels/reel-craft.mp4", poster: "images/reels/reel-craft.jpg", label: "Heritage craft", title: "It begins with a detail" },
    { video: "images/reels/reel-moodboard.mp4", poster: "images/reels/reel-moodboard.jpg", label: "The studio", title: "Where every reference comes together" },
  ],

  /* THE COLLECTION. made: "measure" shows "Made to your measure" in the viewer. */
  pieces: [
    { id: "champagne-lehenga", name: "Champagne Blossom Lehenga", category: "Lehengas", colour: "Champagne", made: "measure",
      images: ["images/shoot/champagne-lehenga-portrait.webp", "images/shoot/champagne-lehenga.webp", "images/shoot/champagne-lehenga-smile.webp", "images/shoot/champagne-lehenga-green.webp"],
      description: "Layers of champagne tulle strewn with tonal floral embroidery and sequins, with a corset-cut blouse and a sheer dupatta.",
      craft: "Sequin, thread embroidery" },
    { id: "bridal-lehenga", name: "Rani Bandhani Bridal Lehenga", category: "Lehengas", colour: "Gold, rani pink", made: "measure",
      images: ["images/shoot/bridal-lehenga.webp", "images/shoot/bridal-lehenga-detail.webp"],
      description: "A gold tissue skirt and an embroidered blouse, finished with a rani pink bandhani dupatta bordered in zari.",
      craft: "Bandhani, zari, hand embroidery" },
    { id: "navy-lehenga", name: "Midnight Zardozi Lehenga", category: "Lehengas", colour: "Navy, antique gold", made: "measure",
      images: ["images/shoot/navy-lehenga.webp", "images/shoot/navy-lehenga-detail.webp"],
      description: "Deep navy worked all over in antique gold zardozi: trees, florals and scattered buttis, with a matching dupatta.",
      craft: "Zardozi" },
    { id: "gold-lehenga", name: "Antique Gold Tissue Lehenga", category: "Lehengas", colour: "Antique gold", made: "measure",
      images: ["images/shoot/gold-lehenga.webp", "images/shoot/gold-lehenga-detail.webp"],
      description: "Gold tissue that holds the light, edged with gota and small mirrors, with a sheer embellished dupatta.",
      craft: "Gota, mirror work" },
    { id: "haldi-lehenga", name: "Haldi Garden Lehenga", category: "Lehengas", colour: "Marigold", made: "measure",
      images: ["images/shoot/yellow-lehenga.webp", "images/shoot/yellow-lehenga-detail.webp"],
      description: "A marigold lehenga printed with gardens, an embroidered bodice and a sheer yellow dupatta. Made for haldi and mehendi.",
      craft: "Print, hand embroidery" },
    { id: "bronze-saree", name: "Bronze Tissue Saree", category: "Sarees", colour: "Bronze",
      images: ["images/shoot/bronze-saree.webp", "images/shoot/bronze-saree-lounge.webp", "images/shoot/bronze-saree-detail.webp"],
      description: "Liquid bronze tissue with an embroidered blouse in zari and threadwork. Shown with a hand-embroidered potli.",
      craft: "Zari, thread embroidery" },
    { id: "ivory-sequin-saree", name: "Ivory Sequin Saree", category: "Sarees", colour: "Ivory",
      images: ["images/shoot/ivory-sequin-saree.webp"],
      description: "A pre-draped ivory saree with an all-over sequin blouse, light enough for a long evening.",
      craft: "Sequin, pre-draped" },
    { id: "rouge-drape", name: "Rouge Drape & Embroidered Jacket", category: "Drapes & Jackets", colour: "Rouge, rust",
      images: ["images/shoot/red-drape.webp", "images/shoot/red-drape-full.webp", "images/shoot/duo-standing.webp"],
      description: "A rouge draped skirt and bustier under a short rust jacket covered in embroidery.",
      craft: "Hand embroidery, drape" },
    { id: "indigo-jacket", name: "Indigo Printed Jacket Set", category: "Drapes & Jackets", colour: "Indigo",
      images: ["images/shoot/indigo-jacket.webp", "images/shoot/indigo-jacket-full.webp", "images/shoot/indigo-jacket-detail.webp"],
      description: "A cropped indigo jacket printed and embroidered with florals, over a draped indigo skirt.",
      craft: "Print, embroidery" },
    { id: "sage-drape", name: "Sage Drape & Rust Jacket", category: "Drapes & Jackets", colour: "Sage, rust",
      images: ["images/shoot/sage-drape.webp"],
      description: "A sage draped skirt with an embroidered rust jacket: an easy pairing for daytime functions.",
      craft: "Hand embroidery, drape" },
    { id: "mustard-drape", name: "Mustard Drape & Embroidered Vest", category: "Drapes & Jackets", colour: "Mustard",
      images: ["images/shoot/mustard-drape.webp", "images/shoot/mustard-drape-full.webp"],
      description: "A mustard draped skirt with a sleeveless vest worked in multicoloured threads.",
      craft: "Thread embroidery, drape" },
    { id: "mocha-drape", name: "Mocha Embroidered Drape Set", category: "Drapes & Jackets", colour: "Mocha",
      images: ["images/shoot/brown-set.webp", "images/shoot/brown-set-full.webp"],
      description: "A high-neck embroidered shirt over a fluid mocha drape skirt.",
      craft: "Thread embroidery" },
    { id: "olive-drape", name: "Olive Drape & Gold Tassel Blouse", category: "Drapes & Jackets", colour: "Olive, gold",
      images: ["images/shoot/olive-drape.webp", "images/shoot/olive-drape-detail.webp"],
      description: "A gold-sequinned blouse finished in falling tassels, worn with an olive draped skirt.",
      craft: "Sequin, tassel work" },
    { id: "patchwork-jacket", name: "Patchwork Long Jacket Set", category: "Drapes & Jackets", colour: "Teal, multicolour",
      images: ["images/shoot/printed-jacket.webp", "images/shoot/printed-jacket-detail.webp"],
      description: "A long jacket pieced from embroidered panels, over a teal bustier and skirt.",
      craft: "Patchwork, embroidery" },
    { id: "ivory-cape", name: "Ivory Cape Set", category: "Lehengas", colour: "Ivory, blush", made: "measure",
      images: ["images/shoot/ivory-cape.webp", "images/shoot/ivory-cape-detail.webp", "images/shoot/ivory-blouse.webp"],
      description: "An embellished blouse and skirt under a sheer ivory cape, styled with a blush bead necklace.",
      craft: "Sequin, pearl, hand embroidery" },
    { id: "plum-kurta", name: "Plum Kurta & Sharara", category: "Kurta Sets", colour: "Plum, navy",
      images: ["images/shoot/plum-kurta.webp", "images/shoot/plum-kurta-clutch.webp", "images/shoot/plum-kurta-full.webp", "images/shoot/plum-sharara-detail.webp"],
      description: "A plum kurta printed in small motifs over a navy sharara with an embroidered hem. Shown with a floral clutch.",
      craft: "Print, embroidered hem" },
    { id: "chevron-peplum", name: "Chevron Peplum Set", category: "Kurta Sets", colour: "Peach, multicolour",
      images: ["images/shoot/chevron-peplum.webp", "images/shoot/chevron-peplum-detail.webp"],
      description: "A peplum kurta embroidered in chevrons of bright thread and mirrors, over a rose skirt.",
      craft: "Thread embroidery, mirror work" },
    { id: "magenta-vest", name: "Magenta Palazzo & Zardozi Vest", category: "Co-ords", colour: "Magenta, plum",
      images: ["images/shoot/magenta-vest.webp", "images/shoot/magenta-vest-full.webp", "images/shoot/zardozi-vest-detail.webp"],
      description: "Magenta palazzos in a woven pattern, with a plum velvet vest edged in antique gold.",
      craft: "Zardozi, dabka" },
    { id: "pearl-potli", name: "Pearl Potli", category: "Accessories", colour: "Ivory pearl",
      images: ["images/shoot/pearl-potli.webp"],
      description: "A structured potli strung with pearls and finished with a pearl fringe.",
      craft: "Pearl work" },
    { id: "rose-potli", name: "Rose Pearl Potli", category: "Accessories", colour: "Rose, pearl",
      images: ["images/shoot/pink-potli.webp"],
      description: "A rose embroidered potli with a fall of pearl drops.",
      craft: "Embroidery, pearl drops" },
    { id: "kundan-jewellery", name: "Kundan Jewellery", category: "Accessories", colour: "Gold, kundan",
      images: ["images/shoot/jewellery-busts.webp", "images/shoot/jewellery-earrings.webp"],
      description: "Kundan necklaces and statement earrings to finish a festive look. Ask the store about the current pieces.",
      craft: "Kundan" },
  ],
};
