#!/bin/bash
# For each mutation: copy the app, break one thing, run the suite against the
# broken copy, and require that at least one check fails.
SRC="$(cd "$(dirname "$0")/.." && pwd)"
caught=0; total=0
seen=0
unapplied=0
run_mut () {
  local name="$1" file="$2" old="$3" new="$4" old2="$5" new2="$6"
  seen=$((seen+1))
  # optional chunking: MUT_FROM / MUT_TO select a 1-based range of mutations to run
  if [ -n "$MUT_FROM" ] && [ "$seen" -lt "$MUT_FROM" ]; then return; fi
  if [ -n "$MUT_TO" ] && [ "$seen" -gt "$MUT_TO" ]; then return; fi
  total=$((total+1))
  rm -rf /tmp/mut && cp -r "$SRC" /tmp/mut
  python3 - "$file" "$old" "$new" "$old2" "$new2" << 'PY'
import sys
f, old, new = sys.argv[1], sys.argv[2], sys.argv[3]
old2, new2 = (sys.argv[4], sys.argv[5]) if len(sys.argv) > 5 and sys.argv[4] else (None, None)
p = '/tmp/mut/' + f
s = open(p).read()
assert old in s, "mutation target not found: " + old[:60]
s = s.replace(old, new, 1)
if old2:
    assert old2 in s, "second mutation target not found: " + old2[:60]
    s = s.replace(old2, new2, 1)
open(p, 'w').write(s)
PY
  if [ $? -ne 0 ]; then echo "  !! could not apply mutation: $name"; unapplied=$((unapplied+1)); return; fi
  out=$(APP_DIR=/tmp/mut timeout 120 node "$SRC/tests/test_all.js" 2>&1)
  fails=$(echo "$out" | grep -c "✘")
  crashed=$(echo "$out" | grep -c "SUITE CRASHED")
  if [ "$fails" -gt 0 ] || [ "$crashed" -gt 0 ]; then
    caught=$((caught+1)); echo "  CAUGHT   ($fails failing checks${crashed:+, crash=$crashed})  $name"
  else
    echo "  MISSED   $name   <-- suite stayed green on broken code"
  fi
}
run_mut "translatedDayName stops translating"        js/app.js  "return idx >= 0 ? list[idx] : englishDay;" "return englishDay;"
run_mut "import forgets to apply the theme"          js/app.js  "applyTheme(d.theme || 'teal', d.customColor || '#E7A72C');" ""
run_mut "Escape no longer closes modals"             js/app.js  "if(e.key === 'Escape'){" "if(e.key === 'Esc_never'){"
run_mut "export writes the wrong app id"             js/app.js  'app: "busywomen-cook-schedule",' 'app: "wrong-id",'
run_mut "leaf colour reverted to the failing green"  css/styles.css "--leaf:#4F794E;" "--leaf:#5B8C5A;"
run_mut "a Tamil translation key is deleted"         js/i18n.js "toastPlanSaved: \"திட்டம் சேமிக்கப்பட்டது!\"," ""
run_mut "a data-i18n key is misspelt in the HTML"    index.html 'data-i18n="generateBtn"' 'data-i18n="generateBtnX"'
run_mut "print button no longer prints"              js/app.js  "  window.print();" ""
run_mut "saved language ignored on load"             js/app.js  "applyLanguage(storageGet(STORE.LANG, 'en'));" ""
run_mut "exclusions no longer honoured"              js/app.js  "!excludedDishes.has(d.name)" "true"
run_mut "focus not returned after closing modal"     js/app.js  "if(saved.trigger && saved.trigger.focus) saved.trigger.focus();" ""
run_mut "aria-checked no longer synced on pills"     js/app.js  "        b.setAttribute('aria-checked', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');" "      });
      btn.classList.add('active');"
