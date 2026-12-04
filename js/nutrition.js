// ============================================================
// BUSYWOMEN COOK SCHEDULE — NUTRITION ESTIMATES
//
// Replaces the old one-line formula (meal + effort + non-veg) with an estimate
// built from each dish's ACTUAL ingredient quantities:
//
//   kcal per serving = Σ(ingredient kcal) / 2  +  assumed cooking fat
//
//  • Ingredient quantities in data.js are for 2 people, so the sum is halved.
//  • Each ingredient is [grams per unit, kcal per 100 g] — two separately
//    checkable numbers. Densities are typical values for the RAW ingredient
//    (the ICMR-NIN IFCT 2017 / USDA ballpark). The pulses and paneer were
//    spot-checked against sources citing IFCT 2017; the rest come from general
//    reference knowledge. This is NOT a certified food-composition database.
//  • Most recipes here don't list cooking oil, which is a big share of real
//    calories. So an assumed fat amount per COOKING METHOD tops the dish up to
//    a typical total — but only for fat not already listed (ghee, butter and
//    oils in the ingredients count), so rich dishes aren't double counted.
//  • Ready-made products are a fixed "typical pack" figure, not computed.
//  • Quantities are used as written. Several are generous (e.g. 0.75 cup raw
//    rice per person), so rice-heavy plates run on the high side.
// ============================================================

const BASE_SERVINGS = 2;

