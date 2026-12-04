"use strict";
(() => {
  const people = {
    Farmer: {name: "John Misa", place: "Bayambang", short: "John", initials: "JM"},
    Buyer: {name: "Coco Mart", place: "Quezon City", short: "Coco Mart", initials: "CM"},
    Investor: {name: "Tang Goal", place: "Makati", short: "Tang", initials: "TG"},
    Seller: {name: "Ani Agri Supply", place: "Urdaneta", short: "Ani", initials: "AS"}
  };
  const psaQ3 = "https://psa.gov.ph/system/files/aad/Full%20Report_Third%20Quarter%202026%20Value%20of%20Production%20in%20Agriculture%20and%20Fisheries.pdf#page=26";
  const psaPalay = "https://psa.gov.ph/farmgate-prices-palay";
  const daMonitor = "https://www.da.gov.ph/price-monitoring/";
  const daDpi = "https://www.da.gov.ph/wp-content/uploads/2026/12/Daily-Price-Index-December-2-2026.pdf";
  const benchmarks = {
    palay: {
      name: "Palay", en: "Dry paddy rice", spec: "Dry palay, unhusked", icon: "wheat",
      price: 21.27, basis: "farmgate", agency: "PSA", area: "Philippines", period: "Oct 2026",
      source: psaPalay, sourceLabel: "PSA Farmgate Prices of Palay", watch: true,
      note: "National average farmgate price of dry palay (up from ₱20.84/kg in Sep 2026; Pangasinan averaged ₱24.72/kg in Oct 2026).",
      aliases: ["palay", "dry palay", "dried palay", "paddy rice", "unhusked rice"]
    },
    tomato: {
      name: "Kamatis", en: "Tomato", spec: "Ripe local tomato", icon: "tomato",
      price: 38.19, basis: "farmgate", agency: "PSA", area: "Philippines", period: "Jul–Sep 2026",
      source: psaQ3, sourceLabel: "PSA Q3 2026 Agriculture Report", watch: true,
      retailPrice: 90.74, retailPeriod: "Dec 2, 2026", retailSource: daMonitor,
      note: "National farmgate average. DA Price Monitoring NCR retail average: ₱90.74/kg (range ₱50–₱120/kg, Dec 2, 2026).",
      aliases: ["kamatis", "tomato", "tomatoes"]
    },
    eggplant: {
      name: "Talong", en: "Eggplant", spec: "Long purple eggplant", icon: "eggplant",
      price: 46.64, basis: "farmgate", agency: "PSA", area: "Philippines", period: "Jul–Sep 2026",
      source: psaQ3, sourceLabel: "PSA Q3 2026 Agriculture Report", watch: true,
      retailPrice: 89.45, retailPeriod: "Dec 2, 2026", retailSource: daMonitor,
      note: "National farmgate average. DA Price Monitoring NCR retail average: ₱89.45/kg (range ₱50–₱130/kg, Dec 2, 2026).",
      aliases: ["talong", "eggplant", "eggplants"]
    },
    hog: {
      name: "Baboy", en: "Live hog (liveweight)", spec: "Liveweight, all farms", icon: "pig",
      price: 155.06, basis: "farmgate", agency: "PSA", area: "Philippines", period: "Jul–Sep 2026",
      source: psaQ3, sourceLabel: "PSA Q3 2026 Livestock Report", watch: true,
      retailPrice: 310.30, retailPeriod: "Dec 2, 2026", retailSource: daMonitor,
      note: "National liveweight farmgate average (Jul ₱157.68, Aug ₱155.15, Sep ₱152.35/kg). DA NCR retail pork cuts (Dec 2, 2026): Kasim ₱310.30/kg, Liempo ₱370.79/kg.",
      aliases: ["baboy", "hog", "hogs", "live hog", "live hogs", "swine", "pig", "pigs"]
    },
    bigas: {
      name: "Bigas", en: "Local well-milled rice", spec: "Well-milled (1–19% bran streak)", icon: "rice",
      price: 49.68, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: true,
      note: "NCR wet-market retail average (range ₱45–₱58/kg; regular-milled ₱45.04/kg, premium ₱55.02/kg). Milled rice has no farmgate series; PSA unmilled dry palay farmgate is ₱21.27/kg (Oct 2026).",
      aliases: ["bigas", "milled rice", "white rice", "rice", "well milled rice", "regular milled rice"]
    },
    malagkit: {
      name: "Malagkit", en: "Local glutinous rice", spec: "Local commercial glutinous", icon: "grain",
      price: 93.71, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: true,
      note: "NCR wet-market retail average for local glutinous rice (range ₱55–₱120/kg; imported glutinous averages ₱61.61/kg). PSA unmilled dry palay farmgate is ₱21.27/kg (Oct 2026).",
      aliases: ["malagkit", "glutinous rice", "sticky rice"]
    },
    corn: {
      name: "Mais", en: "Yellow sweet corn", spec: "Cob, sweet corn", icon: "wheat",
      price: 89.82, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: false,
      note: "NCR wet-market retail average for yellow sweet corn cob (range ₱50–₱130/kg; white glutinous corn cob averages ₱105.75/kg).",
      aliases: ["mais", "corn", "maize", "sweet corn"]
    },
    onion: {
      name: "Sibuyas", en: "Local red onion", spec: "Medium (13–15 pcs/kg)", icon: "sprout",
      price: 153.17, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: false,
      note: "NCR wet-market retail average for local red onion (range ₱100–₱180/kg; imported red onion averages ₱115.00/kg).",
      aliases: ["sibuyas", "onion", "onions", "red onion", "pulang sibuyas"]
    },
    banana: {
      name: "Saging", en: "Banana (Latundan)", spec: "Ripe (10–12 pcs/kg)", icon: "leaf",
      price: 79.01, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: false,
      note: "NCR wet-market retail average for Latundan (range ₱40–₱100/kg; Saba ₱67.04/kg, Lakatan ₱95.05/kg).",
      aliases: ["saging", "banana", "bananas", "latundan", "lakatan", "saba"]
    },
    kamote: {
      name: "Kamote", en: "Sweet potato", spec: "Yellow sweet potato", icon: "sprout",
      price: 90.69, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: false,
      note: "NCR wet-market retail average for yellow sweet potato (violet sweet potato averages ₱93.82/kg).",
      aliases: ["kamote", "camote", "sweet potato", "sweet potatoes"]
    },
    squash: {
      name: "Kalabasa", en: "Squash", spec: "Flat-round, regularly ridged", icon: "leaf",
      price: 59.84, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: false,
      note: "NCR wet-market retail average for squash (range ₱35–₱100/kg).",
      aliases: ["kalabasa", "squash"]
    },
    sitaw: {
      name: "Sitaw", en: "Pole sitao / string beans", spec: "Pole sitao", icon: "sprout",
      price: 111.04, basis: "retail", agency: "DA", area: "NCR markets", period: "Dec 2, 2026",
      source: daMonitor, report: daDpi, sourceLabel: "DA Price Monitoring", watch: false,
      note: "NCR wet-market retail average for pole sitao (range ₱60–₱150/kg).",
      aliases: ["sitaw", "sitao", "pole sitao", "string beans", "yardlong beans"]
    }
  };
  const productCategories = new Set(["Crops", "Livestock"]);
  const normalizeTitle = text => String(text || "").normalize("NFKC").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const aliasIndex = new Map();
  for (const [key, b] of Object.entries(benchmarks)) {
    for (const alias of b.aliases || []) aliasIndex.set(normalizeTitle(alias), key);
  }
  function benchmarkFor(item) {
    if (!item || !productCategories.has(item.category)) return null;
    const key = (item.benchmark && Object.hasOwn(benchmarks, item.benchmark))
      ? item.benchmark
      : aliasIndex.get(normalizeTitle(item.title));
    if (!key) return null;
    return {key, ...benchmarks[key], comparable: item.unit === "kg"};
  }
  const rows = [
    ["bigas","Bigas","Crops","Selling",50,"kg","250 kg","Farmer","rice","Freshly milled rice. Available in 25 kg sacks for pickup in Bayambang.","bigas"],
    ["kamatis","Kamatis","Crops","Selling",20,"kg","80 kg","Farmer","tomatoes","Ripe local tomatoes, sorted and ready for pickup in crates.","tomato"],
    ["tractor","Tractor rental","Equipment","Looking for",8000,"day","2 days","Farmer","tractor","Looking for a tractor and operator for two days of land preparation."],
    ["talong","Talong","Crops","Selling",30,"kg","60 kg","Farmer","eggplants","Fresh long purple eggplants. Harvested for local pickup.","eggplant"],
    ["malagkit","Malagkit","Crops","Buying",65,"kg","100 kg","Buyer","malagkit","Coco Mart is sourcing glutinous rice for its Quezon City shop.","malagkit"],
    ["need-bigas","Bigas","Crops","Buying",60,"kg","100 kg","Buyer","rice","Need bigas at up to ₱60 per kilo. Pickup in Quezon City. Message your available quantity.","bigas"],
    ["ubeloan","Ube farm loan","Capital","Looking for",50000,"loan","1 season","Farmer","ube","Puhunan for planting materials and labor for an ube farm."],
    ["ubejam","Ube jam","Crops","Buying",115,"jar","60 jars","Buyer","ubejam","Looking for local makers of ube jam in 250 g jars."],
    ["piggery","Piggery / poultry loan","Capital","Funding",50000,"loan","5 months","Investor","piggery","Sample offer for a small piggery or poultry farm. Proposed interest is 6% for the full five-month term."],
    ["tractorhire","Tractor with operator","Equipment","For rent",8000,"day","1 tractor","Seller","tractor","Day rental with an operator. Message to confirm field size and dates."],
    ["palay","Dry palay","Crops","Selling",24,"kg","400 kg","Farmer","palay","Dried palay in sacks, ready for collection.","palay"],
    ["baboy","Baboy","Livestock","Selling",195,"kg","2 heads","Farmer","piggery","Live hogs. Price is per kilogram of live weight.","hog"],
    ["fertilizer","Organic fertilizer","Inputs","Selling",650,"sack","20 sacks","Seller","fertilizer","Available in 50 kg sacks for collection in Urdaneta."],
    ["need-fertilizer","Organic fertilizer","Inputs","Looking for",650,"sack","4 sacks","Farmer","fertilizer","Looking for four 50 kg sacks for the next planting cycle. Please quote a per-sack price for Bayambang pickup."]
  ];
  const listings = rows.map(([id,title,category,kind,price,unit,quantity,role,picture,detail,benchmark]) => ({
    id,title,category,kind,price,unit,quantity,role,detail,benchmark,
    image: picture ? "assets/" + picture + ".webp" : "",
    person: people[role].name, place: people[role].place
  }));
  const data = {people, benchmarks, listings, benchmarkFor, sources: {psaPalay, psaQ3, daMonitor, daDpi}};
  if (typeof module !== "undefined" && module.exports) module.exports = data;
  if (typeof window !== "undefined") window.FarmbookData = data;
})();