run_mut "region filter ignored"                      js/app.js  "(state.region==='all' || d.region===state.region) &&" "true &&"
run_mut "pan-Indian dishes leak into region filters" js/app.js  "(state.region==='all' || d.region===state.region) &&" "(state.region==='all' || d.region===state.region || d.region==='pan') &&"
run_mut "cuisine tag never shown"                    js/app.js  "\${(dish.cuisine && dish.cuisine !== 'Pan-Indian') ?" "\${false ?"
run_mut "region not saved with the plan"             js/app.js  "diet: state.diet, region: state.region," "diet: state.diet,"
run_mut "region not restored on load"                js/app.js  "state.region = saved.filters.region || 'all';" "state.region = 'all';"
run_mut "a dish has a misspelt region"               js/data.js 'region:"west", cuisine:"Gujarati"' 'region:"wset", cuisine:"Gujarati"'
run_mut "a Bengali dish tagged as West"              js/data.js 'region:"east", cuisine:"Bengali"' 'region:"west", cuisine:"Bengali"'
run_mut "an ingredient given a second unit"          js/data.js '{name:"Garlic cloves", qty:6, unit:"pcs"}' '{name:"Garlic cloves", qty:6, unit:"cup"}'
run_mut "a Hindi cuisine label deleted"              js/i18n.js '"Gujarati":"गुजराती", ' ''
run_mut "East pill broken in the HTML"               index.html 'data-value="east"' 'data-value="eastt"'
run_mut "servings divisor dropped (kcal doubled)"     js/nutrition.js "const perServingIng = ingKcal / BASE_SERVINGS;" "const perServingIng = ingKcal / 1;"
run_mut "cooking-fat allowance ignored"               js/nutrition.js "const fat = Math.max(0, fatTarget - listedFat / BASE_SERVINGS);" "const fat = 0;"
run_mut "listed fat double counted"                   js/nutrition.js "Math.max(0, fatTarget - listedFat / BASE_SERVINGS)" "Math.max(0, fatTarget - 0)"
run_mut "a density mistyped (rice x10)"               js/nutrition.js "'Basmati rice':[185,350]" "'Basmati rice':[185,3500]"
run_mut "rice portion cap removed"                    js/nutrition.js "return breakfast ? 0.75 : (ONE_POT_RE.test(dish.name) ? 1.25 : 1);" "return null;"
run_mut "pulse cap loosened"                          js/nutrition.js "if(PULSE_NAMES.has(ingredientName))  return 0.5;" "if(PULSE_NAMES.has(ingredientName))  return 5;"
run_mut "a recipe exceeds its portion cap"            js/data.js '{name:"Basmati rice", qty:1, unit:"cup"},{name:"Cumin seeds", qty:0.5, unit:"tsp"}' '{name:"Basmati rice", qty:3, unit:"cup"},{name:"Cumin seeds", qty:0.5, unit:"tsp"}'
run_mut "a hand-typed calorie literal sneaks back in" js/data.js '{name:"Poha", meal:"breakfast", category:"veg", effort:1, time:15,' '{name:"Poha", meal:"breakfast", category:"veg", effort:1, time:15, calories:999,'
run_mut "fish-fry-with-salad trap re-introduced"      js/nutrition.js "'Amritsari Fish Fry & Salad':'shallow'," ""
run_mut "stale-plan refresh disabled"                 js/nutrition.js "return DISHES.find(x => x.name === d.name) || d;" "return d;"
run_mut "restore ignores the refresh"                 js/app.js "lastWeeks = refreshWeeks(saved.weeks);" "lastWeeks = saved.weeks;"
run_mut "import ignores the refresh"                  js/app.js "lastWeeks = refreshWeeks(d.lastPlan.weeks);" "lastWeeks = d.lastPlan.weeks;"
run_mut "light limits ignored"                        js/app.js "d.calories <= LIGHT_LIMIT[d.meal]" "true"
run_mut "calorie breakdown tooltip dropped"           js/app.js '${kcalTitleAttr(dish)}' ''
run_mut "English text drifts from the HTML"           js/i18n.js 'lightOnly: "🔥 Light meals only (est. ≤350 kcal breakfast · ≤500 lunch & dinner)"' 'lightOnly: "🔥 Light meals"'
run_mut "swap may pick a dish already used that week"      js/app.js "const candidates = filteredPool(m).filter(x => !usedThisWeek.has(x.name));" "const candidates = filteredPool(m);"
run_mut "swap ignores the current filters"                 js/app.js "filteredPool(m).filter(x => !usedThisWeek.has(x.name))" "DISHES.filter(x => x.meal === m).filter(x => !usedThisWeek.has(x.name))"
run_mut "swap result not saved"                            js/app.js "  day[m] = pick;
  autoSaveLastPlan();" "  day[m] = pick;"
run_mut "lock not persisted"                               js/app.js "if(Object.keys(map).length) day.locked = map; else delete day.locked;
  autoSaveLastPlan();" "if(Object.keys(map).length) day.locked = map; else delete day.locked;"