// name: [grams per unit, kcal per 100 g]
const INGREDIENT_NUTRITION = {
  // ---- spices & small items (per tsp) ----
  'Ajwain (carom seeds)':[2,305], 'Black pepper':[2.3,251], 'Cardamom powder':[2,311], 'Cumin seeds':[2.1,375],
  'Eno fruit salt':[4,0], 'Fennel seeds':[2,345], 'Fenugreek seeds':[3.7,323], 'Garam masala':[2,300],
  'Instant yeast':[3,325], 'Mustard seeds':[3.3,508], 'Nigella seeds (kalonji)':[2,345], 'Red chilli powder':[2,282],
  'Whole garam masala':[2,300],

  // ---- cups: grains, flours, pulses ----
  'Basmati rice':[185,350], 'Raw rice':[185,345], 'Idli rice':[185,350], 'Dosa rice':[185,350],
  'Whole wheat atta':[120,340], 'Maida flour':[125,350], 'Naan flour mix':[125,350], 'Besan (gram flour)':[92,387],
  'Rava (semolina)':[167,348], 'Poha (flattened rice)':[90,346], 'Rolled oats':[85,389], 'Broken wheat daliya':[150,342],
  'Sabudana (sago)':[150,355], 'Sattu':[130,410],
  'Bajra (pearl millet) flour':[120,361], 'Bajra (pearl millet) grains':[200,361], 'Jowar (sorghum) flour':[130,349],
  'Ragi (finger millet) flour':[120,328], 'Maize flour (makki)':[120,355], 'Bhajani flour (multigrain)':[120,350],
  'Handvo flour mix':[150,350],
  'Rice flour (akki roti)':[125,360], 'Rice flour (appam)':[125,360], 'Rice flour (idiyappam)':[125,360],
  'Rice flour (pitha)':[125,360], 'Rice flour (puttu)':[125,360], 'Rice flour coating':[125,360],
  'Toor dal':[200,335], 'Moong dal':[200,348], 'Urad dal':[200,345], 'Chana dal':[200,360], 'Mixed dals':[200,345],
  'Mixed lentils (adai mix)':[200,345], 'Whole green moong':[200,347], 'Whole black lentils (urad)':[200,341],
  'Rajma (kidney beans)':[190,346], 'Kabuli chana (chickpeas)':[200,364], 'Black chickpeas (kala chana)':[200,360],
  'Dried yellow peas':[200,340], 'Sprouted moth beans (matki)':[150,120],
  'Dosa batter mix':[240,125], 'Set dosa batter':[240,125],   // fermented wet batter, not dry mix
  'Sev (besan)':[60,500],                                      // deep-fried besan noodles

  // ---- cups: dairy, coconut, liquids, veg ----
  'Curd':[245,60], 'Milk':[245,62],
  // references range ~354 (USDA coconut meat) to ~444 (IFCT mature kernel); the midpoint is used
  'Coconut':[80,400], 'Coconut milk':[240,180],
  'Chicken stock':[240,5], 'Tomato puree':[250,38], 'Onion tomato masala':[240,90],
  'Mixed vegetables':[150,50], 'Green peas':[145,81], 'Cabbage':[90,25], 'Bottle gourd (lauki)':[130,15],
  'Banana flower':[100,25], 'Fenugreek leaves (methi)':[30,49], 'Coriander leaves':[16,23], 'Salad greens':[40,15],
  'Sorrel leaves (gongura)':[60,22], 'Sugar':[200,400],

  // ---- tablespoons: fats, nuts, seeds, pastes, masalas ----
  'Ghee':[13.5,900], 'Butter':[14,717], 'Mustard oil':[13.5,884], 'Olive oil':[13.5,884], 'Mayonnaise':[14,680],
  'Fresh cream':[15,290], 'Cashews':[9,553], 'Peanuts':[9,567], 'Walnuts':[7.5,654], 'Sesame seeds':[9,573],
  'Poppy seeds (posto)':[8.5,525], 'Cornflour':[8,381], 'Jaggery':[15,383], 'Tamarind':[15,239], 'Soy sauce':[16,53],
  'Ginger':[6,80], 'Ginger garlic paste':[15,90],
  'Biryani masala':[6,300], 'Bisi bele bath powder':[7,300], 'Chettinad masala':[6,300], 'Chole masala':[6,300],
  'Kashmiri chilli powder':[6,282], 'Kolhapuri masala':[7,300], 'Malvani masala':[7,300], 'Misal masala':[7,300],
  'Pav bhaji masala':[6,300], 'Rasam powder':[6,300], 'Recheado masala':[15,150], 'Sambar powder':[7,300],
  'Spice masala':[6,300], 'Vangi bath powder':[7,300],

  // ---- pieces / slices / leaves ----
  'Bread loaf':[30,265], 'Pav (bread rolls)':[40,270], 'Tortilla wrap':[45,300], 'Frozen parotta':[90,330],
  'Chicken sausages':[50,250], 'Eggs':[50,143], 'Papad':[8,330],
  'Onion':[110,40], 'Tomato':[120,18], 'Potatoes':[150,77], 'Brinjal (eggplant)':[150,25], 'Capsicum':[120,20],
  'Cauliflower':[600,25], 'Green chilli':[5,40], 'Garlic cloves':[3,149], 'Lemon':[60,29],
  'Raw banana':[150,89], 'Ripe banana':[120,89], 'Vegetable stock cube':[10,200],
  'Curry leaves':[0.1,108], 'Lettuce':[8,15],

  // ---- grams (1 g per unit) ----
  'Paneer':[1,285], 'Chicken':[1,165], 'Chicken breast':[1,165], 'Chicken curry cut':[1,115], 'Chicken pieces':[1,120],
  'Minced chicken keema':[1,143], 'Minced mutton keema':[1,230], 'Mutton curry cut':[1,140],   // curry cuts are bone-in
  'Fish fillet':[1,120], 'Fish (rohu)':[1,90], 'Prawns':[1,90],
  'Spinach':[1,23], 'Mustard greens (sarson)':[1,27], 'Lotus stem (nadru)':[1,74], "Lady's finger (okra)":[1,33],
  'Tapioca (kappa)':[1,160],

  // ---- snacks, street food & sweets ----
  'Puffed rice (murmura)':[15,390], 'Carrot':[110,41], 'Khoya (mawa)':[1,320], 'Colocasia leaves (arbi)':[1,56],
  'Rice flour (modak)':[125,360], 'Rice flour (murukku)':[125,360], 'Vermicelli (semiya)':[80,355], 'Apple':[180,52],
  'Pomegranate seeds':[150,83], 'Sweet corn kernels':[150,86], 'Makhana (fox nuts)':[30,347],
  'Roasted chana (bhuna)':[170,372], 'Dates (pitted)':[150,277],
};

