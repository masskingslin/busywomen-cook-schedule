// ============================================================
// BUSYWOMEN COOK SCHEDULE — DATA
// effort: 1 = easy/quick, 2 = moderate, 3 = weekend style
// ingredients: quantities are for a 2-person base serving;
// the grocery aggregator scales these by the portion selector.
// ============================================================

const CONFIG = {
  amazonTag: "kingcloud-21",
  amazonDomain: "amazon.in"
};

const DAY_NAMES = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const CAT_LABEL = { "veg":"Veg", "non-veg":"Non-veg", "south-indian":"South Indian" };
const PEPPER = { 1:"🌶", 2:"🌶🌶", 3:"🌶🌶🌶" };

const DISHES = [
  // ---------------- BREAKFAST — VEG ----------------
  {name:"Poha", meal:"breakfast", category:"veg", effort:1, time:15, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Poha (flattened rice)", qty:1.25, unit:"cup"},{name:"Peanuts", qty:2, unit:"tbsp"},{name:"Curry leaves", qty:8, unit:"leaves"}]},
  {name:"Vegetable Upma", meal:"breakfast", category:"veg", effort:1, time:20, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Rava (semolina)", qty:0.75, unit:"cup"},{name:"Mixed vegetables", qty:1, unit:"cup"},{name:"Mustard seeds", qty:0.5, unit:"tsp"}]},
  {name:"Besan Chilla", meal:"breakfast", category:"veg", effort:1, time:15, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Besan (gram flour)", qty:1, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Stuffed Aloo Paratha", meal:"breakfast", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Potatoes", qty:3, unit:"pcs"},{name:"Ghee", qty:2, unit:"tbsp"}]},
  {name:"Vegetable Daliya", meal:"breakfast", category:"veg", effort:1, time:20, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Broken wheat daliya", qty:1, unit:"cup"},{name:"Mixed vegetables", qty:1, unit:"cup"},{name:"Cumin seeds", qty:0.5, unit:"tsp"}]},
  {name:"Moong Dal Chilla", meal:"breakfast", category:"veg", effort:2, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Moong dal", qty:0.5, unit:"cup"},{name:"Ginger", qty:1, unit:"tbsp"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Vegetable Sandwich", meal:"breakfast", category:"veg", effort:1, time:10, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Bread loaf", qty:6, unit:"slices"},{name:"Mixed vegetables", qty:1, unit:"cup"},{name:"Butter", qty:2, unit:"tbsp"}]},

  // ---------------- BREAKFAST — NON-VEG ----------------
  {name:"Egg Bhurji", meal:"breakfast", category:"non-veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Eggs", qty:4, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"}]},
  {name:"Omelette & Toast", meal:"breakfast", category:"non-veg", effort:1, time:10, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Eggs", qty:3, unit:"pcs"},{name:"Bread loaf", qty:4, unit:"slices"},{name:"Butter", qty:1, unit:"tbsp"}]},
  {name:"Chicken Sausage Wrap", meal:"breakfast", category:"non-veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Chicken sausages", qty:4, unit:"pcs"},{name:"Tortilla wrap", qty:2, unit:"pcs"},{name:"Lettuce", qty:4, unit:"leaves"}]},
  {name:"Egg Paratha", meal:"breakfast", category:"non-veg", effort:2, time:25, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Eggs", qty:3, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Keema Paratha", meal:"breakfast", category:"non-veg", effort:3, time:40, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Minced mutton keema", qty:250, unit:"g"},{name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Ginger garlic paste", qty:1, unit:"tbsp"}]},
  {name:"Boiled Egg Salad", meal:"breakfast", category:"non-veg", effort:1, time:10, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Eggs", qty:4, unit:"pcs"},{name:"Lettuce", qty:6, unit:"leaves"},{name:"Black pepper", qty:0.5, unit:"tsp"}]},
  {name:"Chicken Sandwich", meal:"breakfast", category:"non-veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Chicken breast", qty:200, unit:"g"},{name:"Bread loaf", qty:6, unit:"slices"},{name:"Mayonnaise", qty:2, unit:"tbsp"}]},

  // ---------------- BREAKFAST — SOUTH INDIAN ----------------
  {name:"Idli & Sambar", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Idli rice", qty:0.75, unit:"cup"},{name:"Urad dal", qty:0.25, unit:"cup"},{name:"Toor dal", qty:0.5, unit:"cup"}]},
  {name:"Plain Dosa", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Dosa rice", qty:0.75, unit:"cup"},{name:"Urad dal", qty:0.25, unit:"cup"},{name:"Fenugreek seeds", qty:0.5, unit:"tsp"}]},
  {name:"Masala Dosa", meal:"breakfast", category:"south-indian", effort:3, time:35, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Dosa batter mix", qty:2, unit:"cup"},{name:"Potatoes", qty:3, unit:"pcs"},{name:"Mustard seeds", qty:0.5, unit:"tsp"}]},
  {name:"Uttapam", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Dosa batter mix", qty:2, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"}]},
  {name:"Ven Pongal", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Raw rice", qty:0.75, unit:"cup"},{name:"Moong dal", qty:0.5, unit:"cup"},{name:"Black pepper", qty:1, unit:"tsp"}]},
  {name:"Rava Idli", meal:"breakfast", category:"south-indian", effort:1, time:20, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Rava (semolina)", qty:0.75, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Mustard seeds", qty:0.5, unit:"tsp"}]},
  {name:"Medu Vada", meal:"breakfast", category:"south-indian", effort:3, time:40, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Urad dal", qty:0.5, unit:"cup"},{name:"Black pepper", qty:1, unit:"tsp"},{name:"Curry leaves", qty:8, unit:"leaves"}]},

  // ---------------- LUNCH — VEG ----------------
  {name:"Dal Tadka & Rice", meal:"lunch", category:"veg", effort:1, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Toor dal", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"},{name:"Cumin seeds", qty:0.5, unit:"tsp"}]},
  {name:"Mixed Veg Curry & Roti", meal:"lunch", category:"veg", effort:2, time:35, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Mixed vegetables", qty:3, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Garam masala", qty:1, unit:"tsp"}]},
  {name:"Rajma Chawal", meal:"lunch", category:"veg", effort:2, time:40, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Rajma (kidney beans)", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"}]},
  {name:"Chole Bhature", meal:"lunch", category:"veg", effort:3, time:50, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Kabuli chana (chickpeas)", qty:0.5, unit:"cup"},{name:"Maida flour", qty:1.5, unit:"cup"},{name:"Chole masala", qty:1, unit:"tbsp"}]},
  {name:"Paneer Butter Masala & Roti", meal:"lunch", category:"veg", effort:2, time:35, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Tomato puree", qty:1, unit:"cup"},{name:"Fresh cream", qty:3, unit:"tbsp"}]},
  {name:"Vegetable Pulao", meal:"lunch", category:"veg", effort:2, time:30, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Whole garam masala", qty:1, unit:"tsp"}]},
  {name:"Kadhi Chawal", meal:"lunch", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"}]},

  // ---------------- LUNCH — NON-VEG ----------------
  {name:"Chicken Curry & Rice", meal:"lunch", category:"non-veg", effort:2, time:40, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Onion", qty:2, unit:"pcs"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Egg Curry & Roti", meal:"lunch", category:"non-veg", effort:1, time:25, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Eggs", qty:4, unit:"pcs"},{name:"Onion tomato masala", qty:1, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Fish Curry & Rice", meal:"lunch", category:"non-veg", effort:2, time:35, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Mutton Curry & Rice", meal:"lunch", category:"non-veg", effort:3, time:60, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Mutton curry cut", qty:350, unit:"g"},{name:"Onion", qty:2, unit:"pcs"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Chicken Biryani", meal:"lunch", category:"non-veg", effort:3, time:55, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Chicken curry cut", qty:300, unit:"g"},{name:"Biryani masala", qty:2, unit:"tbsp"}]},
  {name:"Butter Chicken & Naan", meal:"lunch", category:"non-veg", effort:3, time:50, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Chicken", qty:250, unit:"g"},{name:"Butter", qty:3, unit:"tbsp"},{name:"Naan flour mix", qty:1.5, unit:"cup"}]},
  {name:"Prawn Masala & Rice", meal:"lunch", category:"non-veg", effort:2, time:35, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Prawns", qty:250, unit:"g"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"}]},

  // ---------------- LUNCH — SOUTH INDIAN ----------------
  {name:"Sambar Rice", meal:"lunch", category:"south-indian", effort:1, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Toor dal", qty:0.5, unit:"cup"},{name:"Sambar powder", qty:1, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Rasam Rice", meal:"lunch", category:"south-indian", effort:1, time:20, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Rasam powder", qty:1, unit:"tbsp"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Curd Rice", meal:"lunch", category:"south-indian", effort:1, time:10, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Raw rice", qty:1, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Mustard seeds", qty:0.5, unit:"tsp"}]},
  {name:"Bisi Bele Bath", meal:"lunch", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Raw rice", qty:1, unit:"cup"},{name:"Toor dal", qty:0.5, unit:"cup"},{name:"Bisi bele bath powder", qty:2, unit:"tbsp"}]},
  {name:"Lemon Rice", meal:"lunch", category:"south-indian", effort:1, time:20, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Raw rice", qty:1.25, unit:"cup"},{name:"Lemon", qty:2, unit:"pcs"},{name:"Peanuts", qty:2, unit:"tbsp"}]},
  {name:"Vegetable Kootu & Rice", meal:"lunch", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Toor dal", qty:0.5, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Chettinad Chicken & Rice", meal:"lunch", category:"south-indian", effort:3, time:50, region:"south", cuisine:"Chettinad", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Chettinad masala", qty:2, unit:"tbsp"},{name:"Basmati rice", qty:1, unit:"cup"}]},

  // ---------------- DINNER — VEG ----------------
  {name:"Vegetable Soup & Bread", meal:"dinner", category:"veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Bread loaf", qty:4, unit:"slices"},{name:"Vegetable stock cube", qty:1, unit:"pcs"}]},
  {name:"Palak Paneer & Roti", meal:"dinner", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Spinach", qty:300, unit:"g"},{name:"Paneer", qty:150, unit:"g"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Vegetable Khichdi", meal:"dinner", category:"veg", effort:1, time:25, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Moong dal", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"},{name:"Mixed vegetables", qty:1, unit:"cup"}]},
  {name:"Baingan Bharta & Roti", meal:"dinner", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Brinjal (eggplant)", qty:2, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Stuffed Capsicum", meal:"dinner", category:"veg", effort:3, time:40, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Capsicum", qty:4, unit:"pcs"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Spice masala", qty:1, unit:"tbsp"}]},
  {name:"Mixed Dal & Roti", meal:"dinner", category:"veg", effort:1, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Mixed dals", qty:0.5, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Vegetable Fried Rice", meal:"dinner", category:"veg", effort:2, time:25, region:"pan", cuisine:"Indo-Chinese", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Mixed vegetables", qty:1.5, unit:"cup"},{name:"Soy sauce", qty:1, unit:"tbsp"}]},

  // ---------------- DINNER — NON-VEG ----------------
  {name:"Grilled Chicken & Salad", meal:"dinner", category:"non-veg", effort:2, time:30, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Chicken breast", qty:250, unit:"g"},{name:"Salad greens", qty:2, unit:"cup"},{name:"Olive oil", qty:1, unit:"tbsp"}]},
  {name:"Egg Fried Rice", meal:"dinner", category:"non-veg", effort:1, time:20, region:"pan", cuisine:"Indo-Chinese", ingredients:[
    {name:"Eggs", qty:3, unit:"pcs"},{name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Soy sauce", qty:1, unit:"tbsp"}]},
  {name:"Chicken Stew & Appam", meal:"dinner", category:"non-veg", effort:3, time:45, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Chicken", qty:250, unit:"g"},{name:"Coconut milk", qty:1, unit:"cup"},{name:"Rice flour (appam)", qty:1, unit:"cup"}]},
  {name:"Fish Fry & Rice", meal:"dinner", category:"non-veg", effort:2, time:30, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Rice flour coating", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Chicken Soup", meal:"dinner", category:"non-veg", effort:1, time:20, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Chicken stock", qty:3, unit:"cup"},{name:"Chicken pieces", qty:200, unit:"g"},{name:"Black pepper", qty:0.5, unit:"tsp"}]},
  {name:"Mutton Stew", meal:"dinner", category:"non-veg", effort:3, time:50, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Mutton curry cut", qty:350, unit:"g"},{name:"Coconut milk", qty:1, unit:"cup"},{name:"Potatoes", qty:2, unit:"pcs"}]},
  {name:"Prawn Fried Rice", meal:"dinner", category:"non-veg", effort:2, time:30, region:"pan", cuisine:"Indo-Chinese", ingredients:[
    {name:"Prawns", qty:250, unit:"g"},{name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Soy sauce", qty:1, unit:"tbsp"}]},

  // ---------------- DINNER — SOUTH INDIAN ----------------
  {name:"Dosa & Coconut Chutney", meal:"dinner", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Dosa batter mix", qty:2, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Idiyappam & Veg Curry", meal:"dinner", category:"south-indian", effort:3, time:40, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Rice flour (idiyappam)", qty:1.25, unit:"cup"},{name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Coconut milk", qty:1, unit:"cup"}]},
  {name:"Adai & Chutney", meal:"dinner", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Mixed lentils (adai mix)", qty:0.5, unit:"cup"},{name:"Raw rice", qty:0.5, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"}]},
  {name:"Vegetable Stew & Appam", meal:"dinner", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Coconut milk", qty:1, unit:"cup"},{name:"Rice flour (appam)", qty:1, unit:"cup"}]},
  {name:"Rava Upma", meal:"dinner", category:"south-indian", effort:1, time:20, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Rava (semolina)", qty:0.75, unit:"cup"},{name:"Mustard seeds", qty:0.5, unit:"tsp"},{name:"Curry leaves", qty:8, unit:"leaves"}]},
  {name:"Curd Vada", meal:"dinner", category:"south-indian", effort:3, time:40, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Urad dal", qty:0.5, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Mustard seeds", qty:0.5, unit:"tsp"}]},
  {name:"Vegetable Uttapam", meal:"dinner", category:"south-indian", effort:1, time:20, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Dosa batter mix", qty:2, unit:"cup"},{name:"Mixed vegetables", qty:1, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},

  // ---------------- NEW ADDITIONS — BREAKFAST ----------------
  {name:"Methi Thepla", meal:"breakfast", category:"veg", effort:2, time:25, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Fenugreek leaves (methi)", qty:1, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"}]},
  {name:"Vegetable Dalia Khichdi", meal:"breakfast", category:"veg", effort:1, time:20, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Broken wheat daliya", qty:1, unit:"cup"},{name:"Moong dal", qty:0.5, unit:"cup"},{name:"Mixed vegetables", qty:1, unit:"cup"}]},
  {name:"Masala Oats", meal:"breakfast", category:"veg", effort:1, time:12, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Rolled oats", qty:0.75, unit:"cup"},{name:"Mixed vegetables", qty:0.75, unit:"cup"},{name:"Curry leaves", qty:6, unit:"leaves"}]},
  {name:"Paneer Bhurji Toast", meal:"breakfast", category:"veg", effort:2, time:18, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Bread loaf", qty:4, unit:"slices"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Chicken Keema Toast", meal:"breakfast", category:"non-veg", effort:2, time:22, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Minced chicken keema", qty:250, unit:"g"},{name:"Bread loaf", qty:4, unit:"slices"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Masala Omelette Wrap", meal:"breakfast", category:"non-veg", effort:1, time:12, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Eggs", qty:3, unit:"pcs"},{name:"Tortilla wrap", qty:2, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Set Dosa", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Set dosa batter", qty:2, unit:"cup"},{name:"Curd", qty:0.25, unit:"cup"},{name:"Eno fruit salt", qty:0.5, unit:"tsp"}]},
  {name:"Kesari Bath & Upma (Chow Chow Bath)", meal:"breakfast", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Rava (semolina)", qty:0.75, unit:"cup"},{name:"Sugar", qty:0.5, unit:"cup"},{name:"Ghee", qty:3, unit:"tbsp"}]},

  // ---------------- NEW ADDITIONS — LUNCH ----------------
  {name:"Palak Dal & Rice", meal:"lunch", category:"veg", effort:2, time:30, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Spinach", qty:250, unit:"g"},{name:"Toor dal", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Aloo Gobi & Roti", meal:"lunch", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Cauliflower", qty:1, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Chana Masala & Rice", meal:"lunch", category:"veg", effort:2, time:35, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Kabuli chana (chickpeas)", qty:0.5, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Malai Kofta & Roti", meal:"lunch", category:"veg", effort:3, time:45, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Fresh cream", qty:3, unit:"tbsp"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Egg Biryani", meal:"lunch", category:"non-veg", effort:2, time:40, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Eggs", qty:5, unit:"pcs"},{name:"Biryani masala", qty:2, unit:"tbsp"}]},
  {name:"Mutton Biryani", meal:"lunch", category:"non-veg", effort:3, time:70, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Mutton curry cut", qty:350, unit:"g"},{name:"Biryani masala", qty:2, unit:"tbsp"}]},
  {name:"Ragi Mudde & Sambar", meal:"lunch", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Ragi (finger millet) flour", qty:1.5, unit:"cup"},{name:"Toor dal", qty:0.5, unit:"cup"},{name:"Sambar powder", qty:1, unit:"tbsp"}]},
  {name:"Avial & Rice", meal:"lunch", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Mixed vegetables", qty:3, unit:"cup"},{name:"Coconut", qty:0.75, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"}]},

  // ---------------- NEW ADDITIONS — DINNER ----------------
  {name:"Methi Malai Matar & Roti", meal:"dinner", category:"veg", effort:2, time:30, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Fenugreek leaves (methi)", qty:1, unit:"cup"},{name:"Green peas", qty:1, unit:"cup"},{name:"Fresh cream", qty:2, unit:"tbsp"}]},
  {name:"Vegetable Manchurian & Rice", meal:"dinner", category:"veg", effort:3, time:40, region:"pan", cuisine:"Indo-Chinese", ingredients:[
    {name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Cornflour", qty:3, unit:"tbsp"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Moong Dal Khichdi & Kadhi", meal:"dinner", category:"veg", effort:1, time:25, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Moong dal", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"},{name:"Curd", qty:1, unit:"cup"}]},
  {name:"Paneer Tikka Masala & Roti", meal:"dinner", category:"veg", effort:2, time:35, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Tomato puree", qty:1, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Tandoori Chicken & Salad", meal:"dinner", category:"non-veg", effort:3, time:40, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Salad greens", qty:2, unit:"cup"}]},
  {name:"Egg Curry & Rice", meal:"dinner", category:"non-veg", effort:1, time:25, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Eggs", qty:4, unit:"pcs"},{name:"Onion tomato masala", qty:1, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Chettinad Fish Curry & Rice", meal:"dinner", category:"south-indian", effort:3, time:40, region:"south", cuisine:"Chettinad", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Chettinad masala", qty:2, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Thengai Sadam (Coconut Rice)", meal:"dinner", category:"south-indian", effort:1, time:20, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Raw rice", qty:1.25, unit:"cup"},{name:"Coconut", qty:0.75, unit:"cup"},{name:"Mustard seeds", qty:0.5, unit:"tsp"}]},

  // ---------------- REGIONAL EXPANSION: West / East & North-East / North / South ----------------
  // Home-style approximations inspired by each region's everyday cooking — quantities are for 2 people
  // and calories use the same estimate formula as every other dish. Not authoritative recipes.
  {name:"Dhokla (Khaman)", meal:"breakfast", category:"veg", effort:2, time:30, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Besan (gram flour)", qty:1.25, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Eno fruit salt", qty:1, unit:"tsp"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Mustard seeds", qty:1, unit:"tsp"}]},
  {name:"Thalipeeth", meal:"breakfast", category:"veg", effort:2, time:30, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Bhajani flour (multigrain)", qty:1.25, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Curd", qty:0.25, unit:"cup"}]},
  {name:"Sabudana Khichdi", meal:"breakfast", category:"veg", effort:2, time:25, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Sabudana (sago)", qty:0.75, unit:"cup"},{name:"Peanuts", qty:3, unit:"tbsp"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Cumin seeds", qty:1, unit:"tsp"}]},
  {name:"Misal Pav", meal:"breakfast", category:"veg", effort:3, time:40, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Sprouted moth beans (matki)", qty:1.5, unit:"cup"},{name:"Pav (bread rolls)", qty:4, unit:"pcs"},{name:"Onion", qty:2, unit:"pcs"},{name:"Misal masala", qty:2, unit:"tbsp"}]},
  {name:"Handvo", meal:"breakfast", category:"veg", effort:3, time:45, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Handvo flour mix", qty:2, unit:"cup"},{name:"Bottle gourd (lauki)", qty:1, unit:"cup"},{name:"Mustard seeds", qty:1, unit:"tsp"},{name:"Sesame seeds", qty:1, unit:"tbsp"}]},
  {name:"Muthiya (Steamed Dumplings)", meal:"breakfast", category:"veg", effort:2, time:30, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Whole wheat atta", qty:1, unit:"cup"},{name:"Bottle gourd (lauki)", qty:1.5, unit:"cup"},{name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Sesame seeds", qty:1, unit:"tbsp"}]},
  {name:"Bajra Roti & Lasun Chutney", meal:"breakfast", category:"veg", effort:2, time:30, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Bajra (pearl millet) flour", qty:1.25, unit:"cup"},{name:"Garlic cloves", qty:6, unit:"pcs"},{name:"Ghee", qty:2, unit:"tbsp"},{name:"Red chilli powder", qty:1, unit:"tsp"}]},
  {name:"Pyaaz Kachori", meal:"breakfast", category:"veg", effort:3, time:45, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Maida flour", qty:1.25, unit:"cup"},{name:"Onion", qty:3, unit:"pcs"},{name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Fennel seeds", qty:1, unit:"tsp"}]},
  {name:"Rava Sheera", meal:"breakfast", category:"veg", effort:1, time:20, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Rava (semolina)", qty:0.75, unit:"cup"},{name:"Ghee", qty:3, unit:"tbsp"},{name:"Sugar", qty:0.5, unit:"cup"},{name:"Milk", qty:2, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Kheema Pav", meal:"breakfast", category:"non-veg", effort:2, time:30, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Minced mutton keema", qty:250, unit:"g"},{name:"Pav (bread rolls)", qty:4, unit:"pcs"},{name:"Onion", qty:2, unit:"pcs"},{name:"Green peas", qty:0.5, unit:"cup"}]},
  {name:"Egg Bhurji Pav", meal:"breakfast", category:"non-veg", effort:1, time:15, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Eggs", qty:3, unit:"pcs"},{name:"Pav (bread rolls)", qty:4, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Pav bhaji masala", qty:1, unit:"tbsp"}]},
  {name:"Sannas (Goan Steamed Rice Cakes)", meal:"breakfast", category:"veg", effort:2, time:35, region:"west", cuisine:"Goan", ingredients:[
    {name:"Raw rice", qty:0.75, unit:"cup"},{name:"Coconut", qty:0.75, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Instant yeast", qty:1, unit:"tsp"}]},
  {name:"Gujarati Dal, Rice & Shaak", meal:"lunch", category:"veg", effort:2, time:40, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Toor dal", qty:0.5, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"},{name:"Jaggery", qty:1, unit:"tbsp"},{name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Peanuts", qty:2, unit:"tbsp"}]},
  {name:"Undhiyu & Puri", meal:"lunch", category:"veg", effort:3, time:60, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Mixed vegetables", qty:3, unit:"cup"},{name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Sesame seeds", qty:1, unit:"tbsp"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Dal Baati Churma", meal:"lunch", category:"veg", effort:3, time:60, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Mixed dals", qty:0.5, unit:"cup"},{name:"Ghee", qty:4, unit:"tbsp"},{name:"Jaggery", qty:3, unit:"tbsp"}]},
  {name:"Gatte ki Sabzi & Roti", meal:"lunch", category:"veg", effort:2, time:40, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Besan (gram flour)", qty:1.25, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Laal Maas & Roti", meal:"lunch", category:"non-veg", effort:3, time:65, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Mutton curry cut", qty:350, unit:"g"},{name:"Kashmiri chilli powder", qty:1, unit:"tbsp"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Garlic cloves", qty:8, unit:"pcs"}]},
  {name:"Pav Bhaji", meal:"lunch", category:"veg", effort:2, time:35, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Mixed vegetables", qty:3, unit:"cup"},{name:"Potatoes", qty:3, unit:"pcs"},{name:"Pav (bread rolls)", qty:6, unit:"pcs"},{name:"Pav bhaji masala", qty:2, unit:"tbsp"},{name:"Butter", qty:3, unit:"tbsp"}]},
  {name:"Varan Bhaat", meal:"lunch", category:"veg", effort:1, time:25, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Toor dal", qty:0.5, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Zunka Bhakri", meal:"lunch", category:"veg", effort:2, time:30, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Besan (gram flour)", qty:1, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"},{name:"Jowar (sorghum) flour", qty:1.5, unit:"cup"},{name:"Green chilli", qty:3, unit:"pcs"}]},
  {name:"Chicken Kolhapuri & Bhakri", meal:"lunch", category:"non-veg", effort:3, time:50, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Kolhapuri masala", qty:2, unit:"tbsp"},{name:"Jowar (sorghum) flour", qty:1.5, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"}]},
  {name:"Goan Fish Curry & Rice", meal:"lunch", category:"non-veg", effort:2, time:35, region:"west", cuisine:"Goan", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Coconut", qty:0.75, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Kashmiri chilli powder", qty:1, unit:"tbsp"}]},
  {name:"Goan Prawn Curry & Rice", meal:"lunch", category:"non-veg", effort:2, time:35, region:"west", cuisine:"Goan", ingredients:[
    {name:"Prawns", qty:250, unit:"g"},{name:"Coconut", qty:0.75, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Bharli Vangi & Bhakri", meal:"lunch", category:"veg", effort:3, time:45, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Brinjal (eggplant)", qty:6, unit:"pcs"},{name:"Peanuts", qty:3, unit:"tbsp"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Jowar (sorghum) flour", qty:1.5, unit:"cup"}]},
  {name:"Bajra Khichdi", meal:"lunch", category:"veg", effort:1, time:30, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Bajra (pearl millet) grains", qty:0.75, unit:"cup"},{name:"Moong dal", qty:0.5, unit:"cup"},{name:"Ghee", qty:2, unit:"tbsp"}]},
  {name:"Sev Tamatar Sabzi & Roti", meal:"dinner", category:"veg", effort:1, time:25, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Sev (besan)", qty:1, unit:"cup"},{name:"Tomato", qty:4, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Ringan Bateta Shaak & Rotli", meal:"dinner", category:"veg", effort:2, time:30, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Brinjal (eggplant)", qty:3, unit:"pcs"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Peanuts", qty:2, unit:"tbsp"}]},
  {name:"Lasaniya Batata & Bajra Rotla", meal:"dinner", category:"veg", effort:2, time:30, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Garlic cloves", qty:8, unit:"pcs"},{name:"Bajra (pearl millet) flour", qty:1.5, unit:"cup"},{name:"Red chilli powder", qty:1, unit:"tsp"}]},
  {name:"Papad ki Sabzi & Roti", meal:"dinner", category:"veg", effort:1, time:20, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Papad", qty:4, unit:"pcs"},{name:"Curd", qty:0.75, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Besan (gram flour)", qty:0.25, unit:"cup"}]},
  {name:"Besan Gatte Pulao", meal:"dinner", category:"veg", effort:2, time:40, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Besan (gram flour)", qty:1, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Batata Bhaji & Puri", meal:"dinner", category:"veg", effort:2, time:30, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Mustard seeds", qty:1, unit:"tsp"},{name:"Curry leaves", qty:8, unit:"leaves"}]},
  {name:"Usal Pav", meal:"dinner", category:"veg", effort:2, time:30, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Sprouted moth beans (matki)", qty:1.5, unit:"cup"},{name:"Pav (bread rolls)", qty:4, unit:"pcs"},{name:"Onion", qty:2, unit:"pcs"},{name:"Misal masala", qty:1, unit:"tbsp"}]},
  {name:"Pithla Bhakri", meal:"dinner", category:"veg", effort:2, time:25, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Besan (gram flour)", qty:1, unit:"cup"},{name:"Jowar (sorghum) flour", qty:1.5, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"}]},
  {name:"Dal Dhokli", meal:"dinner", category:"veg", effort:2, time:40, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Toor dal", qty:0.5, unit:"cup"},{name:"Jaggery", qty:1, unit:"tbsp"},{name:"Peanuts", qty:2, unit:"tbsp"}]},
  {name:"Malvani Chicken Curry & Rice", meal:"dinner", category:"non-veg", effort:3, time:50, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Coconut", qty:0.75, unit:"cup"},{name:"Malvani masala", qty:2, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Goan Chicken Cafreal & Rice", meal:"dinner", category:"non-veg", effort:2, time:40, region:"west", cuisine:"Goan", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Green chilli", qty:4, unit:"pcs"},{name:"Coriander leaves", qty:1, unit:"cup"},{name:"Garlic cloves", qty:8, unit:"pcs"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Goan Recheado Fish Fry & Rice", meal:"dinner", category:"non-veg", effort:2, time:30, region:"west", cuisine:"Goan", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Recheado masala", qty:2, unit:"tbsp"},{name:"Rice flour coating", qty:0.5, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Luchi & Aloor Dom", meal:"breakfast", category:"veg", effort:3, time:45, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Maida flour", qty:1.25, unit:"cup"},{name:"Potatoes", qty:3, unit:"pcs"},{name:"Mustard oil", qty:3, unit:"tbsp"},{name:"Fennel seeds", qty:1, unit:"tsp"}]},
  {name:"Kochuri & Cholar Dal", meal:"breakfast", category:"veg", effort:3, time:50, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Maida flour", qty:1.25, unit:"cup"},{name:"Chana dal", qty:0.5, unit:"cup"},{name:"Ghee", qty:3, unit:"tbsp"}]},
  {name:"Litti Chokha", meal:"breakfast", category:"veg", effort:3, time:50, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Sattu", qty:1, unit:"cup"},{name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Brinjal (eggplant)", qty:2, unit:"pcs"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Ghee", qty:3, unit:"tbsp"}]},
  {name:"Dahi Chura", meal:"breakfast", category:"veg", effort:1, time:10, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Poha (flattened rice)", qty:1.25, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Jaggery", qty:2, unit:"tbsp"}]},
  {name:"Pakhala Bhata", meal:"breakfast", category:"veg", effort:1, time:10, region:"east", cuisine:"Odia", ingredients:[
    {name:"Raw rice", qty:0.75, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Lemon", qty:1, unit:"pcs"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Chakuli Pitha & Ghugni", meal:"breakfast", category:"veg", effort:2, time:35, region:"east", cuisine:"Odia", ingredients:[
    {name:"Raw rice", qty:0.75, unit:"cup"},{name:"Urad dal", qty:0.25, unit:"cup"},{name:"Dried yellow peas", qty:0.5, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Chirer Pulao", meal:"breakfast", category:"veg", effort:1, time:20, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Poha (flattened rice)", qty:1.25, unit:"cup"},{name:"Peanuts", qty:3, unit:"tbsp"},{name:"Green peas", qty:0.5, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Sattu Paratha & Curd", meal:"breakfast", category:"veg", effort:2, time:30, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Sattu", qty:1, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Mustard oil", qty:1, unit:"tbsp"}]},
  {name:"Til Pitha", meal:"breakfast", category:"veg", effort:2, time:35, region:"east", cuisine:"Assamese", ingredients:[
    {name:"Rice flour (pitha)", qty:1.25, unit:"cup"},{name:"Sesame seeds", qty:4, unit:"tbsp"},{name:"Jaggery", qty:4, unit:"tbsp"}]},
  {name:"Kolkata Egg Roll", meal:"breakfast", category:"non-veg", effort:2, time:20, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Eggs", qty:3, unit:"pcs"},{name:"Maida flour", qty:1, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Kolkata Chicken Roll", meal:"breakfast", category:"non-veg", effort:2, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Chicken breast", qty:250, unit:"g"},{name:"Maida flour", qty:1.25, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Eggs", qty:2, unit:"pcs"}]},
  {name:"Macher Jhol & Rice", meal:"lunch", category:"non-veg", effort:2, time:35, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Fish (rohu)", qty:300, unit:"g"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Mustard oil", qty:3, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Nigella seeds (kalonji)", qty:0.5, unit:"tsp"}]},
  {name:"Shorshe Maach & Rice", meal:"lunch", category:"non-veg", effort:3, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Fish (rohu)", qty:300, unit:"g"},{name:"Mustard seeds", qty:8, unit:"tsp"},{name:"Mustard oil", qty:3, unit:"tbsp"},{name:"Green chilli", qty:3, unit:"pcs"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Kosha Mangsho & Rice", meal:"lunch", category:"non-veg", effort:3, time:70, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Mutton curry cut", qty:350, unit:"g"},{name:"Onion", qty:3, unit:"pcs"},{name:"Mustard oil", qty:4, unit:"tbsp"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Aloo Posto & Rice", meal:"lunch", category:"veg", effort:2, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Poppy seeds (posto)", qty:4, unit:"tbsp"},{name:"Mustard oil", qty:2, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Shukto & Rice", meal:"lunch", category:"veg", effort:3, time:45, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Mixed vegetables", qty:3, unit:"cup"},{name:"Raw banana", qty:1, unit:"pcs"},{name:"Milk", qty:0.5, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Mustard seeds", qty:1, unit:"tsp"}]},
  {name:"Bhaja Moong Dal & Rice", meal:"lunch", category:"veg", effort:1, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Moong dal", qty:0.5, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"},{name:"Ginger", qty:1, unit:"tbsp"}]},
  {name:"Dalma & Rice", meal:"lunch", category:"veg", effort:2, time:40, region:"east", cuisine:"Odia", ingredients:[
    {name:"Toor dal", qty:0.5, unit:"cup"},{name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Coconut", qty:0.25, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Santula & Rice", meal:"lunch", category:"veg", effort:1, time:30, region:"east", cuisine:"Odia", ingredients:[
    {name:"Mixed vegetables", qty:2.5, unit:"cup"},{name:"Garlic cloves", qty:5, unit:"pcs"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Machha Besara & Rice", meal:"lunch", category:"non-veg", effort:2, time:35, region:"east", cuisine:"Odia", ingredients:[
    {name:"Fish (rohu)", qty:300, unit:"g"},{name:"Mustard seeds", qty:6, unit:"tsp"},{name:"Garlic cloves", qty:6, unit:"pcs"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Masor Tenga & Rice", meal:"lunch", category:"non-veg", effort:2, time:35, region:"east", cuisine:"Assamese", ingredients:[
    {name:"Fish (rohu)", qty:300, unit:"g"},{name:"Tomato", qty:3, unit:"pcs"},{name:"Lemon", qty:2, unit:"pcs"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Assamese Dal, Aloo Pitika & Rice", meal:"lunch", category:"veg", effort:1, time:30, region:"east", cuisine:"Assamese", ingredients:[
    {name:"Moong dal", qty:0.5, unit:"cup"},{name:"Potatoes", qty:3, unit:"pcs"},{name:"Mustard oil", qty:1, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Kadhi Bari & Rice", meal:"lunch", category:"veg", effort:2, time:45, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Besan (gram flour)", qty:1, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Champaran Mutton & Rice", meal:"lunch", category:"non-veg", effort:3, time:70, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Mutton curry cut", qty:350, unit:"g"},{name:"Onion", qty:3, unit:"pcs"},{name:"Garlic cloves", qty:10, unit:"pcs"},{name:"Mustard oil", qty:3, unit:"tbsp"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Kolkata Chicken Biryani", meal:"lunch", category:"non-veg", effort:3, time:60, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Chicken curry cut", qty:300, unit:"g"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Eggs", qty:2, unit:"pcs"}]},
  {name:"Khichuri & Begun Bhaja", meal:"dinner", category:"veg", effort:2, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Raw rice", qty:1.25, unit:"cup"},{name:"Moong dal", qty:0.5, unit:"cup"},{name:"Brinjal (eggplant)", qty:1, unit:"pcs"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Dimer Dalna & Rice", meal:"dinner", category:"non-veg", effort:2, time:35, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Eggs", qty:4, unit:"pcs"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Onion", qty:2, unit:"pcs"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Murgir Jhol & Rice", meal:"dinner", category:"non-veg", effort:2, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Mustard oil", qty:3, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Chingri Malaikari & Rice", meal:"dinner", category:"non-veg", effort:3, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Prawns", qty:250, unit:"g"},{name:"Coconut milk", qty:1, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Odia Ghanta Tarkari & Roti", meal:"dinner", category:"veg", effort:2, time:35, region:"east", cuisine:"Odia", ingredients:[
    {name:"Mixed vegetables", qty:3, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Coconut", qty:0.25, unit:"cup"}]},
  {name:"Assamese Murgir Mangxo & Rice", meal:"dinner", category:"non-veg", effort:2, time:40, region:"east", cuisine:"Assamese", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Ginger", qty:2, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Aloo Chokha & Roti", meal:"dinner", category:"veg", effort:1, time:20, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Mustard oil", qty:1, unit:"tbsp"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Dal Pitha", meal:"dinner", category:"veg", effort:3, time:45, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Rice flour (pitha)", qty:1.25, unit:"cup"},{name:"Chana dal", qty:0.5, unit:"cup"},{name:"Ginger", qty:1, unit:"tbsp"}]},
  {name:"Mochar Ghonto & Roti", meal:"dinner", category:"veg", effort:3, time:45, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Banana flower", qty:2, unit:"cup"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Chhanar Dalna & Roti", meal:"dinner", category:"veg", effort:2, time:35, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Tomato", qty:2, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Poori Aloo", meal:"breakfast", category:"veg", effort:2, time:35, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Potatoes", qty:3, unit:"pcs"},{name:"Cumin seeds", qty:1, unit:"tsp"}]},
  {name:"Paneer Paratha", meal:"breakfast", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Paneer", qty:150, unit:"g"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Gobhi Paratha & Curd", meal:"breakfast", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Cauliflower", qty:0.5, unit:"pcs"},{name:"Curd", qty:0.5, unit:"cup"}]},
  {name:"Bedmi Poori & Aloo Sabzi", meal:"breakfast", category:"veg", effort:3, time:45, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Urad dal", qty:0.5, unit:"cup"},{name:"Potatoes", qty:3, unit:"pcs"}]},
  {name:"Himachali Siddu", meal:"breakfast", category:"veg", effort:3, time:60, region:"north", cuisine:"Himachali", ingredients:[
    {name:"Whole wheat atta", qty:1.25, unit:"cup"},{name:"Walnuts", qty:4, unit:"tbsp"},{name:"Poppy seeds (posto)", qty:2, unit:"tbsp"},{name:"Ghee", qty:2, unit:"tbsp"}]},
  {name:"Aloo Tikki & Chutney", meal:"breakfast", category:"veg", effort:2, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Bread loaf", qty:2, unit:"slices"},{name:"Green peas", qty:0.5, unit:"cup"}]},
  {name:"Chole Kulche", meal:"breakfast", category:"veg", effort:2, time:40, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Kabuli chana (chickpeas)", qty:0.5, unit:"cup"},{name:"Maida flour", qty:1.25, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"},{name:"Chole masala", qty:1, unit:"tbsp"}]},
  {name:"Rogan Josh & Rice", meal:"lunch", category:"non-veg", effort:3, time:70, region:"north", cuisine:"Kashmiri", ingredients:[
    {name:"Mutton curry cut", qty:350, unit:"g"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Kashmiri chilli powder", qty:1.5, unit:"tbsp"},{name:"Fennel seeds", qty:1, unit:"tsp"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Kashmiri Dum Aloo & Roti", meal:"lunch", category:"veg", effort:3, time:45, region:"north", cuisine:"Kashmiri", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Fennel seeds", qty:1, unit:"tsp"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Awadhi Chicken Korma & Roti", meal:"lunch", category:"non-veg", effort:3, time:55, region:"north", cuisine:"Awadhi", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"},{name:"Cashews", qty:2, unit:"tbsp"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Sarson da Saag & Makki di Roti", meal:"lunch", category:"veg", effort:3, time:60, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Mustard greens (sarson)", qty:500, unit:"g"},{name:"Spinach", qty:200, unit:"g"},{name:"Maize flour (makki)", qty:1.5, unit:"cup"},{name:"Ghee", qty:3, unit:"tbsp"}]},
  {name:"Punjabi Chicken Curry & Roti", meal:"lunch", category:"non-veg", effort:2, time:45, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Onion", qty:3, unit:"pcs"},{name:"Tomato", qty:3, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Chana Madra & Rice", meal:"lunch", category:"veg", effort:2, time:40, region:"north", cuisine:"Himachali", ingredients:[
    {name:"Kabuli chana (chickpeas)", qty:0.5, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Aloo Matar & Roti", meal:"lunch", category:"veg", effort:1, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Green peas", qty:1, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Bhindi Masala & Roti", meal:"lunch", category:"veg", effort:1, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Lady's finger (okra)", qty:400, unit:"g"},{name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Dal Makhani & Jeera Rice", meal:"dinner", category:"veg", effort:3, time:70, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Whole black lentils (urad)", qty:0.5, unit:"cup"},{name:"Rajma (kidney beans)", qty:0.25, unit:"cup"},{name:"Butter", qty:3, unit:"tbsp"},{name:"Fresh cream", qty:3, unit:"tbsp"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Kadai Paneer & Roti", meal:"dinner", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Capsicum", qty:2, unit:"pcs"},{name:"Tomato", qty:3, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Shahi Paneer & Roti", meal:"dinner", category:"veg", effort:2, time:35, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Cashews", qty:2, unit:"tbsp"},{name:"Fresh cream", qty:3, unit:"tbsp"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Amritsari Fish Fry & Salad", meal:"dinner", category:"non-veg", effort:2, time:35, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Ajwain (carom seeds)", qty:1, unit:"tsp"},{name:"Salad greens", qty:2, unit:"cup"}]},
  {name:"Chicken Do Pyaza & Roti", meal:"dinner", category:"non-veg", effort:2, time:45, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Onion", qty:4, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Keema Matar & Roti", meal:"dinner", category:"non-veg", effort:2, time:40, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Minced mutton keema", qty:250, unit:"g"},{name:"Green peas", qty:1, unit:"cup"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Lauki ki Sabzi & Roti", meal:"dinner", category:"veg", effort:1, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Bottle gourd (lauki)", qty:3, unit:"cup"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Whole wheat atta", qty:1.5, unit:"cup"}]},
  {name:"Nadru Yakhni & Rice", meal:"dinner", category:"veg", effort:3, time:40, region:"north", cuisine:"Kashmiri", ingredients:[
    {name:"Lotus stem (nadru)", qty:300, unit:"g"},{name:"Curd", qty:1, unit:"cup"},{name:"Fennel seeds", qty:1, unit:"tsp"},{name:"Basmati rice", qty:1, unit:"cup"}]},
  {name:"Pesarattu & Ginger Chutney", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Whole green moong", qty:0.5, unit:"cup"},{name:"Raw rice", qty:0.25, unit:"cup"},{name:"Ginger", qty:1, unit:"tbsp"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Puttu & Kadala Curry", meal:"breakfast", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Rice flour (puttu)", qty:1.25, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Black chickpeas (kala chana)", qty:0.5, unit:"cup"}]},
  {name:"Appam & Egg Roast", meal:"breakfast", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Rice flour (appam)", qty:1.25, unit:"cup"},{name:"Coconut milk", qty:0.5, unit:"cup"},{name:"Eggs", qty:4, unit:"pcs"},{name:"Onion", qty:2, unit:"pcs"}]},
  {name:"Neer Dosa & Coconut Chutney", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Raw rice", qty:0.75, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"}]},
  {name:"Akki Roti", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Rice flour (akki roti)", qty:1.25, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Coconut", qty:0.25, unit:"cup"}]},
  {name:"Khara Bath", meal:"breakfast", category:"south-indian", effort:1, time:20, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Rava (semolina)", qty:0.75, unit:"cup"},{name:"Mixed vegetables", qty:1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Mangalore Buns", meal:"breakfast", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Maida flour", qty:1.25, unit:"cup"},{name:"Ripe banana", qty:2, unit:"pcs"},{name:"Curd", qty:0.25, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"}]},
  {name:"Kuzhi Paniyaram", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Dosa batter mix", qty:2, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Curry leaves", qty:6, unit:"leaves"}]},
  {name:"Ragi Dosa", meal:"breakfast", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Ragi (finger millet) flour", qty:1.25, unit:"cup"},{name:"Rava (semolina)", qty:0.25, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"}]},
  {name:"Kappa & Meen Curry", meal:"breakfast", category:"south-indian", effort:2, time:40, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Tapioca (kappa)", qty:400, unit:"g"},{name:"Fish fillet", qty:300, unit:"g"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"}]},
  {name:"Kerala Meals (Rice, Sambar & Cabbage Thoran)", meal:"lunch", category:"south-indian", effort:2, time:45, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Raw rice", qty:1, unit:"cup"},{name:"Toor dal", qty:0.5, unit:"cup"},{name:"Cabbage", qty:2, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"}]},
  {name:"Pappu Annam", meal:"lunch", category:"south-indian", effort:1, time:30, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Toor dal", qty:0.5, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Ghee", qty:2, unit:"tbsp"}]},
  {name:"Gongura Chicken & Rice", meal:"lunch", category:"south-indian", effort:3, time:50, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Sorrel leaves (gongura)", qty:2, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Green chilli", qty:4, unit:"pcs"}]},
  {name:"Chepala Pulusu & Rice", meal:"lunch", category:"south-indian", effort:2, time:40, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Tamarind", qty:2, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"}]},
  {name:"Hyderabadi Chicken Dum Biryani", meal:"lunch", category:"south-indian", effort:3, time:80, region:"south", cuisine:"Telangana", ingredients:[
    {name:"Basmati rice", qty:1.25, unit:"cup"},{name:"Chicken curry cut", qty:300, unit:"g"},{name:"Curd", qty:0.75, unit:"cup"},{name:"Biryani masala", qty:2, unit:"tbsp"},{name:"Onion", qty:3, unit:"pcs"}]},
  {name:"Kerala Meen Curry & Rice", meal:"lunch", category:"south-indian", effort:2, time:40, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Fish fillet", qty:300, unit:"g"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Kerala Chicken Curry & Parotta", meal:"lunch", category:"south-indian", effort:2, time:50, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Coconut milk", qty:0.5, unit:"cup"},{name:"Maida flour", qty:1.5, unit:"cup"}]},
  {name:"Chicken Ghee Roast & Rice", meal:"lunch", category:"south-indian", effort:3, time:50, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Ghee", qty:3, unit:"tbsp"},{name:"Kashmiri chilli powder", qty:2, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Vangi Bath", meal:"lunch", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Raw rice", qty:1.25, unit:"cup"},{name:"Brinjal (eggplant)", qty:3, unit:"pcs"},{name:"Vangi bath powder", qty:2, unit:"tbsp"}]},
  {name:"Puliyodarai (Tamarind Rice)", meal:"lunch", category:"south-indian", effort:1, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Raw rice", qty:1.25, unit:"cup"},{name:"Tamarind", qty:2, unit:"tbsp"},{name:"Peanuts", qty:2, unit:"tbsp"}]},
  {name:"Tomato Rice", meal:"lunch", category:"south-indian", effort:1, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Raw rice", qty:1.25, unit:"cup"},{name:"Tomato", qty:4, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Kerala Parotta & Veg Kurma", meal:"dinner", category:"south-indian", effort:3, time:45, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Maida flour", qty:1.5, unit:"cup"},{name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"}]},
  {name:"Chapati & Kerala Egg Roast", meal:"dinner", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Eggs", qty:4, unit:"pcs"},{name:"Onion", qty:3, unit:"pcs"}]},
  {name:"Chicken Sukka & Neer Dosa", meal:"dinner", category:"south-indian", effort:3, time:50, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Chicken curry cut", qty:300, unit:"g"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Raw rice", qty:1, unit:"cup"}]},
  {name:"Egg Pulusu & Rice", meal:"dinner", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Telangana", ingredients:[
    {name:"Eggs", qty:4, unit:"pcs"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Raw rice", qty:1, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"}]},
  {name:"Egg Kothu Parotta", meal:"dinner", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Frozen parotta", qty:4, unit:"pcs"},{name:"Eggs", qty:3, unit:"pcs"},{name:"Onion", qty:2, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"}]},
  {name:"Veg Sagu & Poori", meal:"dinner", category:"south-indian", effort:2, time:40, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Whole wheat atta", qty:1.5, unit:"cup"},{name:"Mixed vegetables", qty:2, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"}]},

  // ---------------- EVENING SNACKS: savoury snacks, street food & sweets ----------------
  // `kind` is snack | street | sweet. Quantities are for TWO SMALL PORTIONS (a snack, not a meal).
  // Home-style approximations written from general knowledge — not authoritative recipes.
  {name:"Samosa", meal:"snack", kind:"snack", category:"veg", effort:3, time:45, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Maida flour", qty:0.5, unit:"cup"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Green peas", qty:0.25, unit:"cup"},{name:"Cumin seeds", qty:1, unit:"tsp"}]},
  {name:"Aloo Tikki Chaat", meal:"snack", kind:"street", category:"veg", effort:2, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Potatoes", qty:3, unit:"pcs"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Papdi Chaat", meal:"snack", kind:"street", category:"veg", effort:2, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Maida flour", qty:0.25, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Kabuli chana (chickpeas)", qty:0.25, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Potatoes", qty:1, unit:"pcs"}]},
  {name:"Paneer Tikka", meal:"snack", kind:"snack", category:"veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Paneer", qty:150, unit:"g"},{name:"Curd", qty:0.25, unit:"cup"},{name:"Capsicum", qty:1, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Mixed Veg Pakora", meal:"snack", kind:"snack", category:"veg", effort:2, time:30, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Onion", qty:2, unit:"pcs"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Bread Pakora", meal:"snack", kind:"snack", category:"veg", effort:2, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Bread loaf", qty:4, unit:"slices"},{name:"Besan (gram flour)", qty:0.25, unit:"cup"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Dahi Bhalla", meal:"snack", kind:"street", category:"veg", effort:3, time:40, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Urad dal", qty:0.4, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Cumin seeds", qty:1, unit:"tsp"}]},
  {name:"Chicken Tikka", meal:"snack", kind:"snack", category:"non-veg", effort:2, time:35, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Chicken breast", qty:250, unit:"g"},{name:"Curd", qty:0.25, unit:"cup"},{name:"Kashmiri chilli powder", qty:1, unit:"tbsp"},{name:"Garam masala", qty:1, unit:"tsp"}]},
  {name:"Fish Pakora", meal:"snack", kind:"snack", category:"non-veg", effort:2, time:30, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Fish fillet", qty:250, unit:"g"},{name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Ajwain (carom seeds)", qty:1, unit:"tsp"}]},
  {name:"Veg Momos", meal:"snack", kind:"street", category:"veg", effort:3, time:45, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Maida flour", qty:0.75, unit:"cup"},{name:"Cabbage", qty:1, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Ginger", qty:1, unit:"tbsp"}]},
  {name:"Paneer Kathi Roll", meal:"snack", kind:"street", category:"veg", effort:2, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Maida flour", qty:0.75, unit:"cup"},{name:"Paneer", qty:100, unit:"g"},{name:"Onion", qty:1, unit:"pcs"},{name:"Capsicum", qty:1, unit:"pcs"}]},
  {name:"Gajar Halwa", meal:"snack", kind:"sweet", category:"veg", effort:2, time:40, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Carrot", qty:2, unit:"cup"},{name:"Milk", qty:1, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Rice Kheer", meal:"snack", kind:"sweet", category:"veg", effort:2, time:40, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Milk", qty:2, unit:"cup"},{name:"Basmati rice", qty:0.125, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Gulab Jamun", meal:"snack", kind:"sweet", category:"veg", effort:3, time:50, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Khoya (mawa)", qty:100, unit:"g"},{name:"Maida flour", qty:0.125, unit:"cup"},{name:"Sugar", qty:0.25, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Jalebi", meal:"snack", kind:"sweet", category:"veg", effort:3, time:45, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Maida flour", qty:0.25, unit:"cup"},{name:"Curd", qty:0.125, unit:"cup"},{name:"Sugar", qty:0.25, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Besan Ladoo", meal:"snack", kind:"sweet", category:"veg", effort:2, time:35, region:"north", cuisine:"Punjabi", ingredients:[
    {name:"Besan (gram flour)", qty:0.4, unit:"cup"},{name:"Ghee", qty:1.5, unit:"tbsp"},{name:"Sugar", qty:0.15, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Shahi Tukda", meal:"snack", kind:"sweet", category:"veg", effort:3, time:40, region:"north", cuisine:"Awadhi", ingredients:[
    {name:"Bread loaf", qty:3, unit:"slices"},{name:"Milk", qty:1, unit:"cup"},{name:"Sugar", qty:0.15, unit:"cup"},{name:"Ghee", qty:2, unit:"tbsp"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Kulfi", meal:"snack", kind:"sweet", category:"veg", effort:2, time:25, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Milk", qty:2, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Rabri", meal:"snack", kind:"sweet", category:"veg", effort:2, time:45, region:"north", cuisine:"North Indian", ingredients:[
    {name:"Milk", qty:3, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Himachali Mitha (Sweet Rice)", meal:"snack", kind:"sweet", category:"veg", effort:1, time:30, region:"north", cuisine:"Himachali", ingredients:[
    {name:"Basmati rice", qty:0.25, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Vada Pav", meal:"snack", kind:"street", category:"veg", effort:2, time:30, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Potatoes", qty:2, unit:"pcs"},{name:"Besan (gram flour)", qty:0.25, unit:"cup"},{name:"Pav (bread rolls)", qty:2, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Garlic cloves", qty:4, unit:"pcs"}]},
  {name:"Bhel Puri", meal:"snack", kind:"street", category:"veg", effort:1, time:15, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Puffed rice (murmura)", qty:3, unit:"cup"},{name:"Sev (besan)", qty:0.25, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Tamarind", qty:1, unit:"tbsp"}]},
  {name:"Pani Puri", meal:"snack", kind:"street", category:"veg", effort:3, time:40, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Rava (semolina)", qty:0.25, unit:"cup"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Kabuli chana (chickpeas)", qty:0.125, unit:"cup"},{name:"Tamarind", qty:1.5, unit:"tbsp"},{name:"Coriander leaves", qty:0.5, unit:"cup"}]},
  {name:"Dabeli", meal:"snack", kind:"street", category:"veg", effort:2, time:25, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Pav (bread rolls)", qty:2, unit:"pcs"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Peanuts", qty:2, unit:"tbsp"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Sev (besan)", qty:0.125, unit:"cup"}]},
  {name:"Kanda Bhaji", meal:"snack", kind:"snack", category:"veg", effort:2, time:25, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Onion", qty:3, unit:"pcs"},{name:"Besan (gram flour)", qty:0.4, unit:"cup"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Batata Vada", meal:"snack", kind:"snack", category:"veg", effort:3, time:35, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Potatoes", qty:2, unit:"pcs"},{name:"Besan (gram flour)", qty:0.25, unit:"cup"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Mustard seeds", qty:1, unit:"tsp"}]},
  {name:"Khandvi", meal:"snack", kind:"snack", category:"veg", effort:3, time:35, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Curd", qty:0.5, unit:"cup"},{name:"Sesame seeds", qty:1, unit:"tbsp"},{name:"Mustard seeds", qty:1, unit:"tsp"}]},
  {name:"Fafda", meal:"snack", kind:"snack", category:"veg", effort:3, time:30, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Ajwain (carom seeds)", qty:1, unit:"tsp"}]},
  {name:"Sabudana Vada", meal:"snack", kind:"snack", category:"veg", effort:3, time:35, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Sabudana (sago)", qty:0.25, unit:"cup"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Peanuts", qty:2, unit:"tbsp"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Kothimbir Vadi", meal:"snack", kind:"snack", category:"veg", effort:2, time:35, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Coriander leaves", qty:2, unit:"cup"},{name:"Besan (gram flour)", qty:0.5, unit:"cup"},{name:"Sesame seeds", qty:1, unit:"tbsp"}]},
  {name:"Patra", meal:"snack", kind:"snack", category:"veg", effort:3, time:40, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Colocasia leaves (arbi)", qty:150, unit:"g"},{name:"Besan (gram flour)", qty:0.4, unit:"cup"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Jaggery", qty:1, unit:"tbsp"}]},
  {name:"Bombay Sandwich", meal:"snack", kind:"street", category:"veg", effort:1, time:15, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Bread loaf", qty:4, unit:"slices"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Onion", qty:1, unit:"pcs"},{name:"Butter", qty:1, unit:"tbsp"}]},
  {name:"Goan Prawn Cutlet", meal:"snack", kind:"snack", category:"non-veg", effort:2, time:30, region:"west", cuisine:"Goan", ingredients:[
    {name:"Prawns", qty:200, unit:"g"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Rava (semolina)", qty:0.125, unit:"cup"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Shrikhand", meal:"snack", kind:"sweet", category:"veg", effort:1, time:15, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Curd", qty:1.5, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Puran Poli", meal:"snack", kind:"sweet", category:"veg", effort:3, time:60, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Chana dal", qty:0.25, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Whole wheat atta", qty:0.5, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Modak (Steamed)", meal:"snack", kind:"sweet", category:"veg", effort:3, time:45, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Rice flour (modak)", qty:0.5, unit:"cup"},{name:"Coconut", qty:0.5, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Basundi", meal:"snack", kind:"sweet", category:"veg", effort:2, time:50, region:"west", cuisine:"Maharashtrian", ingredients:[
    {name:"Milk", qty:3, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Mohanthal", meal:"snack", kind:"sweet", category:"veg", effort:3, time:40, region:"west", cuisine:"Gujarati", ingredients:[
    {name:"Besan (gram flour)", qty:0.4, unit:"cup"},{name:"Ghee", qty:1.5, unit:"tbsp"},{name:"Sugar", qty:0.15, unit:"cup"},{name:"Milk", qty:0.25, unit:"cup"}]},
  {name:"Ghevar", meal:"snack", kind:"sweet", category:"veg", effort:3, time:60, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Maida flour", qty:0.25, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"},{name:"Sugar", qty:0.2, unit:"cup"},{name:"Milk", qty:0.25, unit:"cup"}]},
  {name:"Churma Ladoo", meal:"snack", kind:"sweet", category:"veg", effort:2, time:40, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Whole wheat atta", qty:0.5, unit:"cup"},{name:"Ghee", qty:2, unit:"tbsp"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Malpua", meal:"snack", kind:"sweet", category:"veg", effort:2, time:35, region:"west", cuisine:"Rajasthani", ingredients:[
    {name:"Maida flour", qty:0.25, unit:"cup"},{name:"Milk", qty:0.5, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"},{name:"Fennel seeds", qty:1, unit:"tsp"}]},
  {name:"Bebinca", meal:"snack", kind:"sweet", category:"non-veg", effort:3, time:90, region:"west", cuisine:"Goan", ingredients:[
    {name:"Eggs", qty:2, unit:"pcs"},{name:"Coconut milk", qty:0.35, unit:"cup"},{name:"Sugar", qty:0.15, unit:"cup"},{name:"Maida flour", qty:0.1, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Jhal Muri", meal:"snack", kind:"street", category:"veg", effort:1, time:10, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Puffed rice (murmura)", qty:3, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Mustard oil", qty:1, unit:"tbsp"},{name:"Peanuts", qty:1, unit:"tbsp"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Phuchka", meal:"snack", kind:"street", category:"veg", effort:3, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Rava (semolina)", qty:0.25, unit:"cup"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Dried yellow peas", qty:0.125, unit:"cup"},{name:"Tamarind", qty:1.5, unit:"tbsp"}]},
  {name:"Piyaji & Begun Bhaja", meal:"snack", kind:"snack", category:"veg", effort:2, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Besan (gram flour)", qty:0.4, unit:"cup"},{name:"Brinjal (eggplant)", qty:1, unit:"pcs"},{name:"Onion", qty:2, unit:"pcs"},{name:"Mustard oil", qty:1, unit:"tbsp"}]},
  {name:"Aloor Chop", meal:"snack", kind:"snack", category:"veg", effort:2, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Potatoes", qty:2, unit:"pcs"},{name:"Besan (gram flour)", qty:0.25, unit:"cup"},{name:"Peanuts", qty:1, unit:"tbsp"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Ghugni Chaat", meal:"snack", kind:"street", category:"veg", effort:2, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Dried yellow peas", qty:0.4, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Tamarind", qty:1, unit:"tbsp"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Mughlai Paratha", meal:"snack", kind:"street", category:"non-veg", effort:3, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Maida flour", qty:0.5, unit:"cup"},{name:"Eggs", qty:2, unit:"pcs"},{name:"Minced chicken keema", qty:100, unit:"g"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Kolkata Fish Fry", meal:"snack", kind:"snack", category:"non-veg", effort:2, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Fish fillet", qty:250, unit:"g"},{name:"Rice flour coating", qty:0.125, unit:"cup"},{name:"Lemon", qty:1, unit:"pcs"}]},
  {name:"Kolkata Chicken Cutlet", meal:"snack", kind:"snack", category:"non-veg", effort:3, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Chicken breast", qty:150, unit:"g"},{name:"Potatoes", qty:1, unit:"pcs"},{name:"Bread loaf", qty:2, unit:"slices"},{name:"Eggs", qty:1, unit:"pcs"}]},
  {name:"Chura Matar", meal:"snack", kind:"snack", category:"veg", effort:1, time:20, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Poha (flattened rice)", qty:1, unit:"cup"},{name:"Green peas", qty:0.5, unit:"cup"},{name:"Peanuts", qty:2, unit:"tbsp"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Dahi Bara Aloo Dum", meal:"snack", kind:"street", category:"veg", effort:3, time:45, region:"east", cuisine:"Odia", ingredients:[
    {name:"Urad dal", qty:0.25, unit:"cup"},{name:"Curd", qty:1, unit:"cup"},{name:"Potatoes", qty:2, unit:"pcs"},{name:"Cumin seeds", qty:1, unit:"tsp"}]},
  {name:"Rasgulla", meal:"snack", kind:"sweet", category:"veg", effort:3, time:60, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Milk", qty:2, unit:"cup"},{name:"Sugar", qty:0.25, unit:"cup"},{name:"Lemon", qty:1, unit:"pcs"}]},
  {name:"Sandesh", meal:"snack", kind:"sweet", category:"veg", effort:2, time:30, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Paneer", qty:100, unit:"g"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Mishti Doi", meal:"snack", kind:"sweet", category:"veg", effort:1, time:15, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Milk", qty:1.5, unit:"cup"},{name:"Sugar", qty:0.15, unit:"cup"},{name:"Curd", qty:0.125, unit:"cup"}]},
  {name:"Rasmalai", meal:"snack", kind:"sweet", category:"veg", effort:3, time:60, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Paneer", qty:100, unit:"g"},{name:"Milk", qty:1.5, unit:"cup"},{name:"Sugar", qty:0.2, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Payesh", meal:"snack", kind:"sweet", category:"veg", effort:2, time:40, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Milk", qty:2, unit:"cup"},{name:"Raw rice", qty:0.125, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Pati Shapta", meal:"snack", kind:"sweet", category:"veg", effort:3, time:45, region:"east", cuisine:"Bengali", ingredients:[
    {name:"Maida flour", qty:0.25, unit:"cup"},{name:"Coconut", qty:0.25, unit:"cup"},{name:"Jaggery", qty:2, unit:"tbsp"},{name:"Milk", qty:0.5, unit:"cup"}]},
  {name:"Chhena Poda", meal:"snack", kind:"sweet", category:"veg", effort:3, time:75, region:"east", cuisine:"Odia", ingredients:[
    {name:"Paneer", qty:100, unit:"g"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Rava (semolina)", qty:0.125, unit:"cup"},{name:"Ghee", qty:1, unit:"tbsp"}]},
  {name:"Thekua", meal:"snack", kind:"sweet", category:"veg", effort:2, time:35, region:"east", cuisine:"Bihari", ingredients:[
    {name:"Whole wheat atta", qty:0.5, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Ghee", qty:1, unit:"tbsp"},{name:"Fennel seeds", qty:1, unit:"tsp"}]},
  {name:"Narikol Laru", meal:"snack", kind:"sweet", category:"veg", effort:1, time:25, region:"east", cuisine:"Assamese", ingredients:[
    {name:"Coconut", qty:0.5, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Masala Vada", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Chana dal", qty:0.25, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Curry leaves", qty:8, unit:"leaves"},{name:"Fennel seeds", qty:1, unit:"tsp"}]},
  {name:"Mysore Bonda", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Maida flour", qty:0.5, unit:"cup"},{name:"Curd", qty:0.25, unit:"cup"},{name:"Green chilli", qty:1, unit:"pcs"},{name:"Curry leaves", qty:6, unit:"leaves"}]},
  {name:"Mirchi Bajji", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Green chilli", qty:6, unit:"pcs"},{name:"Besan (gram flour)", qty:0.4, unit:"cup"},{name:"Ajwain (carom seeds)", qty:1, unit:"tsp"}]},
  {name:"Punugulu", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Dosa batter mix", qty:1, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"}]},
  {name:"Chana Sundal", meal:"snack", kind:"snack", category:"south-indian", effort:1, time:25, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Kabuli chana (chickpeas)", qty:0.25, unit:"cup"},{name:"Coconut", qty:0.25, unit:"cup"},{name:"Curry leaves", qty:8, unit:"leaves"},{name:"Mustard seeds", qty:1, unit:"tsp"}]},
  {name:"Pazham Pori", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:25, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Ripe banana", qty:2, unit:"pcs"},{name:"Maida flour", qty:0.25, unit:"cup"},{name:"Sugar", qty:0.05, unit:"cup"}]},
  {name:"Parippu Vada", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Chana dal", qty:0.25, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Green chilli", qty:2, unit:"pcs"},{name:"Curry leaves", qty:8, unit:"leaves"},{name:"Ginger", qty:1, unit:"tbsp"}]},
  {name:"Murukku", meal:"snack", kind:"snack", category:"south-indian", effort:3, time:45, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Rice flour (murukku)", qty:0.5, unit:"cup"},{name:"Urad dal", qty:0.1, unit:"cup"},{name:"Sesame seeds", qty:1, unit:"tbsp"},{name:"Cumin seeds", qty:1, unit:"tsp"}]},
  {name:"Goli Baje (Mangaluru Bajji)", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Maida flour", qty:0.5, unit:"cup"},{name:"Curd", qty:0.25, unit:"cup"},{name:"Green chilli", qty:1, unit:"pcs"},{name:"Ginger", qty:1, unit:"tbsp"}]},
  {name:"Chicken 65", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Chicken breast", qty:200, unit:"g"},{name:"Curd", qty:0.125, unit:"cup"},{name:"Kashmiri chilli powder", qty:1, unit:"tbsp"},{name:"Rice flour coating", qty:0.125, unit:"cup"},{name:"Curry leaves", qty:8, unit:"leaves"}]},
  {name:"Meen Varuthathu (Kerala Fish Fry)", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Fish fillet", qty:250, unit:"g"},{name:"Kashmiri chilli powder", qty:1, unit:"tbsp"},{name:"Tamarind", qty:1, unit:"tbsp"}]},
  {name:"Egg Bonda", meal:"snack", kind:"snack", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Eggs", qty:2, unit:"pcs"},{name:"Besan (gram flour)", qty:0.25, unit:"cup"},{name:"Green chilli", qty:1, unit:"pcs"}]},
  {name:"Semiya Payasam", meal:"snack", kind:"sweet", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Milk", qty:2, unit:"cup"},{name:"Vermicelli (semiya)", qty:0.25, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Ghee", qty:0.5, unit:"tbsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Mysore Pak", meal:"snack", kind:"sweet", category:"south-indian", effort:3, time:40, region:"south", cuisine:"Karnataka", ingredients:[
    {name:"Besan (gram flour)", qty:0.25, unit:"cup"},{name:"Ghee", qty:2, unit:"tbsp"},{name:"Sugar", qty:0.15, unit:"cup"}]},
  {name:"Unniyappam", meal:"snack", kind:"sweet", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Rice flour (appam)", qty:0.4, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Ripe banana", qty:1, unit:"pcs"},{name:"Coconut", qty:0.125, unit:"cup"}]},
  {name:"Ela Ada", meal:"snack", kind:"sweet", category:"south-indian", effort:3, time:45, region:"south", cuisine:"Kerala", ingredients:[
    {name:"Rice flour (appam)", qty:0.4, unit:"cup"},{name:"Coconut", qty:0.4, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"}]},
  {name:"Ariselu", meal:"snack", kind:"sweet", category:"south-indian", effort:3, time:60, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Rice flour (appam)", qty:0.4, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Sesame seeds", qty:1, unit:"tbsp"},{name:"Ghee", qty:0.5, unit:"tbsp"}]},
  {name:"Double Ka Meetha", meal:"snack", kind:"sweet", category:"south-indian", effort:2, time:30, region:"south", cuisine:"Telangana", ingredients:[
    {name:"Bread loaf", qty:3, unit:"slices"},{name:"Milk", qty:0.75, unit:"cup"},{name:"Sugar", qty:0.1, unit:"cup"},{name:"Ghee", qty:1.5, unit:"tbsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Kobbari Laddu", meal:"snack", kind:"sweet", category:"south-indian", effort:1, time:25, region:"south", cuisine:"Andhra", ingredients:[
    {name:"Coconut", qty:0.5, unit:"cup"},{name:"Jaggery", qty:3, unit:"tbsp"},{name:"Cardamom powder", qty:0.5, unit:"tsp"}]},
  {name:"Sakkarai Pongal", meal:"snack", kind:"sweet", category:"south-indian", effort:2, time:35, region:"south", cuisine:"Tamil", ingredients:[
    {name:"Raw rice", qty:0.2, unit:"cup"},{name:"Moong dal", qty:0.1, unit:"cup"},{name:"Jaggery", qty:4, unit:"tbsp"},{name:"Ghee", qty:1.5, unit:"tbsp"},{name:"Cashews", qty:1, unit:"tbsp"}]},
  {name:"Fruit Chaat", meal:"snack", kind:"street", category:"veg", effort:1, time:10, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Apple", qty:1, unit:"pcs"},{name:"Ripe banana", qty:1, unit:"pcs"},{name:"Pomegranate seeds", qty:0.5, unit:"cup"},{name:"Lemon", qty:1, unit:"pcs"}]},
  {name:"Sprouts Chaat", meal:"snack", kind:"street", category:"veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Sprouted moth beans (matki)", qty:1, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Lemon", qty:1, unit:"pcs"}]},
  {name:"Corn Chaat", meal:"snack", kind:"street", category:"veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Sweet corn kernels", qty:1.5, unit:"cup"},{name:"Butter", qty:1, unit:"tbsp"},{name:"Lemon", qty:1, unit:"pcs"},{name:"Red chilli powder", qty:0.5, unit:"tsp"}]},
  {name:"Peanut Chaat", meal:"snack", kind:"street", category:"veg", effort:1, time:10, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Peanuts", qty:4, unit:"tbsp"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Green chilli", qty:1, unit:"pcs"},{name:"Lemon", qty:1, unit:"pcs"}]},
  {name:"Roasted Makhana", meal:"snack", kind:"snack", category:"veg", effort:1, time:10, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Makhana (fox nuts)", qty:2, unit:"cup"},{name:"Ghee", qty:0.5, unit:"tbsp"},{name:"Black pepper", qty:0.5, unit:"tsp"}]},
  {name:"Veg Cutlet", meal:"snack", kind:"snack", category:"veg", effort:2, time:30, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Potatoes", qty:2, unit:"pcs"},{name:"Green peas", qty:0.5, unit:"cup"},{name:"Bread loaf", qty:2, unit:"slices"}]},
  {name:"Grilled Paneer Sandwich", meal:"snack", kind:"snack", category:"veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Bread loaf", qty:4, unit:"slices"},{name:"Paneer", qty:100, unit:"g"},{name:"Butter", qty:1, unit:"tbsp"},{name:"Capsicum", qty:1, unit:"pcs"}]},
  {name:"Roasted Chana Chaat", meal:"snack", kind:"street", category:"veg", effort:1, time:10, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Roasted chana (bhuna)", qty:0.5, unit:"cup"},{name:"Onion", qty:1, unit:"pcs"},{name:"Tomato", qty:1, unit:"pcs"},{name:"Lemon", qty:1, unit:"pcs"}]},
  {name:"Egg Sandwich", meal:"snack", kind:"snack", category:"non-veg", effort:1, time:15, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Eggs", qty:3, unit:"pcs"},{name:"Bread loaf", qty:4, unit:"slices"},{name:"Butter", qty:1, unit:"tbsp"},{name:"Onion", qty:1, unit:"pcs"}]},
  {name:"Peanut Chikki", meal:"snack", kind:"sweet", category:"veg", effort:1, time:20, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Peanuts", qty:4, unit:"tbsp"},{name:"Jaggery", qty:3, unit:"tbsp"}]},
  {name:"Khajur Ladoo (Dates & Nuts)", meal:"snack", kind:"sweet", category:"veg", effort:1, time:20, region:"pan", cuisine:"Pan-Indian", ingredients:[
    {name:"Dates (pitted)", qty:0.5, unit:"cup"},{name:"Cashews", qty:2, unit:"tbsp"},{name:"Walnuts", qty:1, unit:"tbsp"},{name:"Ghee", qty:0.5, unit:"tbsp"}]},

  // ---------------- READY-MADE / INSTANT (store-bought, quick) ----------------
  {name:"Instant Poha Mix", meal:"breakfast", category:"veg", effort:1, time:5, readymade:true, region:"west", cuisine:"Maharashtrian", ingredients:[{name:"Instant Poha Mix", qty:1, unit:"pack"}]},
  {name:"Instant Oats Cup", meal:"breakfast", category:"veg", effort:1, time:5, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Instant Oats Cup", qty:1, unit:"pack"}]},
  {name:"Cereal & Milk", meal:"breakfast", category:"veg", effort:1, time:5, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Breakfast Cereal", qty:1, unit:"pack"}]},
  {name:"Frozen Aloo Paratha", meal:"breakfast", category:"veg", effort:1, time:8, readymade:true, region:"north", cuisine:"Punjabi", ingredients:[{name:"Frozen Aloo Paratha", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Upma", meal:"breakfast", category:"south-indian", effort:1, time:5, readymade:true, region:"south", cuisine:"Tamil", ingredients:[{name:"Ready-to-eat Upma", qty:1, unit:"pack"}]},
  {name:"Instant Rava Idli Mix", meal:"breakfast", category:"south-indian", effort:1, time:10, readymade:true, region:"south", cuisine:"Karnataka", ingredients:[{name:"Instant Rava Idli Mix", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Idli & Sambar", meal:"breakfast", category:"south-indian", effort:1, time:5, readymade:true, region:"south", cuisine:"Tamil", ingredients:[{name:"Ready-to-eat Idli & Sambar", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Egg Bhurji", meal:"breakfast", category:"non-veg", effort:1, time:8, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Ready-to-eat Egg Bhurji", qty:1, unit:"pack"}]},
  {name:"Frozen Chicken Sausages", meal:"breakfast", category:"non-veg", effort:1, time:10, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Frozen Chicken Sausages", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Dal Makhani", meal:"lunch", category:"veg", effort:1, time:5, readymade:true, region:"north", cuisine:"Punjabi", ingredients:[{name:"Ready-to-eat Dal Makhani", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Rajma", meal:"lunch", category:"veg", effort:1, time:5, readymade:true, region:"north", cuisine:"Punjabi", ingredients:[{name:"Ready-to-eat Rajma", qty:1, unit:"pack"}]},
  {name:"Instant Vegetable Pulao Mix", meal:"lunch", category:"veg", effort:1, time:10, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Instant Vegetable Pulao Mix", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Sambar Rice", meal:"lunch", category:"south-indian", effort:1, time:5, readymade:true, region:"south", cuisine:"Tamil", ingredients:[{name:"Ready-to-eat Sambar Rice", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Curd Rice Mix", meal:"lunch", category:"south-indian", effort:1, time:5, readymade:true, region:"south", cuisine:"Tamil", ingredients:[{name:"Ready-to-eat Curd Rice Mix", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Chicken Curry", meal:"lunch", category:"non-veg", effort:1, time:8, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Ready-to-eat Chicken Curry", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Chicken Biryani", meal:"lunch", category:"non-veg", effort:1, time:8, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Ready-to-eat Chicken Biryani", qty:1, unit:"pack"}]},
  {name:"Instant Khichdi Mix", meal:"dinner", category:"veg", effort:1, time:8, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Instant Khichdi Mix", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Palak Paneer", meal:"dinner", category:"veg", effort:1, time:5, readymade:true, region:"north", cuisine:"Punjabi", ingredients:[{name:"Ready-to-eat Palak Paneer", qty:1, unit:"pack"}]},
  {name:"Frozen Paneer Tikka", meal:"dinner", category:"veg", effort:1, time:10, readymade:true, region:"north", cuisine:"Punjabi", ingredients:[{name:"Frozen Paneer Tikka", qty:1, unit:"pack"}]},
  {name:"Frozen Appam Pack", meal:"dinner", category:"south-indian", effort:1, time:8, readymade:true, region:"south", cuisine:"Kerala", ingredients:[{name:"Frozen Appam Pack", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Vegetable Stew", meal:"dinner", category:"south-indian", effort:1, time:8, readymade:true, region:"south", cuisine:"Kerala", ingredients:[{name:"Ready-to-eat Vegetable Stew", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Chicken Stew", meal:"dinner", category:"non-veg", effort:1, time:8, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Ready-to-eat Chicken Stew", qty:1, unit:"pack"}]},
  {name:"Ready-to-eat Fish Curry", meal:"dinner", category:"non-veg", effort:1, time:8, readymade:true, region:"pan", cuisine:"Pan-Indian", ingredients:[{name:"Ready-to-eat Fish Curry", qty:1, unit:"pack"}]},
];


// Regional vocabulary. `pan` = everyday / pan-Indian / Indo-Chinese dishes that don't belong to one region;
// they appear under "All India" but not under a specific-region filter (honest tagging beats padded counts).
const REGIONS = ["north", "west", "east", "south"];

// ---------------- KIDS' HEALTHY SNACKS & DRINKS ----------------
// Buy links for this list sort Amazon results by lowest price first,
// since the ask here is "best deals / cheap price" rather than relevance.
const KID_ITEMS = [
  {name:"Roasted Makhana (Fox Nuts)", type:"snack", emoji:"🍿", note:"Light, crunchy, air-popped"},
  {name:"Baked Vegetable Chips", type:"snack", emoji:"🥕", note:"Not fried, kid-friendly crunch"},
  {name:"Whole Wheat Crackers", type:"snack", emoji:"🍘", note:"Good with cheese or hummus"},
  {name:"Trail Mix (Nuts & Dried Fruit)", type:"snack", emoji:"🥜", note:"No added sugar, protein-rich"},
  {name:"Multigrain Rusk", type:"snack", emoji:"🍞", note:"Pairs well with milk"},
  {name:"Ragi Cookies", type:"snack", emoji:"🍪", note:"Iron-rich, no maida"},
  {name:"Roasted Chana", type:"snack", emoji:"🫘", note:"High protein, low oil"},
  {name:"No-added-sugar Granola Bars", type:"snack", emoji:"🍫", note:"Good lunchbox filler"},
  {name:"Baked Banana Chips", type:"snack", emoji:"🍌", note:"Lightly salted, not deep-fried"},
  {name:"Ready Sprouts Chaat Mix", type:"snack", emoji:"🌱", note:"Protein + fibre combo"},
  {name:"Flavoured Milk (no added sugar)", type:"drink", emoji:"🥛", note:"Calcium for growing kids"},
  {name:"100% Fruit Juice (no sugar added)", type:"drink", emoji:"🧃", note:"Check label for 'no added sugar'"},
  {name:"Packaged Coconut Water", type:"drink", emoji:"🥥", note:"Natural electrolytes"},
  {name:"Buttermilk / Chaas Mix", type:"drink", emoji:"🥤", note:"Light, good after meals"},
  {name:"Almond Milk", type:"drink", emoji:"🌰", note:"Good dairy-free option"},
  {name:"Kids' Protein Milk Shake Mix", type:"drink", emoji:"🍶", note:"For active or picky eaters"},
];