run_mut "regenerating ignores locks"                       js/app.js "return (day && day.locked && day.locked[m] && day[m]) ? day[m] : null;" "return null;"
run_mut "regenerating drops the lock flags"                js/app.js "if(Object.keys(lockMap).length) day.locked = lockMap;" ""
run_mut "locked dish can be drawn again in its week (both safeguards removed)" js/app.js "while(cursor < ordered.length && used.has(ordered[cursor].name)) cursor++;" "" "const candidates = shuffle(pool.filter(d => !lockedNames.has(d.name)));" "const candidates = shuffle(pool.slice());"
run_mut "Unlock all clears nothing"                        js/app.js "lastWeeks.forEach(week => week.forEach(day => { delete day.locked; }));" ""
run_mut "swap allowed on a locked slot"                    js/app.js "if(day.locked && day.locked[m]){ showToast(t('toastSlotLocked'), 'info', 'slot'); return false; }" ""
run_mut "focus not restored after swap/lock"               js/app.js "if(again && again.focus) again.focus();" ""
run_mut "lock button loses aria-pressed"                   js/app.js "aria-pressed=\"\${slot.locked ? 'true' : 'false'}\" " ""
run_mut "lock map mutated in place (no copy-on-write)"     js/app.js "const map = Object.assign({}, day.locked);" "const map = day.locked || {};"
run_mut "free-slot check always true"                      js/app.js "const hasFreeSlot = (m) => { for(let w = 0; w < 4; w++) for(let i = 0; i < 7; i++) if(!lockedAt(w, i, m)) return true; return false; };" "const hasFreeSlot = (m) => true;"
run_mut "toast coalescing removed"                         js/app.js "if(key) toastQueue = toastQueue.filter(q => q.key !== key);" ""
run_mut "lock toasts lose their coalescing key"            js/app.js "showToast(t(nowLocked ? 'toastLocked' : 'toastUnlocked'), 'info', 'slot');" "showToast(t(nowLocked ? 'toastLocked' : 'toastUnlocked'), 'info');"
run_mut "restore drops locks (refreshWeeks)"               js/nutrition.js "const out = Object.assign({}, day);" "const out = { day: day.day };"
run_mut "today card loses its swap/lock buttons"           js/app.js "{ w: info.weekIndex, d: info.dayIndex, m, day: today.day, locked: !!(today.locked && today.locked[m]) }" "null"
run_mut "snack mode ignored (never plans a snack)"          js/app.js "function activeMeals(){ return snackOn() ? MEAL_ORDER : ['breakfast', 'lunch', 'dinner']; }" "function activeMeals(){ return ['breakfast', 'lunch', 'dinner']; }"
run_mut "sweet mode lets savoury snacks in"                  js/app.js "if(state.snackMode === 'sweet') return d.kind === 'sweet';" "if(state.snackMode === 'sweet') return true;"
run_mut "savoury mode lets sweets in"                        js/app.js "if(state.snackMode === 'savoury') return d.kind !== 'sweet';" "if(state.snackMode === 'savoury') return true;"
run_mut "grocery list forgets the snack"                     js/app.js "    days.forEach(d=>{
      mealsOf(d).forEach(m=>{" "    days.forEach(d=>{
      ['breakfast','lunch','dinner'].forEach(m=>{"
run_mut "nutrition totals forget the snack"                  js/app.js "return mealsOf(day).reduce((sum, m) => sum + day[m].calories, 0);" "return ['breakfast','lunch','dinner'].reduce((sum, m) => sum + (day[m] ? day[m].calories : 0), 0);"
run_mut "calendar export forgets the snack"                  js/app.js "    mealsOf(day).forEach(meal=>{
      const dish = day[meal];" "    ['breakfast','lunch','dinner'].forEach(meal=>{
      const dish = day[meal];"
run_mut "snack time input not wired"                         js/app.js "['breakfast','lunch','snack','dinner'].forEach(meal=>{
  document.getElementById(meal + 'Time')" "['breakfast','lunch','dinner'].forEach(meal=>{
  document.getElementById(meal + 'Time')"
run_mut "snack mode not saved with the plan"                 js/app.js "lightOnly: state.lightOnly, snackMode: state.snackMode," "lightOnly: state.lightOnly,"
run_mut "old plans (no snack time) break the calendar"       js/app.js "state.times = Object.assign({}, DEFAULT_TIMES, saved.filters.times);" "state.times = saved.filters.times || state.times;"
run_mut "WhatsApp forgets the snack"                         js/app.js "    ...mealsOf(today).map(m => \`\${MEAL_EMOJI[m]} \${CURRENT_MEAL_LABELS[m]}: \${today[m].name}\`)," "    ...['breakfast','lunch','dinner'].map(m => \`\${MEAL_EMOJI[m]} \${CURRENT_MEAL_LABELS[m]}: \${today[m].name}\`),"
run_mut "reset leaves the snack mode on"                     js/app.js "  setPillGroupValue('snackFilter', 'off');" ""
run_mut "light limit for snacks makes the pool empty"        js/nutrition.js "snack: 250 }" "snack: 10 }"
run_mut "exclusion list omits snacks"                        js/app.js "  const meals = MEAL_ORDER;" "  const meals = ['breakfast', 'lunch', 'dinner'];"
run_mut "snack fat allowance not scaled down"                js/nutrition.js "const SNACK_FAT_SCALE = 0.6;" "const SNACK_FAT_SCALE = 1;"
run_mut "today card forgets the snack"                       js/app.js "\${mealsOf(today).map(m => dishRowHTML(CURRENT_MEAL_LABELS[m], today[m], m," "\${['breakfast','lunch','dinner'].map(m => dishRowHTML(CURRENT_MEAL_LABELS[m], today[m], m,"
run_mut "snack row label not translated"                     js/i18n.js 'hi: { breakfast:"नाश्ता", lunch:"दोपहर का खाना", snack:"शाम का नाश्ता", dinner:"रात का खाना" },' 'hi: { breakfast:"नाश्ता", lunch:"दोपहर का खाना", snack:"Evening Snack", dinner:"रात का खाना" },'
echo
echo "Mutations caught: $caught / $total"
if [ "$unapplied" -gt 0 ]; then echo "WARNING: $unapplied mutation(s) could NOT be applied (stale target text) — they were not tested"; exit 1; fi