// ------------------------------------------------------------------
// PORTION CAPS (quantities are for 2 people).
// The first draft of the recipe data was far too generous — e.g. 1.5 cups raw
// rice (~140 g/person) plus 1 cup raw dal (~100 g/person) in ONE meal, when the
// ICMR-NIN "My Plate for the Day" (2024, for 2,000 kcal) allows roughly 250 g of
// raw cereals/millets and 85 g of pulses+eggs+meat for the whole DAY. Those
// numbers also made calorie estimates absurd (median ~750 kcal per serving).
// These caps spread the daily guideline over main meals with some allowance for a
// bigger lunch or dinner. portionIssues() is what tests use to keep every dish —
// including ones you add later — inside them.
// ------------------------------------------------------------------
const RICE_NAMES   = new Set(['Basmati rice','Raw rice','Idli rice','Dosa rice']);
const RICE_FLOURS  = new Set(['Rice flour (akki roti)','Rice flour (appam)','Rice flour (idiyappam)','Rice flour (pitha)','Rice flour (puttu)','Rice flour (modak)','Rice flour (murukku)']);
const WHEAT_FLOURS = new Set(['Whole wheat atta','Maida flour','Naan flour mix','Bajra (pearl millet) flour','Jowar (sorghum) flour','Maize flour (makki)','Bhajani flour (multigrain)','Ragi (finger millet) flour']);
const PULSE_NAMES  = new Set(['Toor dal','Moong dal','Urad dal','Chana dal','Mixed dals','Mixed lentils (adai mix)','Whole green moong','Whole black lentils (urad)','Rajma (kidney beans)','Kabuli chana (chickpeas)','Black chickpeas (kala chana)','Dried yellow peas']);
const ONE_POT_RE   = /\b(Biryani|Pulao|Khichdi|Khichuri|Bisi Bele|Bath|Fried Rice|Lemon Rice|Tomato Rice|Puliyodarai|Thengai Sadam)\b/i;
const FLAT_CAPS = {
  'Besan (gram flour)':1.25, 'Rava (semolina)':0.75, 'Poha (flattened rice)':1.25, 'Broken wheat daliya':1, 'Rolled oats':0.75,
  'Sabudana (sago)':0.75, 'Sattu':1, 'Bajra (pearl millet) grains':0.75, 'Sugar':0.5, 'Potatoes':3, 'Tapioca (kappa)':400,
  'Paneer':150, 'Chicken curry cut':300, 'Chicken':250, 'Chicken breast':250, 'Chicken pieces':250,
  'Minced mutton keema':250, 'Minced chicken keema':250, 'Mutton curry cut':350, 'Fish fillet':300, 'Fish (rohu)':300, 'Prawns':250,
};
// Returns the maximum quantity (in the ingredient's own unit, for 2 people) or null if uncapped.
function portionCap(dish, ingredientName){
  const breakfast = dish.meal === 'breakfast' || dish.meal === 'snack';
  if(RICE_NAMES.has(ingredientName))   return breakfast ? 0.75 : (ONE_POT_RE.test(dish.name) ? 1.25 : 1);
  if(RICE_FLOURS.has(ingredientName))  return 1.25;
  if(WHEAT_FLOURS.has(ingredientName)) return breakfast ? 1.25 : 1.5;
  if(PULSE_NAMES.has(ingredientName))  return 0.5;
  return (ingredientName in FLAT_CAPS) ? FLAT_CAPS[ingredientName] : null;
}
function portionIssues(dish){
  if(dish.readymade) return [];
  return dish.ingredients
    .map(i => ({ ingredient: i.name, qty: i.qty, cap: portionCap(dish, i.name) }))
    .filter(x => x.cap !== null && x.qty > x.cap + 1e-9);
}

// ------------------------------------------------------------------
// Cooking-fat allowance. Typical TOTAL added fat per serving by method;
// whatever the ingredient list already contains is subtracted first.
// ------------------------------------------------------------------
const FAT_KCAL_BY_METHOD = { none: 0, light: 40, curry: 80, shallow: 110, deep: 180 };
// A snack's frying/tempering is smaller than a meal's (a couple of vadas, not a plate of pooris).
const SNACK_FAT_SCALE = 0.6;
const LISTED_FATS = new Set(['Ghee', 'Butter', 'Mustard oil', 'Olive oil']);

// First matching rule wins; anything unmatched is 'light' (a tadka / light sauté).
const METHOD_RULES = [
  ['deep',    /\b(Poori|Puri|Bhature|Kachori|Vada|Bajji|Pakora|Samosa|Luchi|Kochuri|Bedmi|Buns|Punugulu|Bonda|Fafda|Murukku|Cutlet|Fritter|65)\b/i],
  ['none',    /\b(Salad|Soup|Sandwich|Oats|Cereal|Dahi|Curd Rice|Idli|Dhokla|Khaman|Muthiya|Sannas|Puttu|Pakhala|Boiled|Chura|Chirer|Sheera|Pongal|Kesari)\b/i],
  ['shallow', /\b(Paratha|Parotta|Chilla|Dosa|Uttapam|Adai|Pesarattu|Akki Roti|Thalipeeth|Tikki|Fry|Roll|Omelette|Bhurji|Kothu|Fried Rice|Sukka|Roast|Thepla|Wrap|Toast|Pitha|Handvo|Paniyaram|Litti|Siddu)\b/i],
  ['curry',   /\b(Curry|Masala|Korma|Jhol|Saag|Sabzi|Shaak|Bhaji|Sagu|Kurma|Stew|Dalna|Kosha|Kalia|Pyaza|Josh|Maas|Mangsho|Mangxo|Tenga|Besara|Pulusu|Madra|Yakhni|Dum|Kofta|Dal|Sambar|Rasam|Kootu|Avial|Bharta|Chana|Rajma|Kadhi|Matar|Gobi|Posto|Ghonto|Dalma|Santula|Tarkari|Chokha|Misal|Usal|Pithla|Zunka|Bharli|Kadai|Makhani|Biryani|Cafreal|Malaikari|Shukto|Vangi|Gatte|Lasaniya|Kurma|Ghee Roast|Xacuti)\b/i],
];
// Exceptions where the name rules above get it wrong (reviewed by hand against the full list).
const METHOD_OVERRIDES = {
  // name words that fooled the rules above (found by reading the full assignment list)
  'Egg Curry & Roti':'curry', 'Vegetable Fried Rice':'shallow', 'Boiled Egg Salad':'none',
  'Amritsari Fish Fry & Salad':'shallow',      // "Salad" matched first, but it's fried fish
  'Vegetable Manchurian & Rice':'deep',        // the balls are deep-fried
  'Dal Pitha':'light',                         // steamed dumplings, only a tempering
  'Ven Pongal':'curry', 'Chole Kulche':'curry', 'Khichuri & Begun Bhaja':'curry',   // ghee / oil-rich, not listed
  'Butter Chicken & Naan':'curry', 'Palak Paneer & Roti':'curry', 'Shahi Paneer & Roti':'curry',
  'Chettinad Chicken & Rice':'curry', 'Kheema Pav':'curry', 'Chicken Kolhapuri & Bhakri':'curry',
  'Champaran Mutton & Rice':'curry', 'Gongura Chicken & Rice':'curry',
  // "steamed / no-oil" by name, but each has an oil tempering (tadka) or tempered side
  'Idli & Sambar':'light', 'Rava Idli':'light', 'Curd Rice':'light', 'Puttu & Kadala Curry':'light',
  'Dhokla (Khaman)':'light', 'Muthiya (Steamed Dumplings)':'light', 'Chirer Pulao':'light', 'Masala Oats':'light',
  // ---- snacks: names whose frying style the rules can't see
  'Kanda Bhaji':'deep', 'Dahi Bhalla':'deep', 'Aloor Chop':'deep', 'Piyaji & Begun Bhaja':'deep', 'Dahi Bara Aloo Dum':'deep',
  'Goli Baje (Mangaluru Bajji)':'deep', 'Pazham Pori':'deep', 'Jalebi':'deep', 'Ghevar':'deep',
  'Kothimbir Vadi':'shallow', 'Meen Varuthathu (Kerala Fish Fry)':'shallow', 'Veg Cutlet':'shallow', 'Gulab Jamun':'shallow',
  'Malpua':'shallow', 'Unniyappam':'shallow', 'Ariselu':'shallow', 'Double Ka Meetha':'shallow', 'Pati Shapta':'shallow', 'Thekua':'shallow',
  // "Puri" in the name means fried bread in a meal, but pani puri / phuchka are a few tiny puris, and bhel is just puffed rice
  'Bhel Puri':'none', 'Pani Puri':'light', 'Phuchka':'light', 'Veg Momos':'none', 'Khandvi':'light', 'Patra':'light',
  'Chana Sundal':'light', 'Chura Matar':'light',   // "Chana" / "Chura" in the name misled the rules; both have a tempering
  'Fruit Chaat':'none', 'Sprouts Chaat':'none', 'Peanut Chaat':'none', 'Roasted Chana Chaat':'none', 'Roasted Makhana':'none',
};

function cookingMethod(dish){
  if(METHOD_OVERRIDES[dish.name]) return METHOD_OVERRIDES[dish.name];
  // Sweets list their fat (ghee) explicitly, so they default to "no ADDED fat" unless overridden (fried ones are).
  if(dish.kind === 'sweet') return 'none';
  for(const [method, re] of METHOD_RULES){ if(re.test(dish.name)) return method; }
  return 'light';
}

// "Light meals only" ceilings (estimated kcal per serving). They are meal-specific because a
// 400 kcal breakfast is heavy while a 400 kcal dinner is light; each leaves 12+ dishes to choose from.
const LIGHT_LIMIT = { breakfast: 350, lunch: 500, dinner: 500, snack: 250 };

// Fixed "typical pack" figure per serving for ready-made products (not computed).
const READYMADE_KCAL = { breakfast: 220, lunch: 350, dinner: 300, snack: 150 };

function round5(n){ return Math.round(n / 5) * 5; }

// Returns { total, fromIngredients, fat, method } kcal per serving, or null if an
// ingredient has no density entry (callers/tests treat that as a data error).
function estimateDish(dish){
  if(dish.readymade){
    const k = READYMADE_KCAL[dish.meal] || 300;
    return { total: k, fromIngredients: k, fat: 0, method: 'readymade' };
  }
  let ingKcal = 0, listedFat = 0;
  for(const i of dish.ingredients){
    const n = INGREDIENT_NUTRITION[i.name];
    if(!n) return null;
    const kcal = i.qty * n[0] * n[1] / 100;
    ingKcal += kcal;
    if(LISTED_FATS.has(i.name)) listedFat += kcal;
  }
  const method = dish.method || cookingMethod(dish);
  const perServingIng = ingKcal / BASE_SERVINGS;
  const fatTarget = FAT_KCAL_BY_METHOD[method] * (dish.meal === 'snack' ? SNACK_FAT_SCALE : 1);
  const fat = Math.max(0, fatTarget - listedFat / BASE_SERVINGS);
  return {
    total: round5(perServingIng + fat),
    fromIngredients: round5(perServingIng),
    fat: round5(fat),
    method,
  };
}

function applyNutrition(dish){
  const e = estimateDish(dish);
  if(!e) return dish;                       // unknown ingredient: leave as-is (a test fails on this)
  dish.method = e.method;
  dish.calories = e.total;
  dish.kcalIng = e.fromIngredients;
  dish.kcalFat = e.fat;
  return dish;
}

// Compute for the whole menu once, at load.
DISHES.forEach(applyNutrition);

// A dish restored from an old saved plan / backup carries whatever numbers and
// tags existed when it was saved. Swap in the current menu entry of the same
// name so estimates, cuisine and ingredients are always up to date.
function refreshDish(d){
  if(!d) return d;
  return DISHES.find(x => x.name === d.name) || d;
}
function refreshWeeks(weeks){
  return weeks.map(week => week.map(day => {
    const out = Object.assign({}, day);
    ['breakfast','lunch','snack','dinner'].forEach(m => { if(day[m]) out[m] = refreshDish(day[m]); });
    return out;
  }));
}
