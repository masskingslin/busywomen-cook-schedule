const fs = require('fs');
const path = require('path');
const { createApp, makeChecker, sleep, waitFor, HTML, BASE } = require('./harness.js');
const check = makeChecker();
const section = (name) => console.log('\n--- ' + name + ' ---');

const SRC = {
  i18n: fs.readFileSync(path.join(BASE, 'js/i18n.js'), 'utf8'),
  app: fs.readFileSync(path.join(BASE, 'js/app.js'), 'utf8'),
  css: fs.readFileSync(path.join(BASE, 'css/styles.css'), 'utf8'),
  sw: fs.readFileSync(path.join(BASE, 'sw.js'), 'utf8'),
};
const { TRANSLATIONS, DAY_NAMES_I18N } = new Function(SRC.i18n + '; return {TRANSLATIONS, DAY_NAMES_I18N};')();
const MEALS = ['breakfast', 'lunch', 'dinner'];

function fakeWeeks(){
  const dish = (name, meal) => ({ name, meal, category: 'veg', effort: 1, time: 10, calories: 250, ingredients: [{ name: 'Rice', qty: 1, unit: 'cup' }] });
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day => ({
    day, breakfast: dish('Seeded Breakfast', 'breakfast'), lunch: dish('Seeded Lunch', 'lunch'), dinner: dish('Seeded Dinner', 'dinner') }));
  return [days, days, days, days];
}
const defaultFilters = { diet: 'all', maxEffort: 3, portion: 2, quickOnly: false, lightOnly: false, budgetPicks: false, times: { breakfast: '08:00', lunch: '13:00', dinner: '20:00' } };

async function main(){
  // =====================================================================
  section('A. Boot, data integrity, translation integrity');
  let app = createApp();
  check('scripts boot with no errors', true);
  check('clock populated', app.el.liveDate.textContent.length > 0 && app.el.liveTime.textContent.length > 0);
  check('menu has grown well past the original 110 dishes', app.evalIn('DISHES.length') >= 200);
  check('every dish has numeric calories', app.evalIn('DISHES.every(d => typeof d.calories === "number")'));
  check('every dish has ingredients with qty+unit', app.evalIn('DISHES.every(d => d.ingredients.length && d.ingredients.every(i => i.name && i.qty > 0 && i.unit))'));
  check('kids section rendered on load', app.el.kidsView.innerHTML.includes('kid-card'));
  const enKeys = Object.keys(TRANSLATIONS.en);
  check('hi has exactly the same keys as en', JSON.stringify(Object.keys(TRANSLATIONS.hi).sort()) === JSON.stringify([...enKeys].sort()));
  check('ta has exactly the same keys as en', JSON.stringify(Object.keys(TRANSLATIONS.ta).sort()) === JSON.stringify([...enKeys].sort()));
  check('no empty translation values', ['en','hi','ta'].every(l => Object.values(TRANSLATIONS[l]).every(v => typeof v === 'string' && v.trim())));
  const htmlKeys = [...new Set([...HTML.matchAll(/data-i18n(?:-placeholder)?="([A-Za-z0-9]+)"/g)].map(m => m[1]))];
  check('every data-i18n key used in index.html exists in en', htmlKeys.every(k => k in TRANSLATIONS.en));
  const jsKeys = [...new Set([...SRC.app.matchAll(/(?<![A-Za-z])t\('([A-Za-z0-9]+)'\)/g)].map(m => m[1]))];
  check('every t(\'key\') used in app.js exists in en', jsKeys.every(k => k in TRANSLATIONS.en));
  const decodeEnt = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&middot;/g, '·').replace(/&times;/g, '×');
  const squash = (s) => decodeEnt(s).replace(/\s+/g, ' ').trim();
  const drift = [];
  for(const m of HTML.matchAll(/<([a-z0-9]+)\b[^>]*?data-i18n="([A-Za-z0-9]+)"[^>]*>([\s\S]*?)<\/\1>/g)){
    const shown = /^effortLegend/.test(m[2]) ? squash(m[3]) : squash(m[3].replace(/<[^>]+>/g, ''));
    if(shown !== squash(TRANSLATIONS.en[m[2]])) drift.push(m[2]);
  }
  check('English strings in i18n.js equal the text shipped in index.html (no visible change for English users at boot)' + (drift.length ? '  DRIFT: ' + drift.join(', ') : ''), drift.length === 0);
  check('placeholders {q}/{day}/{generate} survive in all languages',
    ['hi','ta'].every(l => TRANSLATIONS[l].searchNoMatch.includes('{q}') && TRANSLATIONS[l].waPlanOf.includes('{day}') && TRANSLATIONS[l].emptyState.includes('{generate}')));

  // =====================================================================
  section('B. Core flow: generate, today card, tabs, modals, share, calendar, reset');
  app.el.generateBtn.click();
  check('floating bar visible after generate', !app.el.floatingActionBar.classList.contains('hidden'));
  check('28 day cards rendered (4 weeks x 7)', (app.el.scheduleOutput.innerHTML.match(/class="day-card/g) || []).length === 28);
  check('exactly one day card marked today', (app.el.scheduleOutput.innerHTML.match(/day-card is-today/g) || []).length === 1);
  check('today card populated', app.el.todaySlot.innerHTML.includes('today-card'));
  check('no dish repeats within any week, per meal',
    app.evalIn('lastWeeks.every(w => ["breakfast","lunch","dinner"].every(m => new Set(w.map(d => d[m].name)).size === 7))'));
  check('every meal slot filled', app.evalIn('lastWeeks.every(w => w.every(d => d.breakfast && d.lunch && d.dinner))'));

  app.el.tabKids.click();
  check('kids tab: view switched + bar hidden', app.el.kidsView.style.display === 'block' && app.el.floatingActionBar.classList.contains('hidden'));
  app.el.tabSchedule.click();
  check('schedule tab: bar visible again', !app.el.floatingActionBar.classList.contains('hidden'));

  app.el.openGroceryBtn.click();
  check('grocery modal opens with items', !app.el.groceryModal.classList.contains('hidden') && app.el.groceryListContent.innerHTML.includes('grocery-item'));
  const gHtml = app.el.groceryListContent.innerHTML;
  app.all.find(e => e._classes.has('close-modal') && e.dataset.target === 'groceryModal').click();
  check('grocery modal closes', app.el.groceryModal.classList.contains('hidden'));
  app.el.openPrepBtn.click();
  check('prep modal opens with checklist', !app.el.prepModal.classList.contains('hidden') && app.el.prepListContent.innerHTML.includes('prep-item'));

  app.el.shareWhatsAppBtn.click();
  check('WhatsApp share opens wa.me link', app.state.opened.some(u => u.startsWith('https://wa.me/?text=')));
  app.el.exportCalendarBtn.click();
  const ics = app.anchorsClicked.find(a => a.download === 'busywomen-cook-schedule.ics');
  check('calendar export downloads an .ics file', !!ics);
  const icsText = ics ? app.blobs.get(ics.href).parts[0] : '';
  check('.ics has 84 events (28 days x 3 meals) and valid wrapper',
    (icsText.match(/BEGIN:VEVENT/g) || []).length === 84 && icsText.startsWith('BEGIN:VCALENDAR') && icsText.trim().endsWith('END:VCALENDAR'));
  check('.ics includes the 30-minute reminder alarm by default', icsText.includes('TRIGGER:-PT30M'));

  app.pills('dietFilter').find(p => p.dataset.value === 'veg').click();
  app.el.resetPreferencesBtn.click();
  check('reset restores diet to "all"', app.evalIn('state.diet') === 'all');

  // =====================================================================
  section('C. Filters');
  app = createApp();
  app.pills('dietFilter').find(p => p.dataset.value === 'veg').click();
  app.el.generateBtn.click();
  check('veg filter -> every scheduled dish is veg', app.evalIn('lastWeeks.flat().every(d => ["breakfast","lunch","dinner"].every(m => d[m].category === "veg"))'));

  app = createApp();
  check('light filter: every dish is within its meal\'s LIGHT_LIMIT, and each pool keeps >= 7 dishes (a no-repeat week)',
    app.evalIn('(function(){ state.lightOnly = true; const r = ["breakfast","lunch","dinner"].every(m => { const p = filteredPool(m); return p.length >= 7 && p.every(d => d.calories <= LIGHT_LIMIT[m]); }); state.lightOnly = false; return r; })()'));
  check('quick filter: every dish <= 20 min',
    app.evalIn('(function(){ state.quickOnly = true; const r = ["breakfast","lunch","dinner"].every(m => filteredPool(m).every(d => d.time <= 20)); state.quickOnly = false; return r; })()'));
  check('effort filter 1: every dish effort 1',
    app.evalIn('(function(){ state.maxEffort = 1; const r = ["breakfast","lunch","dinner"].every(m => filteredPool(m).every(d => d.effort === 1)); state.maxEffort = 3; return r; })()'));
  check('budget picks keeps exactly the cheaper half',
    app.evalIn('(function(){ const full = filteredPool("lunch"); state.budgetPicks = true; const half = filteredPool("lunch"); state.budgetPicks = false; return half.length === Math.ceil(full.length/2) && Math.max(...half.map(costIndex)) <= Math.min(...full.filter(d => !half.includes(d)).map(costIndex)); })()'));
  app.el.budgetPicksToggle.click();
  check('budget toggle click sets state', app.evalIn('state.budgetPicks') === true);
  app.el.budgetPicksToggle.click();

  // Deterministic on purpose: asserting "Poha isn't in a random plan" would pass by
  // luck ~45% of the time even with the filter broken. Instead: prove the dish IS
  // normally available, then shrink the pool to exactly 7 and force the outcome.
  check('baseline: Poha is normally in the breakfast pool', app.evalIn('filteredPool("breakfast").some(d => d.name === "Poha")'));
  app.evalIn('excludedDishes.add("Poha")');
  check('excluded dish is removed from the pool', !app.evalIn('filteredPool("breakfast").some(d => d.name === "Poha")'));
  app.evalIn('excludedDishes.delete("Poha")');
  app.evalIn('(function(){ const all = DISHES.filter(d => d.meal === "breakfast").map(d => d.name); all.slice(7).forEach(n => excludedDishes.add(n)); })()');
  app.el.generateBtn.click();
  const kept = app.evalIn('DISHES.filter(d => d.meal === "breakfast").map(d => d.name).slice(0, 7)');
  check('excluding all but 7 breakfasts forces exactly those 7 into every week',
    app.evalIn(`lastWeeks.every(w => { const s = new Set(w.map(d => d.breakfast.name)); return s.size === 7 && ${JSON.stringify(kept)}.every(n => s.has(n)); })`));
  app.evalIn('excludedDishes.clear()');

  app = createApp();
  // Impossible BY CONSTRUCTION (no North dish is categorised south-indian) — not by a calorie coincidence.
  app.pills('dietFilter').find(p => p.dataset.value === 'south-indian').click();
  app.pills('regionFilter').find(p => p.dataset.value === 'north').click();
  check('precondition: that combination genuinely has no dishes', app.evalIn('["breakfast","lunch","dinner"].every(m => filteredPool(m).length === 0)'));
  app.el.generateBtn.click();
  check('impossible filter combo -> clear empty-state message', app.el.scheduleOutput.innerHTML.includes('empty-state') && app.el.floatingActionBar.classList.contains('hidden'));
  check('impossible filter combo -> error toast', await waitFor(() => app.el.toast.textContent.includes('No matching dishes')));

  // =====================================================================
  section('D. Nutrition + search');
  app = createApp();
  app.el.openNutritionBtn.click();
  check('nutrition needs a plan first', app.el.nutritionModal.classList.contains('hidden'));
  app.el.generateBtn.click();
  app.el.openNutritionBtn.click();
  const nHtml = app.el.nutritionContent.innerHTML;
  check('nutrition modal opens, 28 day bars', !app.el.nutritionModal.classList.contains('hidden') && (nHtml.match(/nutrition-day-row/g) || []).length === 28);
  const todayTotal = app.evalIn('(function(){ const i = getTodayInfo(); const d = lastWeeks[i.weekIndex][i.dayIndex]; return ["breakfast","lunch","dinner"].reduce((s,m) => s + d[m].calories, 0); })()');
  check("'Today' stat equals the real sum of today's 3 meals", nHtml.includes(`<div class="n-value">${todayTotal}</div>`));
  const avg = app.evalIn('Math.round(lastWeeks.flat().reduce((s,d) => s + ["breakfast","lunch","dinner"].reduce((a,m) => a + d[m].calories, 0), 0) / 28)');
  check('daily average stat equals the real mean', nHtml.includes(`<div class="n-value">${avg}</div>`));

  const row = (n, i) => { const r = app.doc.createElement('div'); r._classes.add('meal-row'); r._fake = { '.meal-name': { textContent: n }, '.ingredients-list': { textContent: i } }; return r; };
  const r1 = row('Palak Paneer & Roti', 'Needs: Spinach, Paneer'), r2 = row('Poha', 'Needs: Poha, Peanuts');
  app.el.scheduleOutput._fakeRows = [r1, r2];
  app.el.dishSearchInput.value = 'paneer'; app.el.dishSearchInput.dispatch('input');
  check('search matches ingredient text', r1._classes.has('search-match') && r2._classes.has('search-dim'));
  app.el.dishSearchInput.value = 'zzzz'; app.el.dishSearchInput.dispatch('input');
  check('search no-results message shown with the term', !app.el.searchNoResults.classList.contains('hidden') && app.el.searchNoResults.textContent.includes('zzzz'));
  app.el.dishSearchInput.value = ''; app.el.dishSearchInput.dispatch('input');
  check('clearing search hides message and clears highlights', app.el.searchNoResults.classList.contains('hidden') && !r1._classes.has('search-match'));
  app.el.jumpTodayBtn.click();
  check('jump-to-today runs without error', true);

  // =====================================================================
  section('E. My Plans, clear, restore-on-load');
  app = createApp();
  app.el.generateBtn.click();
  check('current plan auto-saved to localStorage', !!(app.json('bwcs_last_plan') && app.json('bwcs_last_plan').weeks.length === 4));
  app.el.savePlanBtn.click();
  check('Save plan stores a named entry', (app.json('bwcs_my_plans') || []).length === 1 && app.json('bwcs_my_plans')[0].name === 'Test Plan');
  app.el.openMyPlansBtn.click();
  check('My Plans modal lists the saved plan', app.el.myPlansList.innerHTML.includes('Test Plan'));
  app.el.clearSavedPlanBtn.click();
  check('Clear removes the auto-saved plan but keeps My Plans', app.json('bwcs_last_plan') === null && (app.json('bwcs_my_plans') || []).length === 1);
  check('Clear resets the screen to the empty state', app.el.scheduleOutput.innerHTML.includes('empty-state') && app.el.floatingActionBar.classList.contains('hidden'));

  app = createApp({ seed: { bwcs_last_plan: { weeks: fakeWeeks(), filters: defaultFilters, savedAt: Date.now() } } });
  check('saved plan is restored and rendered on load', app.el.scheduleOutput.innerHTML.includes('Seeded Breakfast'));
  check('restoring a plan shows the bar again', !app.el.floatingActionBar.classList.contains('hidden'));

  // =====================================================================
  section('F. Themes');
  app = createApp();
  const sw = (t) => app.swatches().find(s => s.dataset.theme === t);
  sw('forest').click();
  check('preset applies data-theme', app.htmlRoot.getAttribute('data-theme') === 'forest');
  check('preset swatch aria-pressed=true, previous cleared', sw('forest').getAttribute('aria-pressed') === 'true' && sw('teal').getAttribute('aria-pressed') === 'false');
  const custom = sw('custom');
  check('custom swatch is a <label> carrying data-theme="custom"', custom.tagName === 'LABEL' && custom.dataset.theme === 'custom');
  custom.click();
  check('clicking the custom <label> does not corrupt the theme', app.htmlRoot.getAttribute('data-theme') === 'forest');
  app.el.customColorInput.value = '#AA33CC'; app.el.customColorInput.dispatch('input');
  check('custom colour sets --turmeric and drops preset', app.htmlRoot._style['--turmeric'] === '#AA33CC' && app.htmlRoot.getAttribute('data-theme') === undefined);
  check('custom swatch becomes the active one', custom._classes.has('active') && !sw('forest')._classes.has('active'));
  check('custom colour + theme persisted', app.json('bwcs_custom_color') === '#AA33CC' && app.json('bwcs_theme') === 'custom');
  app = createApp({ seed: { bwcs_theme: 'custom', bwcs_custom_color: '#112233' } });
  check('custom theme restored on load', app.htmlRoot._style['--turmeric'] === '#112233');
  app = createApp({ seed: { bwcs_theme: 'lavender' } });
  check('preset theme restored on load', app.htmlRoot.getAttribute('data-theme') === 'lavender');
  check('all 7 presets + custom have CSS or handling', ['berry','ocean','mono','sunset','forest','lavender'].every(t => SRC.css.includes(`:root[data-theme="${t}"]`)));

  // =====================================================================
  section('G. Install App + offline');
  app = createApp();
  check('install button hidden initially', app.el.installAppBtn.classList.contains('hidden'));
  let prompted = false;
  app.fire('beforeinstallprompt', { preventDefault(){}, prompt(){ prompted = true; }, userChoice: Promise.resolve({ outcome: 'accepted' }) });
  check('beforeinstallprompt reveals the button', !app.el.installAppBtn.classList.contains('hidden'));
  app.el.installAppBtn.click(); await sleep(20);
  check('clicking Install triggers the native prompt', prompted);

  app = createApp({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)' });
  check('iOS: button shown without any install event', !app.el.installAppBtn.classList.contains('hidden'));
  app.el.installAppBtn.click();
  check('iOS: shows Add-to-Home-Screen instructions', await waitFor(() => app.el.toast.textContent.includes('Add to Home Screen')));

  app = createApp({ standalone: true });
  check('already installed: button hidden, no install listener registered', app.el.installAppBtn.classList.contains('hidden') && !(app.listeners.beforeinstallprompt || []).length);

  app = createApp();
  check('offline banner hidden while online', app.el.offlineIndicator.classList.contains('hidden'));
  app.sb.navigator.onLine = false; app.fire('offline');
  check('offline banner appears', !app.el.offlineIndicator.classList.contains('hidden'));
  app.sb.navigator.onLine = true; app.fire('online');
  check('offline banner clears when back online', app.el.offlineIndicator.classList.contains('hidden'));
  // Derived from index.html (not hard-coded) so this can never go stale when versions are bumped.
  const htmlVer = (file) => (HTML.match(new RegExp(file.replace('.', '\\.') + '\\?v=(\\d+)')) || [])[1];
  const versioned = ['css/styles.css', 'js/i18n.js', 'js/data.js', 'js/nutrition.js', 'js/app.js'];
  check('service worker precaches every versioned asset at the SAME version index.html loads',
    versioned.every(f => htmlVer(f) && SRC.sw.includes(`./${f}?v=${htmlVer(f)}`)));
  const assets = [...SRC.sw.matchAll(/'\.\/([^']+?)(?:\?v=\d+)?'/g)].map(m => m[1]).filter(a => a && !a.startsWith('-'));
  check('every file the service worker precaches really exists', assets.every(a => fs.existsSync(path.join(BASE, a))));

  // =====================================================================
  section('H. Accessibility');
  check('skip link targets a focusable #mainContent', /href="#mainContent"/.test(HTML) && /id="mainContent" tabindex="-1"/.test(HTML));
  check('time inputs are wrapped in <label for>', ['breakfastTime','lunchTime','dinnerTime'].every(i => HTML.includes(`<label class="time-field" for="${i}">`)));
  check('search input has a label', /<label for="dishSearchInput" class="visually-hidden"/.test(HTML));
  check('5 modals: role=dialog + aria-modal + labelledby -> real heading',
    ['groceryModal','prepModal','nutritionModal','myPlansModal','excludedModal'].every(id => HTML.includes(`id="${id}" class="modal-overlay hidden" role="dialog" aria-modal="true" aria-labelledby="${id}Title"`) && HTML.includes(`<h3 id="${id}Title"`)));
  check('all 5 × close buttons have aria-label', (HTML.match(/class="close-modal"[^>]*aria-label="Close"/g) || []).length === 5);
  check('tab semantics', /role="tablist"/.test(HTML) && (HTML.match(/role="tab"/g) || []).length === 2);
  check('radiogroups for exclusive choices (diet, region, snack, effort, portion, language) with 22 radios', (HTML.match(/role="radiogroup"/g) || []).length === 6 && (HTML.match(/role="radio"/g) || []).length === 22);
  check(':focus-visible ring + skip-link + visually-hidden CSS', SRC.css.includes(':focus-visible') && SRC.css.includes('.skip-link') && SRC.css.includes('.visually-hidden'));
  check('<html lang> starts as en', /<html lang="en">/.test(HTML));
  check('language buttons carry their own lang attribute', /data-lang="hi"[^>]*lang="hi"/.test(HTML) && /data-lang="ta"[^>]*lang="ta"/.test(HTML));

  app = createApp();
  const veg = app.pills('dietFilter').find(p => p.dataset.value === 'veg'); veg.click();
  check('pill click moves aria-checked', veg.getAttribute('aria-checked') === 'true' && app.pills('dietFilter')[0].getAttribute('aria-checked') === 'false');
  app.el.budgetPicksToggle.click();
  check('budget toggle aria-pressed flips', app.el.budgetPicksToggle.getAttribute('aria-pressed') === 'true');
  app.el.tabKids.click();
  check('tab switch updates aria-selected', app.el.tabKids.getAttribute('aria-selected') === 'true' && app.el.tabSchedule.getAttribute('aria-selected') === 'false');
  app.el.tabSchedule.click();
  app.el.resetPreferencesBtn.click();
  check('reset re-syncs aria-checked and aria-pressed', app.pills('dietFilter')[0].getAttribute('aria-checked') === 'true' && app.el.budgetPicksToggle.getAttribute('aria-pressed') === 'false');

  app.el.generateBtn.click();
  app.el.openGroceryBtn.focus();
  app.el.openGroceryBtn.click();
  const foc = app.el.groceryModal.querySelectorAll('button, [href], input');
  check('opening a modal moves focus to its first control', app.doc.activeElement === foc[0]);
  app.doc.activeElement = foc[foc.length - 1];
  app.el.groceryModal.dispatch('keydown', { key: 'Tab', shiftKey: false });
  check('Tab on last control wraps to first (focus trap)', app.doc.activeElement === foc[0]);
  app.el.groceryModal.dispatch('keydown', { key: 'Tab', shiftKey: true });
  check('Shift+Tab on first control wraps to last', app.doc.activeElement === foc[foc.length - 1]);
  app.el.groceryModal.dispatch('keydown', { key: 'Escape' });
  check('Escape closes the modal', app.el.groceryModal.classList.contains('hidden'));
  check('focus returns to the opener', app.doc.activeElement === app.el.openGroceryBtn);

  // =====================================================================
  section('I. Print / PDF');
  app = createApp();
  app.el.printPlanBtn.click();
  check('print before generating does nothing', app.state.printed === 0);
  app.el.generateBtn.click();
  app.el.printPlanBtn.click();
  check('print calls window.print() once', app.state.printed === 1);
  check('print header gets a generated-date line', /^Generated /.test(app.el.printGeneratedDate.textContent));
  const printCss = SRC.css.slice(SRC.css.indexOf('@media print'));
  check('@media print exists', SRC.css.includes('@media print'));
  check('print CSS hides controls, tabs, floating bar, modals, kids view, language row',
    ['.controls-card', '.tab-bar', '.floating-actions', '.modal-overlay', '#kidsView', '.lang-row', '.theme-row'].every(s => printCss.includes(s)));
  check('print CSS hides live Amazon buy buttons and forces black-on-white', printCss.includes('.buy-row{ display:none') && /background:#fff/.test(printCss));
  check('print-only header is hidden on screen', /\.print-only-header\{ display:none; \}/.test(SRC.css));

  // =====================================================================
  section('J. Backup & restore');
  app = createApp();
  app.el.generateBtn.click();
  app.el.savePlanBtn.click();
  app.evalIn('excludedDishes.add("Poha"); storageSet(STORE.EXCLUDED, [...excludedDishes]);');
  app.swatches().find(s => s.dataset.theme === 'forest').click();
  app.el.exportBackupBtn.click();
  const dl = app.anchorsClicked.filter(a => /^busywomen-cook-schedule-backup-\d{4}-\d{2}-\d{2}\.json$/.test(a.download)).pop();
  check('export downloads a dated .json file', !!dl);
  const backup = JSON.parse(app.blobs.get(dl.href).parts[0]);
  check('backup envelope: app id + format version + timestamp', backup.app === 'busywomen-cook-schedule' && backup.formatVersion === 1 && !isNaN(Date.parse(backup.exportedAt)));
  check('backup contains plan, saved plans, exclusions, theme', backup.data.lastPlan.weeks.length === 4 && backup.data.myPlans.length === 1 && backup.data.excludedDishes.includes('Poha') && backup.data.theme === 'forest');
  const backupText = JSON.stringify(backup);

  const importInto = async (a, content) => {
    a.el.importBackupFile.files = [{ name: 'b.json', _content: content }];
    a.el.importBackupFile.dispatch('change');
    await sleep(40);
  };
  app = createApp();                                   // "new phone"
  await importInto(app, backupText);
  check('import writes saved plans to storage', (app.json('bwcs_my_plans') || []).length === 1);
  check('import applies exclusions to the running app', app.evalIn('excludedDishes.has("Poha")') === true);
  check('import applies the theme immediately', app.htmlRoot.getAttribute('data-theme') === 'forest');
  check('import renders the restored plan immediately', app.el.scheduleOutput.innerHTML.includes('day-card') && !app.el.floatingActionBar.classList.contains('hidden'));
  check('import shows success toast and resets the file input', await waitFor(() => app.el.toast.textContent.includes('imported')) && app.el.importBackupFile.value === '');
  check('imported exclusions really take effect in the dish pool', !app.evalIn('filteredPool("breakfast").some(d => d.name === "Poha")'));

  app = createApp({ seed: { bwcs_excluded_dishes: ['Upma'] } });
  await importInto(app, '{this is not json');
  check('invalid JSON is rejected with a toast', await waitFor(() => app.el.toast.textContent.includes('valid JSON')));
  check('invalid JSON leaves existing data untouched', JSON.stringify(app.json('bwcs_excluded_dishes')) === '["Upma"]');
  app = createApp({ seed: { bwcs_excluded_dishes: ['Upma'] } });
  await importInto(app, JSON.stringify({ app: 'some-other-app', data: {} }));
  check('a different app\'s JSON is rejected', await waitFor(() => app.el.toast.textContent.includes("doesn't look like")));
  check('rejected file leaves data untouched', JSON.stringify(app.json('bwcs_excluded_dishes')) === '["Upma"]');
  app = createApp({ seed: { bwcs_excluded_dishes: ['Upma'] }, confirmValue: false });
  await importInto(app, backupText);
  check('declining the overwrite confirmation changes nothing', JSON.stringify(app.json('bwcs_excluded_dishes')) === '["Upma"]');
  app = createApp();
  await importInto(app, JSON.stringify({ app: 'busywomen-cook-schedule', formatVersion: 1, data: { myPlans: 'oops', excludedDishes: null } }));
  check('malformed fields inside a valid envelope degrade safely (no crash)', Array.isArray(app.json('bwcs_my_plans')) && Array.isArray(app.json('bwcs_excluded_dishes')));

  // =====================================================================
  section('K. Multi-language (English / हिन्दी / தமிழ்)');
  app = createApp();
  const taggedEls = () => app.all.filter(e => e.hasAttribute('data-i18n'));
  const HTMLKEYS = new Set(['effortLegend1', 'effortLegend2', 'effortLegend3']);
  const allTranslated = (lang) => taggedEls().every(e => {
    const k = e.getAttribute('data-i18n');
    return (HTMLKEYS.has(k) ? e.innerHTML : e.textContent) === TRANSLATIONS[lang][k];
  });
  check('English: every tagged element equals its en string', allTranslated('en'));

  const hi = app.langBtns().find(b => b.dataset.lang === 'hi'), ta = app.langBtns().find(b => b.dataset.lang === 'ta'), en = app.langBtns().find(b => b.dataset.lang === 'en');
  hi.click();
  check('Hindi: <html lang> updated', app.htmlRoot.lang === 'hi');
  check(`Hindi: all ${taggedEls().length} tagged elements show their Hindi string`, allTranslated('hi'));
  check('Hindi: search placeholder translated', app.el.dishSearchInput.placeholder === TRANSLATIONS.hi.searchPlaceholder);
  check('Hindi: language buttons expose aria-checked', hi.getAttribute('aria-checked') === 'true' && en.getAttribute('aria-checked') === 'false');
  check('Hindi: choice persisted', app.json('bwcs_lang') === 'hi');
  check('Hindi: empty state translated with bold button name', app.el.scheduleOutput.innerHTML.includes('<b>' + TRANSLATIONS.hi.generateBtn + '</b>') && !app.el.scheduleOutput.innerHTML.includes('{generate}'));
  check('Hindi: category labels mutated in place', app.evalIn('CAT_LABEL.veg') === 'शाकाहारी' && app.evalIn('CAT_LABEL["south-indian"]') === 'दक्षिण भारतीय');
  check('Hindi: kids section translated', app.el.kidsView.innerHTML.includes(TRANSLATIONS.hi.kidsTitle) && app.el.kidsView.innerHTML.includes(TRANSLATIONS.hi.kidsBuyBtn));

  app.el.generateBtn.click();
  const sched = app.el.scheduleOutput.innerHTML;
  check('Hindi schedule: Hindi weekday names', DAY_NAMES_I18N.hi.every(d => sched.includes(d)));
  check('Hindi schedule: no English weekday names leaked', !/>(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)</.test(sched));
  check('Hindi schedule: translated "Week" + meal labels + tags',
    sched.includes(TRANSLATIONS.hi.weekWord + ' 1') && sched.includes('नाश्ता') && sched.includes(TRANSLATIONS.hi.needsPrefix) && sched.includes('शाकाहारी'));
  check("Hindi schedule: today's marker is translated (CSS attr, not hard-coded English)", sched.includes('data-today-tag=" ' + TRANSLATIONS.hi.todayTag + '"'));
  check('CSS reads the "today" label from the attribute', SRC.css.includes('content:attr(data-today-tag)') && !SRC.css.includes('content:" · today"'));
  const firstDish = app.evalIn('lastWeeks[0][0].breakfast.name');
  check('dish names stay in English under Hindi (by design)', sched.includes(`>${firstDish}<`));
  check('Hindi today card: translated eyebrow', app.el.todaySlot.innerHTML.includes(TRANSLATIONS.hi.todayEyebrow));
  check('Hindi toast on generate', await waitFor(() => app.el.toast.textContent.includes(TRANSLATIONS.hi.toastScheduleGenerated)));

  app.el.shareWhatsAppBtn.click();
  const wa = decodeURIComponent(app.state.opened.pop().replace('https://wa.me/?text=', ''));
  check('Hindi WhatsApp message uses translated title + meal labels', wa.includes(TRANSLATIONS.hi.waTitle) && wa.includes('नाश्ता') && !wa.includes('Breakfast'));

  app.el.openNutritionBtn.click();
  check('Hindi nutrition chart uses full Hindi day names (not sliced mid-character)', DAY_NAMES_I18N.hi.some(d => app.el.nutritionContent.innerHTML.includes(d)));

  ta.click();
  check('Tamil: <html lang> + persisted', app.htmlRoot.lang === 'ta' && app.json('bwcs_lang') === 'ta');
  check(`Tamil: all ${taggedEls().length} tagged elements show their Tamil string`, allTranslated('ta'));
  check('Tamil: already-generated schedule re-rendered in place (no regenerate needed)', DAY_NAMES_I18N.ta.every(d => app.el.scheduleOutput.innerHTML.includes(d)) && !app.el.scheduleOutput.innerHTML.includes('सोमवार'));
  check('Tamil: the same plan is kept (dishes unchanged by switching language)', app.el.scheduleOutput.innerHTML.includes(`>${firstDish}<`));

  en.click();
  check('Back to English: all elements restored', allTranslated('en') && app.htmlRoot.lang === 'en');
  check('Back to English: weekday names restored, no Tamil/Hindi left', DAY_NAMES_I18N.en.every(d => app.el.scheduleOutput.innerHTML.includes(d)) && !/[\u0900-\u097F\u0B80-\u0BFF]/.test(app.el.scheduleOutput.innerHTML));
  check('Back to English: category labels restored', app.evalIn('CAT_LABEL.veg') === 'Veg');
  check('t() falls back to the key for an unknown key', app.evalIn('t("definitelyNotAKey")') === 'definitelyNotAKey');
  check('applyLanguage() with an unsupported code falls back to English', (app.evalIn('applyLanguage("xx")'), app.htmlRoot.lang === 'en'));

  app = createApp({ seed: { bwcs_lang: 'ta', bwcs_last_plan: { weeks: fakeWeeks(), filters: defaultFilters, savedAt: Date.now() } } });
  check('saved language restored on load', app.htmlRoot.lang === 'ta' && allTranslated('ta'));
  check('restored plan renders in the restored language on first paint', DAY_NAMES_I18N.ta.every(d => app.el.scheduleOutput.innerHTML.includes(d)) && app.el.scheduleOutput.innerHTML.includes('Seeded Breakfast'));
  check('restore toast is translated', await waitFor(() => app.el.toast.textContent.includes(TRANSLATIONS.ta.toastRestored)));
  check('Tamil kids section on first paint', app.el.kidsView.innerHTML.includes(TRANSLATIONS.ta.kidsTitle));

  app = createApp({ seed: { bwcs_lang: 'ta' } });
  app.el.openMyPlansBtn.click();
  app.el.savePlanBtn.click();
  check('Tamil: "generate first" toast for save-without-plan', await waitFor(() => app.el.toast.textContent.includes(TRANSLATIONS.ta.toastGenerateFirst)));

  // =====================================================================
  section('M. Regional cuisine: data quality, filter, persistence, labels');
  app = createApp();
  const REG = ['north', 'west', 'east', 'south'];
  check('every dish has a valid region and a cuisine', app.evalIn('DISHES.every(d => ["north","west","east","south","pan"].includes(d.region) && typeof d.cuisine === "string" && d.cuisine.length)'));
  check('dish names are unique', app.evalIn('new Set(DISHES.map(d => d.name)).size === DISHES.length'));
  check('every ingredient name uses exactly ONE unit across all dishes (else grocery lines split)',
    app.evalIn('(function(){ const u = {}; return DISHES.filter(d => !d.readymade).every(d => d.ingredients.every(i => (u[i.name] = u[i.name] || i.unit) === i.unit)); })()'));
  check('every quantity is positive', app.evalIn('DISHES.every(d => d.ingredients.every(i => i.qty > 0))'));
  check('each cuisine belongs to exactly one region (no Bengali dish tagged west, etc.)',
    app.evalIn('(function(){ const m = {}; DISHES.forEach(d => { (m[d.cuisine] = m[d.cuisine] || new Set()).add(d.region); }); return Object.values(m).every(s => s.size === 1); })()'));
  for(const r of REG){
    const counts = MEALS.map(m => app.evalIn(`DISHES.filter(d => d.region === "${r}" && d.meal === "${m}").length`));
    check(`${r}: at least 10 dishes for every meal (${counts.join('/')})`, counts.every(n => n >= 10));
  }
  check('menu covers 20+ distinct cuisines', app.evalIn('new Set(DISHES.map(d => d.cuisine)).size') >= 20);
  check('the regions named in the UI match the data', JSON.stringify(app.evalIn('REGIONS')) === JSON.stringify(REG));

  check('region filter: every pool contains ONLY that region, and is never empty',
    REG.every(r => app.evalIn(`(function(){ state.region = "${r}"; const ok = ["breakfast","lunch","dinner"].every(m => { const p = filteredPool(m); return p.length >= 10 && p.every(d => d.region === "${r}"); }); state.region = "all"; return ok; })()`)));
  check('"pan" dishes are excluded under a specific region but present under All India',
    app.evalIn('(function(){ const all = filteredPool("lunch").some(d => d.region === "pan"); state.region = "west"; const w = filteredPool("lunch").some(d => d.region === "pan"); state.region = "all"; return all && !w; })()'));

  const regionPill = (v) => app.pills('regionFilter').find(p => p.dataset.value === v);
  check('region pills: All India, North, West, East, South', JSON.stringify(app.pills('regionFilter').map(p => p.dataset.value)) === JSON.stringify(['all', ...REG]));
  regionPill('west').click();
  check('clicking a region pill sets state and aria-checked', app.evalIn('state.region') === 'west' && regionPill('west').getAttribute('aria-checked') === 'true' && regionPill('all').getAttribute('aria-checked') === 'false');
  app.el.generateBtn.click();
  check('a West plan contains only West dishes (28 days x 3 meals)', app.evalIn('lastWeeks.flat().every(d => ["breakfast","lunch","dinner"].every(m => d[m].region === "west"))'));
  check('...and still never repeats a dish within a week', app.evalIn('lastWeeks.every(w => ["breakfast","lunch","dinner"].every(m => new Set(w.map(d => d[m].name)).size === 7))'));
  check('region choice is saved with the plan', app.json('bwcs_last_plan').filters.region === 'west');
  check('grocery list for a regional plan has no duplicate item names', app.evalIn('(function(){ const g = aggregateGroceries(lastWeeks, 2); return new Set(g.map(i => i.name)).size === g.length; })()'));

  app.pills('dietFilter').find(p => p.dataset.value === 'veg').click();
  app.el.generateBtn.click();
  check('region + diet combine: West + Veg gives only veg West dishes', app.evalIn('lastWeeks.flat().every(d => ["breakfast","lunch","dinner"].every(m => d[m].region === "west" && d[m].category === "veg"))'));
  app.el.resetPreferencesBtn.click();
  check('reset returns region to All India and re-syncs aria', app.evalIn('state.region') === 'all' && regionPill('all').getAttribute('aria-checked') === 'true' && regionPill('west').getAttribute('aria-checked') === 'false');

  const eastPlan = { weeks: fakeWeeks(), filters: Object.assign({}, defaultFilters, { region: 'east' }), savedAt: Date.now() };
  app = createApp({ seed: { bwcs_last_plan: eastPlan } });
  check('saved region is restored on load (state + pill)', app.evalIn('state.region') === 'east' && app.pills('regionFilter').find(p => p.dataset.value === 'east').getAttribute('aria-checked') === 'true');
  app = createApp({ seed: { bwcs_last_plan: { weeks: fakeWeeks(), filters: defaultFilters, savedAt: Date.now() } } });
  check('a plan saved before regions existed loads as All India without crashing', app.evalIn('state.region') === 'all' && app.el.scheduleOutput.innerHTML.includes('Seeded Breakfast'));

  app = createApp();
  const dishWith = (cuisine) => app.evalIn(`JSON.stringify(DISHES.find(d => d.cuisine === "${cuisine}" && !d.readymade))`);
  const rowHtml = (d) => app.evalIn(`dishRowHTML("Lunch", ${d})`);
  check('a regional dish shows its cuisine tag', rowHtml(dishWith('Gujarati')).includes('<span class="tag cuisine">Gujarati</span>'));
  check('Pan-Indian dishes show no cuisine tag', !rowHtml(dishWith('Pan-Indian')).includes('tag cuisine'));
  check('a dish from an older saved plan (no cuisine field) renders without a tag or error', !rowHtml('{"name":"Old Dish","category":"veg","effort":1,"time":10,"calories":200,"ingredients":[]}').includes('tag cuisine'));
  app.langBtns().find(b => b.dataset.lang === 'hi').click();
  check('Hindi: cuisine tag translated', rowHtml(dishWith('Gujarati')).includes('<span class="tag cuisine">गुजराती</span>'));
  app.langBtns().find(b => b.dataset.lang === 'ta').click();
  check('Tamil: cuisine tag translated', rowHtml(dishWith('Bengali')).includes('<span class="tag cuisine">வங்காள</span>'));
  check('an unknown cuisine falls back to its English name', app.evalIn('cuisineLabel("Totally New Cuisine")') === 'Totally New Cuisine');
  const cuisinesInData = app.evalIn('JSON.stringify([...new Set(DISHES.map(d => d.cuisine))].filter(c => c !== "Pan-Indian"))');
  check('every cuisine used in the data has a Hindi AND Tamil label', JSON.parse(cuisinesInData).every(c => app.evalIn(`CUISINE_LABEL_I18N.hi["${c}"] && CUISINE_LABEL_I18N.ta["${c}"]`)));
  app.langBtns().find(b => b.dataset.lang === 'en').click();

  const crow = (n, i, cu) => { const r = app.doc.createElement('div'); r._classes.add('meal-row'); r._fake = { '.meal-name': { textContent: n }, '.ingredients-list': { textContent: i }, '.tag.cuisine': cu ? { textContent: cu } : null }; return r; };
  const g1 = crow('Undhiyu & Puri', 'Needs: Mixed vegetables', 'Gujarati'), g2 = crow('Poha', 'Needs: Poha', 'Maharashtrian');
  app.el.scheduleOutput._fakeRows = [g1, g2];
  app.el.dishSearchInput.value = 'gujarati'; app.el.dishSearchInput.dispatch('input');
  check('search also matches the cuisine tag', g1._classes.has('search-match') && g2._classes.has('search-dim'));

  // =====================================================================
  section('N. Calorie engine: per-ingredient estimates, portion caps, cooking methods');
  app = createApp();
  const est = (o) => app.evalIn('estimateDish(' + JSON.stringify(o) + ')');
  const syn = (ings, method, meal = 'lunch') => ({ name: 'Synthetic', meal, method, ingredients: ings.map(([name, qty, unit]) => ({ name, qty, unit })) });
  // Expected values are worked out by hand here from the documented densities, NOT by calling the engine:
  //   Basmati rice: 1 cup = 185 g x 3.50 kcal/g = 647.5     Ghee: 1 tbsp = 13.5 g x 9.00 = 121.5
  check('hand-computed: rice only + "curry" -> 647.5/2 + 80 fat = 403.75 -> 405', JSON.stringify(est(syn([['Basmati rice', 1, 'cup']], 'curry'))) === JSON.stringify({ total: 405, fromIngredients: 325, fat: 80, method: 'curry' }));
  check('hand-computed: listed ghee already covers the allowance -> no fat added (445)', JSON.stringify(est(syn([['Basmati rice', 1, 'cup'], ['Ghee', 2, 'tbsp']], 'curry'))) === JSON.stringify({ total: 445, fromIngredients: 445, fat: 0, method: 'curry' }));
  check('hand-computed: listed ghee only PARTLY covers it -> topped up, not double counted (505)', JSON.stringify(est(syn([['Basmati rice', 1, 'cup'], ['Ghee', 0.5, 'tbsp']], 'deep'))) === JSON.stringify({ total: 505, fromIngredients: 355, fat: 150, method: 'deep' }));
  check('method "none" adds no fat', est(syn([['Basmati rice', 1, 'cup']], 'none')).fat === 0 && est(syn([['Basmati rice', 1, 'cup']], 'none')).total === 325);
  check('gram-unit ingredient: 200 g paneer -> 570/2 = 285', est(syn([['Paneer', 200, 'g']], 'none')).total === 285);
  check('piece-unit ingredient: 4 eggs -> 286/2 = 143 -> 145', est(syn([['Eggs', 4, 'pcs']], 'none')).total === 145);
  check('linearity: doubling a quantity doubles its ingredient kcal (2 cups -> 650, 1 cup -> 325)',
    est(syn([['Basmati rice', 2, 'cup']], 'none')).fromIngredients === 650 && est(syn([['Basmati rice', 1, 'cup']], 'none')).fromIngredients === 325);
  check('an ingredient with no density entry yields null (a data error, never a silent 0)', est(syn([['Unobtainium', 1, 'cup']], 'none')) === null);
  check('ready-made products use a fixed typical figure by meal', est({ name: 'X', meal: 'lunch', readymade: true, ingredients: [] }).total === 350 && est({ name: 'X', meal: 'snack', readymade: true, ingredients: [] }).total === 150);

  check('every home-cooked dish is computable (every ingredient has a density)', app.evalIn('DISHES.filter(d => !d.readymade).every(d => estimateDish(d) !== null)'));
  check('no density entry is unused (the table stays tidy)', app.evalIn('Object.keys(INGREDIENT_NUTRITION).every(n => DISHES.some(d => !d.readymade && d.ingredients.some(i => i.name === n)))'));
  check('every density entry is sane: positive grams per unit, 0-900 kcal/100 g', app.evalIn('Object.values(INGREDIENT_NUTRITION).every(([g, k]) => g > 0 && k >= 0 && k <= 900)'));
  check('single source of truth: data.js contains no hand-typed calorie numbers', !/calories:\s*\d/.test(fs.readFileSync(path.join(BASE, 'js/data.js'), 'utf8')));
  check('the breakdown always adds up (total = ingredients + fat, within rounding)', app.evalIn('DISHES.filter(d => !d.readymade).every(d => Math.abs(d.calories - (d.kcalIng + d.kcalFat)) <= 5)'));
  check('estimates are no longer a formula collapse (60+ distinct values; was 19 for the new dishes)', app.evalIn('new Set(DISHES.filter(d => !d.readymade).map(d => d.calories)).size') >= 60);

  const medianOf = (meal) => app.evalIn(`(function(){ const k = DISHES.filter(d => !d.readymade && d.meal === "${meal}").map(d => d.calories).sort((a, b) => a - b); return k[k.length >> 1]; })()`);
  const [mb, ml, md] = [medianOf('breakfast'), medianOf('lunch'), medianOf('dinner')];
  check(`typical day is realistic: median breakfast ${mb} + lunch ${ml} + dinner ${md} = ${mb + ml + md} kcal (must be 1,400-2,100)`, mb + ml + md >= 1400 && mb + ml + md <= 2100);
  check('no absurd single servings: every home-cooked dish is 100-1,000 kcal', app.evalIn('DISHES.filter(d => !d.readymade).every(d => d.calories >= 100 && d.calories <= 1000)'));
  const anchors = { 'Poha': [200, 400], 'Idli & Sambar': [300, 550], 'Plain Dosa': [250, 450], 'Masala Dosa': [300, 600], 'Dal Tadka & Rice': [450, 750],
    'Rajma Chawal': [500, 800], 'Chicken Biryani': [550, 900], 'Boiled Egg Salad': [100, 300], 'Curd Rice': [250, 500], 'Vegetable Upma': [200, 400],
    'Palak Paneer & Roti': [400, 700], 'Chole Bhature': [600, 950] };
  const outOfRange = Object.entries(anchors).filter(([n, [lo, hi]]) => { const k = app.evalIn(`DISHES.find(d => d.name === ${JSON.stringify(n)}).calories`); return !(k >= lo && k <= hi); });
  check('familiar dishes land in plausible ranges (wide, commonly-cited figures)' + (outOfRange.length ? '  OUT: ' + outOfRange.map(x => x[0]).join(', ') : ''), outOfRange.length === 0);

  check('every dish respects the portion caps (ICMR-NIN-based)', app.evalIn('DISHES.every(d => portionIssues(d).length === 0)'));
  const issues = (name, meal, ing) => app.evalIn('portionIssues(' + JSON.stringify({ name, meal, ingredients: ing.map(([n, q, u]) => ({ name: n, qty: q, unit: u })) }) + ').length');
  check('the guard really fires: 3 cups rice in a lunch is flagged', issues('Test', 'lunch', [['Basmati rice', 3, 'cup']]) === 1);
  check('...but exactly 1 cup is allowed for lunch, 1.25 for a biryani, 0.75 for breakfast',
    issues('Test', 'lunch', [['Basmati rice', 1, 'cup']]) === 0 && issues('Test Biryani', 'lunch', [['Basmati rice', 1.25, 'cup']]) === 0 && issues('Test', 'breakfast', [['Raw rice', 0.75, 'cup']]) === 0);
  check('...and just over each limit is flagged', issues('Test', 'lunch', [['Basmati rice', 1.3, 'cup']]) === 1 && issues('Test Biryani', 'lunch', [['Basmati rice', 1.5, 'cup']]) === 1 && issues('Test', 'breakfast', [['Raw rice', 1, 'cup']]) === 1);
  check('dal, paneer and meat caps fire at their limits', issues('Test', 'lunch', [['Toor dal', 0.6, 'cup']]) === 1 && issues('Test', 'lunch', [['Toor dal', 0.5, 'cup']]) === 0 &&
    issues('Test', 'lunch', [['Paneer', 200, 'g']]) === 1 && issues('Test', 'lunch', [['Paneer', 150, 'g']]) === 0 && issues('Test', 'dinner', [['Chicken curry cut', 500, 'g']]) === 1);
  check('ready-made products are exempt from portion caps', app.evalIn('portionIssues({ name: "X", meal: "lunch", readymade: true, ingredients: [{ name: "Basmati rice", qty: 9, unit: "cup" }] }).length') === 0);

  const method = (n) => app.evalIn(`DISHES.find(d => d.name === ${JSON.stringify(n)}).method`);
  check('every dish has a valid cooking method', app.evalIn('DISHES.every(d => ["none","light","curry","shallow","deep","readymade"].includes(d.method))'));
  check('name-matching traps are handled: fish FRY with "Salad" is shallow, not none', method('Amritsari Fish Fry & Salad') === 'shallow');
  check('deep-fried: Poori Aloo, Chole Bhature, Medu Vada, Manchurian', ['Poori Aloo', 'Chole Bhature', 'Medu Vada', 'Vegetable Manchurian & Rice'].every(n => method(n) === 'deep'));
  check('no added fat for a boiled-egg salad; tadka dishes (Idli & Sambar, Curd Rice) are light', method('Boiled Egg Salad') === 'none' && method('Idli & Sambar') === 'light' && method('Curd Rice') === 'light');
  check('an unrecognised dish name defaults to "light"', app.evalIn('cookingMethod({ name: "Zzzz Unknown" })') === 'light');

  check('rich dishes with LISTED ghee are not double-counted (Dal Baati Churma: no extra fat)', app.evalIn('DISHES.find(d => d.name === "Dal Baati Churma").kcalFat') === 0);

  // --- stale data from older saved plans / backups is refreshed against the current menu
  const stale = (name) => ({ name, meal: 'breakfast', category: 'veg', effort: 1, time: 15, calories: 9999, ingredients: [] });
  check('refreshDish swaps a stale object for the current menu entry (new estimate + cuisine)', app.evalIn(`(function(){ const r = refreshDish(${JSON.stringify(stale('Poha'))}); return r.calories !== 9999 && r.cuisine === "Maharashtrian" && r.kcalIng > 0; })()`));
  check('refreshDish leaves a dish that is not on the menu untouched', app.evalIn(`(function(){ const o = ${JSON.stringify(stale('A Dish Removed From The Menu'))}; return refreshDish(o).calories === 9999; })()`));
  check('refreshWeeks does not mutate its input and copes with plans that have no snack slot',
    app.evalIn(`(function(){ const w = [[{ day: "Monday", breakfast: ${JSON.stringify(stale('Poha'))}, lunch: null, dinner: null }]]; const r = refreshWeeks(w); return w[0][0].breakfast.calories === 9999 && r[0][0].breakfast.calories !== 9999 && !("snack" in r[0][0]); })()`));

  const stalePlan = () => ({ weeks: [[{ day: 'Monday', breakfast: stale('Poha'), lunch: stale('Dal Tadka & Rice'), dinner: stale('Rajma Chawal') }]], filters: defaultFilters, savedAt: Date.now() });
  app = createApp({ seed: { bwcs_last_plan: stalePlan() } });
  check('restoring an old saved plan shows CURRENT estimates, not the stale numbers', !app.el.scheduleOutput.innerHTML.includes('9999') && app.el.scheduleOutput.innerHTML.includes('kcal'));
  check('...and restores the cuisine tag that older plans never had', app.el.scheduleOutput.innerHTML.includes('Maharashtrian') || app.el.scheduleOutput.innerHTML.includes('Punjabi'));
  app = createApp();
  app.el.importBackupFile.files = [{ name: 'b.json', _content: JSON.stringify({ app: 'busywomen-cook-schedule', formatVersion: 1, data: { lastPlan: stalePlan(), myPlans: [], excludedDishes: [] } }) }];
  app.el.importBackupFile.dispatch('change'); await sleep(40);
  check('importing an old backup also refreshes its dishes', app.el.scheduleOutput.innerHTML.length > 100 && !app.el.scheduleOutput.innerHTML.includes('9999'));

  app = createApp();
  const row2 = (n) => app.evalIn(`dishRowHTML("Lunch", DISHES.find(d => d.name === ${JSON.stringify(n)}))`);
  const dd = JSON.parse(app.evalIn('JSON.stringify(DISHES.find(d => d.name === "Dal Tadka & Rice"))'));
  check('calorie badge shows an approximate figure with its breakdown on hover', row2('Dal Tadka & Rice').includes(`🔥 ~${dd.calories} kcal`) && row2('Dal Tadka & Rice').includes(`${dd.kcalIng} from ingredients + ${dd.kcalFat} assumed cooking fat`));
  check('ready-made badges explain they are a fixed estimate', row2('Frozen Appam Pack').includes('fixed estimate'));
  app.langBtns().find(b => b.dataset.lang === 'hi').click();
  check('the breakdown tooltip is translated (Hindi)', row2('Dal Tadka & Rice').includes('प्रति सर्विंग'));
  app.langBtns().find(b => b.dataset.lang === 'ta').click();
  check('the breakdown tooltip is translated (Tamil)', row2('Dal Tadka & Rice').includes('பரிமாறலுக்கு'));
  app.langBtns().find(b => b.dataset.lang === 'en').click();

  // =====================================================================
  section('O. Swap & lock individual dishes');
  app = createApp();
  const plan = () => app.evalIn('JSON.parse(JSON.stringify(lastWeeks))');
  const slotSel = (action, w, d, m) => `[data-action="${action}"][data-w="${w}"][data-d="${d}"][data-m="${m}"]`;
  const mkBtn = (action, w, d, m) => { const b = { dataset: { action, w: String(w), d: String(d), m }, disabled: false, focus(){ app.doc.activeElement = b; }, closest(){ return b; } }; return b; };
  const press = (container, action, w, d, m) => { const b = mkBtn(action, w, d, m); app.el[container].dispatch('click', { target: b }); return b; };
  const poolNames = (m) => app.evalIn(`filteredPool("${m}").map(d => d.name)`);
  const slotsOf = (p) => { const out = []; p.forEach((wk, w) => wk.forEach((day, d) => MEALS.forEach(m => out.push([w, d, m, day[m].name])))); return out; };
  const invariantNoRepeat = () => app.evalIn('lastWeeks.every(w => ["breakfast","lunch","dinner"].every(m => new Set(w.map(d => d[m].name)).size === 7))');
  const SMALL_BREAKFAST_POOL = 'DISHES.filter(d => d.meal === "breakfast").slice(7).forEach(d => excludedDishes.add(d.name))';

  app.el.generateBtn.click();
  const html0 = app.el.scheduleOutput.innerHTML;
  check('every one of the 84 slots has a Swap and a Lock button', (html0.match(/data-action="swap"/g) || []).length === 84 && (html0.match(/data-action="lock"/g) || []).length === 84);
  check("today's card has them too (3 slots)", (app.el.todaySlot.innerHTML.match(/data-action="swap"/g) || []).length === 3);
  check('buttons have descriptive accessible names ("Swap Breakfast on Monday")', html0.includes('aria-label="Swap Breakfast on Monday"') && html0.includes('aria-label="Lock Dinner on Sunday"'));
  check('Lock is a toggle with a STABLE name + aria-pressed; Swap is not a toggle',
    (html0.match(/data-action="lock"[^>]*aria-pressed="false"/g) || []).length === 84 && !/data-action="swap"[^>]*aria-pressed/.test(html0));
  check('all slot buttons are type="button" (never submit anything)', (html0.match(/<button type="button" class="slot-btn/g) || []).length === 168);
  check('nothing is disabled or locked before the user acts', !/slot-btn[^>]*disabled/.test(html0) && app.el.unlockAllBtn.classList.contains('hidden'));

  // ---- swap
  const before = slotsOf(plan());
  press('scheduleOutput', 'swap', 1, 2, 'lunch');
  const afterPlan = plan(), after = slotsOf(afterPlan);
  const changed = after.filter((s, i) => s[3] !== before[i][3]);
  check('swap changes exactly one slot, the one pressed', changed.length === 1 && changed[0][0] === 1 && changed[0][1] === 2 && changed[0][2] === 'lunch');
  check('the new dish comes from the current filtered pool', poolNames('lunch').includes(afterPlan[1][2].lunch.name));
  check('the new dish does not duplicate another lunch that week', afterPlan[1].filter(d => d.lunch.name === afterPlan[1][2].lunch.name).length === 1);
  check('the swap is auto-saved', app.json('bwcs_last_plan').weeks[1][2].lunch.name === afterPlan[1][2].lunch.name);
  check('the swap is announced by name', await waitFor(() => app.el.toast.textContent.includes('Swapped to ' + afterPlan[1][2].lunch.name)));
  for(let d = 0; d < 7; d++) press('scheduleOutput', 'swap', 0, d, 'dinner');
  check('swapping all 7 dinners of a week never creates a repeat', invariantNoRepeat());

  app = createApp();
  app.pills('regionFilter').find(p => p.dataset.value === 'west').click();
  app.el.generateBtn.click();
  for(let d = 0; d < 7; d++) press('scheduleOutput', 'swap', 0, d, 'lunch');
  for(let d = 0; d < 7; d++) press('scheduleOutput', 'swap', 1, d, 'lunch');
  check('swap respects the filters: 14 swaps under Region=West only ever bring in West dishes', app.evalIn('lastWeeks.slice(0, 2).every(w => w.every(d => d.lunch.region === "west"))'));

  app = createApp();
  app.evalIn(SMALL_BREAKFAST_POOL);
  app.el.generateBtn.click();
  const small = JSON.stringify(slotsOf(plan()));
  press('scheduleOutput', 'swap', 0, 3, 'breakfast');
  check('with only 7 dishes available, a swap has no candidate: plan unchanged...', JSON.stringify(slotsOf(plan())) === small);
  check('...and the user is told why', await waitFor(() => app.el.toast.textContent.includes('No other dish fits')));

  // ---- lock
  app = createApp();
  app.el.generateBtn.click();
  press('scheduleOutput', 'lock', 0, 0, 'dinner');
  check('locking marks that exact slot (day.locked.dinner)', app.evalIn('lastWeeks[0][0].locked && lastWeeks[0][0].locked.dinner === true') && app.evalIn('lockedCount(lastWeeks)') === 1);
  check('the button becomes aria-pressed="true" and the row is marked locked', /data-action="lock" data-w="0" data-d="0" data-m="dinner" aria-pressed="true"/.test(app.el.scheduleOutput.innerHTML) && app.el.scheduleOutput.innerHTML.includes('is-locked'));
  check('a locked slot\'s Swap button is disabled', /data-action="swap" data-w="0" data-d="0" data-m="dinner"[^>]*disabled/.test(app.el.scheduleOutput.innerHTML));
  check('"Unlock all (1 locked)" appears', !app.el.unlockAllBtn.classList.contains('hidden') && app.el.unlockAllBtn.textContent.includes('1 locked'));
  check('the lock is persisted', app.json('bwcs_last_plan').weeks[0][0].locked.dinner === true);
  const lockedDish = app.evalIn('lastWeeks[0][0].dinner.name');
  press('scheduleOutput', 'swap', 0, 0, 'dinner');
  check('even if a swap is forced on a locked slot, the dish does not change', app.evalIn('lastWeeks[0][0].dinner.name') === lockedDish && await waitFor(() => app.el.toast.textContent.includes('locked')));
  press('scheduleOutput', 'lock', 0, 0, 'dinner');
  check('pressing Lock again unlocks it and removes the empty map', app.evalIn('lastWeeks[0][0].locked === undefined') && app.el.unlockAllBtn.classList.contains('hidden') && app.json('bwcs_last_plan').weeks[0][0].locked === undefined);

  // ---- regenerating keeps locks
  app = createApp();
  app.el.generateBtn.click();
  const LOCKS = [[0, 0, 'breakfast'], [0, 3, 'lunch'], [1, 1, 'dinner'], [2, 4, 'breakfast'], [3, 6, 'lunch'], [3, 2, 'dinner']];
  LOCKS.forEach(([w, d, m]) => press('scheduleOutput', 'lock', w, d, m));
  // Counts ALL pending toasts, not only ones carrying the key: if the key were dropped, a keyed count would be 0 and pass vacuously.
  check('six rapid Lock presses leave at most ONE pending toast (no 15-second backlog of stale messages)', app.evalIn('toastQueue.length') <= 1);
  const lockedNames = LOCKS.map(([w, d, m]) => app.evalIn(`lastWeeks[${w}][${d}].${m}.name`));
  app.el.generateBtn.click();
  check('regenerating keeps all 6 locked dishes in their exact slots', LOCKS.every(([w, d, m], i) => app.evalIn(`lastWeeks[${w}][${d}].${m}.name`) === lockedNames[i]));
  check('...and they are still marked locked', app.evalIn('lockedCount(lastWeeks)') === 6);
  check('...with the unlocked slots re-filled and the plan still complete (28 days)', app.evalIn('lastWeeks.length === 4 && lastWeeks.every(w => w.length === 7 && w.every(d => d.breakfast && d.lunch && d.dinner))'));
  check('...and no dish repeats within any week, locked ones included', invariantNoRepeat());
  check('the user is told how many were kept (promptly, not after six stale lock messages)', await waitFor(() => app.el.toast.textContent.includes('6 locked'), 9000));

  // locks are an explicit choice: they override later filter changes
  app = createApp();
  app.el.generateBtn.click();
  const lockedCat = app.evalIn('lastWeeks[0][0].breakfast.category');
  press('scheduleOutput', 'lock', 0, 0, 'breakfast');
  const otherDiet = lockedCat === 'veg' ? 'non-veg' : 'veg';
  app.pills('dietFilter').find(p => p.dataset.value === otherDiet).click();
  app.el.generateBtn.click();
  check('a locked dish survives a filter change that would exclude it', app.evalIn('lastWeeks[0][0].breakfast.category') === lockedCat);
  check('...while every unlocked slot follows the new filter', app.evalIn(`lastWeeks.every((w, wi) => w.every((d, di) => (wi === 0 && di === 0) ? true : d.breakfast.category === "${otherDiet}"))`));

  // a locked dish is never drawn again into a free slot of its week (forced: pool of exactly 7)
  app = createApp();
  app.evalIn(SMALL_BREAKFAST_POOL);
  app.el.generateBtn.click();
  for(let w = 0; w < 4; w++) press('scheduleOutput', 'lock', w, 0, 'breakfast');
  app.el.generateBtn.click();
  check('with a 7-dish pool and one lock per week, every week still shows 7 DISTINCT breakfasts', invariantNoRepeat());

  // all slots locked => nothing needs a pool, so even impossible filters still produce the plan
  app = createApp();
  app.el.generateBtn.click();
  const namesAllLocked = JSON.stringify(slotsOf(plan()));
  app.evalIn('lastWeeks.forEach(w => w.forEach(d => { d.locked = { breakfast: true, lunch: true, dinner: true }; }))');
  app.pills('dietFilter').find(p => p.dataset.value === 'south-indian').click();
  app.pills('regionFilter').find(p => p.dataset.value === 'north').click();
  app.el.generateBtn.click();
  check('fully-locked plan + impossible filters still regenerates (no pool needed)', JSON.stringify(slotsOf(plan())) === namesAllLocked && !app.el.floatingActionBar.classList.contains('hidden'));

  // unlock all
  app = createApp();
  app.el.generateBtn.click();
  LOCKS.forEach(([w, d, m]) => press('scheduleOutput', 'lock', w, d, m));
  check('Unlock all shows the count', app.el.unlockAllBtn.textContent.includes('6 locked'));
  app.el.unlockAllBtn.click();
  check('Unlock all clears every lock, hides itself, and persists', app.evalIn('lockedCount(lastWeeks)') === 0 && app.el.unlockAllBtn.classList.contains('hidden') && JSON.stringify(app.json('bwcs_last_plan')).indexOf('"locked"') === -1);

  // ---- persistence of locks everywhere a plan travels
  app = createApp();
  app.el.generateBtn.click();
  LOCKS.slice(0, 3).forEach(([w, d, m]) => press('scheduleOutput', 'lock', w, d, m));
  app.el.savePlanBtn.click();
  check('Save plan stores the locks', JSON.stringify(app.json('bwcs_my_plans')[0].weeks).split('"locked"').length - 1 === 3);
  const saved = app.json('bwcs_last_plan');
  app = createApp({ seed: { bwcs_last_plan: saved } });
  check('locks survive a reload', app.evalIn('lockedCount(lastWeeks)') === 3 && (app.el.scheduleOutput.innerHTML.match(/aria-pressed="true"/g) || []).length === 3 && !app.el.unlockAllBtn.classList.contains('hidden'));
  app.el.exportBackupBtn.click();
  const bk = app.anchorsClicked.filter(a => /backup/.test(a.download)).pop();
  const bkText = app.blobs.get(bk.href).parts[0];
  app = createApp();
  app.el.importBackupFile.files = [{ name: 'b.json', _content: bkText }];
  app.el.importBackupFile.dispatch('change'); await sleep(40);
  check('locks survive export + import', app.evalIn('lockedCount(lastWeeks)') === 3);
  check('refreshWeeks (used on every restore) keeps locks', app.evalIn('(function(){ const r = refreshWeeks(lastWeeks); return lockedCount(r) === 3; })()'));
  check('toggling a lock on a refreshed COPY never mutates the original plan (copy-on-write)',
    app.evalIn('(function(){ const orig = lastWeeks; const copy = refreshWeeks(orig); const before = JSON.stringify(orig); lastWeeks = copy; toggleLock(0, 0, "breakfast"); toggleLock(0, 0, "breakfast"); toggleLock(0, 1, "lunch"); const ok = JSON.stringify(orig) === before; lastWeeks = orig; return ok; })()'));

  // ---- keyboard / focus
  app = createApp();
  app.el.generateBtn.click();
  const again = mkBtn('lock', 1, 4, 'lunch');
  app.el.scheduleOutput._fake = { [slotSel('lock', 1, 4, 'lunch')]: again };
  press('scheduleOutput', 'lock', 1, 4, 'lunch');
  check('after a lock, focus returns to the same control in the re-rendered schedule', app.doc.activeElement === again);
  const againSwap = mkBtn('swap', 2, 5, 'dinner');
  app.el.scheduleOutput._fake = { [slotSel('swap', 2, 5, 'dinner')]: againSwap };
  press('scheduleOutput', 'swap', 2, 5, 'dinner');
  check('after a swap, focus returns to the same Swap button', app.doc.activeElement === againSwap);
  app.el.scheduleOutput._fake = {};
  check('a missing control after re-render does not crash the handler', (press('scheduleOutput', 'lock', 2, 2, 'lunch'), true));

  const info = app.evalIn('getTodayInfo()');
  const todayBtn = mkBtn('lock', info.weekIndex, info.dayIndex, 'breakfast');
  app.el.todaySlot._fake = { [slotSel('lock', info.weekIndex, info.dayIndex, 'breakfast')]: todayBtn };
  press('todaySlot', 'lock', info.weekIndex, info.dayIndex, 'breakfast');
  check("the today card's buttons work too and return focus inside the today card", app.evalIn(`lastWeeks[${info.weekIndex}][${info.dayIndex}].locked.breakfast`) === true && app.doc.activeElement === todayBtn);

  const lc = app.evalIn('lockedCount(lastWeeks)');
  const dis = mkBtn('lock', 3, 3, 'lunch'); dis.disabled = true;
  app.el.scheduleOutput.dispatch('click', { target: dis });
  app.el.scheduleOutput.dispatch('click', { target: { closest: () => null } });
  check('clicks on a disabled button, or on anything that is not a slot control, are ignored', app.evalIn('lockedCount(lastWeeks)') === lc);

  // ---- languages
  app = createApp();
  app.el.generateBtn.click();
  app.langBtns().find(b => b.dataset.lang === 'hi').click();
  check('Hindi: buttons and accessible names are translated, with Hindi day + meal', app.el.scheduleOutput.innerHTML.includes('बदलें') && app.el.scheduleOutput.innerHTML.includes('aria-label="सोमवार का नाश्ता बदलें"'));
  press('scheduleOutput', 'lock', 0, 0, 'lunch');
  check('Hindi: lock toast + unlock-all button are translated', await waitFor(() => app.el.toast.textContent.includes(TRANSLATIONS.hi.toastLocked)) && app.el.unlockAllBtn.textContent === TRANSLATIONS.hi.unlockAll.replace('{n}', 1));
  app.langBtns().find(b => b.dataset.lang === 'ta').click();
  check('Tamil: switching language re-renders the controls and the unlock-all label (lock state kept)', app.el.scheduleOutput.innerHTML.includes('மாற்று') && app.el.unlockAllBtn.textContent === TRANSLATIONS.ta.unlockAll.replace('{n}', 1) && app.evalIn('lockedCount(lastWeeks)') === 1);
  app.langBtns().find(b => b.dataset.lang === 'en').click();

  // ---- print + styling
  const printCss2 = SRC.css.slice(SRC.css.indexOf('@media print'));
  check('print hides the swap/lock controls and the unlock-all button', printCss2.includes('.slot-actions') && printCss2.includes('.unlock-all'));
  check('the lock has a visible (non-colour-only) state: icon button + inset marker + aria-pressed', SRC.css.includes('.lock-btn.on') && SRC.css.includes('.meal-row.is-locked'));

  // =====================================================================
  section('P. Toast queue: ordering and coalescing');
  app = createApp();
  const seen = [];
  const sampler = setInterval(() => { const x = app.el.toast.textContent; if(x && seen[seen.length - 1] !== x) seen.push(x); }, 15);
  app.evalIn(`showToast("A one", "info", "k1"); showToast("B two", "info", "k2"); showToast("C three", "info", "k3");`);
  check('toasts about DIFFERENT things are all shown, in order', await waitFor(() => seen.some(s => s.includes('C three')), 9000) && seen.findIndex(s => s.includes('A one')) < seen.findIndex(s => s.includes('B two')) && seen.findIndex(s => s.includes('B two')) < seen.findIndex(s => s.includes('C three')));
  await waitFor(() => app.el.toast.classList.contains('hidden'));   // start from an idle toast, else "slot 1" is itself pending and (correctly) replaced
  seen.length = 0;
  app.evalIn(`for(let i = 1; i <= 6; i++) showToast("slot " + i, "info", "slot");`);
  check('a burst of SAME-topic toasts collapses to the one on screen plus the latest', await waitFor(() => seen.some(s => s.includes('slot 6')), 9000) && seen.some(s => s.includes('slot 1')) && !seen.some(s => /slot [2-5]/.test(s)));
  await waitFor(() => app.el.toast.classList.contains('hidden'));
  seen.length = 0;
  app.evalIn(`showToast("no key 1", "info"); showToast("no key 2", "info"); showToast("no key 3", "info");`);
  check('toasts without a key are never dropped', await waitFor(() => seen.some(s => s.includes('no key 3')), 9000) && ['no key 1', 'no key 2', 'no key 3'].every(x => seen.some(s => s.includes(x))));
  clearInterval(sampler);

  // =====================================================================
  section('Q. Evening snacks: street food, savoury snacks and sweets');
  app = createApp();
  const ALL4 = ['breakfast', 'lunch', 'snack', 'dinner'];
  check('92 snack dishes exist, all tagged meal "snack" with a kind of snack | street | sweet',
    app.evalIn('DISHES.filter(d => d.meal === "snack").length') === 92 && app.evalIn('DISHES.filter(d => d.meal === "snack").every(d => ["snack","street","sweet"].includes(d.kind))'));
  check('only snack dishes carry a "kind"', app.evalIn('DISHES.every(d => (d.meal === "snack") === (typeof d.kind === "string"))'));
  for(const r of REG){
    const n = (k) => app.evalIn(`DISHES.filter(d => d.meal === "snack" && d.region === "${r}" && ${k === 'sweet' ? 'd.kind === "sweet"' : 'd.kind !== "sweet"'}).length`);
    const v = (k) => app.evalIn(`DISHES.filter(d => d.meal === "snack" && d.region === "${r}" && d.category === "veg" && ${k === 'sweet' ? 'd.kind === "sweet"' : 'd.kind !== "sweet"'}).length`);
    check(`${r}: 7+ savoury and 7+ sweets (${n('savoury')}/${n('sweet')}), so each mode can fill a week without repeats`, n('savoury') >= 7 && n('sweet') >= 7);
    if(r !== 'south') check(`${r}: still 7+ of each when filtered to Veg (${v('savoury')}/${v('sweet')})`, v('savoury') >= 7 && v('sweet') >= 7);
  }
  check('snack estimates are realistic: every snack is 100-450 kcal', app.evalIn('DISHES.filter(d => d.meal === "snack").every(d => d.calories >= 100 && d.calories <= 450)'));
  const medSnack = app.evalIn('(function(){ const k = DISHES.filter(d => d.meal === "snack").map(d => d.calories).sort((a, b) => a - b); return k[k.length >> 1]; })()');
  check(`median snack is ${medSnack} kcal (200-320) and a typical day with a snack is ${mb + ml + md + medSnack} kcal (1,700-2,300)`, medSnack >= 200 && medSnack <= 320 && mb + ml + md + medSnack >= 1700 && mb + ml + md + medSnack <= 2300);
  check('snack cooking-fat is scaled down (hand-computed: 2 potatoes = 115 kcal + 60% of the 180 deep-fry allowance = 108 -> 225)',
    JSON.stringify(app.evalIn('estimateDish({ name: "Synthetic", meal: "snack", method: "deep", ingredients: [{ name: "Potatoes", qty: 2, unit: "pcs" }] })')) === JSON.stringify({ total: 225, fromIngredients: 115, fat: 110, method: 'deep' }));
  check('...whereas the same dish as a MEAL gets the full 180 kcal allowance',
    app.evalIn('estimateDish({ name: "Synthetic", meal: "lunch", method: "deep", ingredients: [{ name: "Potatoes", qty: 2, unit: "pcs" }] }).fat') === 180);

  // ---- the filter + generation
  check('the snack selector offers None / Snacks & street food / Sweets / Mix and defaults to None',
    JSON.stringify(app.pills('snackFilter').map(p => p.dataset.value)) === JSON.stringify(['off', 'savoury', 'sweet', 'mix']) && app.pills('snackFilter')[0].getAttribute('aria-checked') === 'true');
  app.el.generateBtn.click();
  check('default is unchanged: no snack slot in the plan (3 meals, 84 swap buttons)', app.evalIn('lastWeeks.every(w => w.every(d => !("snack" in d)))') && (app.el.scheduleOutput.innerHTML.match(/data-action="swap"/g) || []).length === 84);

  const snackPill = (v) => app.pills('snackFilter').find(p => p.dataset.value === v);
  snackPill('savoury').click();
  check('choosing a mode updates state + aria-checked', app.evalIn('state.snackMode') === 'savoury' && snackPill('savoury').getAttribute('aria-checked') === 'true' && snackPill('off').getAttribute('aria-checked') === 'false');
  app.el.generateBtn.click();
  check('with a snack chosen, every one of the 28 days gets a snack (and the 3 meals)', app.evalIn('lastWeeks.every(w => w.every(d => d.snack && d.breakfast && d.lunch && d.dinner))'));
  check('...shown as 4 rows per day with the "Evening Snack" label, 112 swap/lock buttons', (app.el.scheduleOutput.innerHTML.match(/Evening Snack/g) || []).length >= 28 && (app.el.scheduleOutput.innerHTML.match(/data-action="swap"/g) || []).length === 112);
  check('...and the today card has all four meals', (app.el.todaySlot.innerHTML.match(/data-action="swap"/g) || []).length === 4);
  check('savoury mode: no sweets anywhere', app.evalIn('lastWeeks.flat().every(d => d.snack.kind !== "sweet")'));
  check('no snack repeats within any week', app.evalIn('lastWeeks.every(w => new Set(w.map(d => d.snack.name)).size === 7)'));
  check('the other three meals are unaffected (still no repeats)', invariantNoRepeat());

  snackPill('sweet').click(); app.el.generateBtn.click();
  check('sweet mode: only sweets', app.evalIn('lastWeeks.flat().every(d => d.snack.kind === "sweet")'));
  snackPill('mix').click();
  check('mix mode: the pool really contains both kinds', app.evalIn('(function(){ const k = new Set(filteredPool("snack").map(d => d.kind === "sweet")); return k.has(true) && k.has(false); })()'));
  app.el.generateBtn.click();
  check('mix mode plan still never repeats a snack within a week', app.evalIn('lastWeeks.every(w => new Set(w.map(d => d.snack.name)).size === 7)'));

  snackPill('mix').click(); app.pills('regionFilter').find(p => p.dataset.value === 'west').click();
  app.pills('dietFilter').find(p => p.dataset.value === 'veg').click();
  app.el.generateBtn.click();
  check('region + diet apply to snacks too: West + Veg gives only veg West snacks', app.evalIn('lastWeeks.flat().every(d => d.snack.region === "west" && d.snack.category === "veg")'));
  app.el.resetPreferencesBtn.click();
  check('reset turns the snack off again and re-syncs its aria + time', app.evalIn('state.snackMode') === 'off' && snackPill('off').getAttribute('aria-checked') === 'true' && app.el.snackTime.value === '17:30');

  check('light filter: every snack within its limit, and every mode keeps 7+ options',
    app.evalIn('(function(){ state.lightOnly = true; const r = ["savoury","sweet","mix"].every(m => { state.snackMode = m; const p = filteredPool("snack"); return p.length >= 7 && p.every(d => d.calories <= LIGHT_LIMIT.snack); }); state.lightOnly = false; state.snackMode = "off"; return r; })()'));
  app.evalIn('excludedDishes.add("Samosa")'); app.evalIn('state.snackMode = "savoury"');
  check('exclusions apply to snacks', !app.evalIn('filteredPool("snack").some(d => d.name === "Samosa")'));
  app.evalIn('excludedDishes.clear(); state.snackMode = "off"');
  app.el.openExcludedBtn.click();
  check('the exclusion list now offers snack dishes under their own heading', app.el.excludedListContent.innerHTML.includes('Evening Snack') && app.el.excludedListContent.innerHTML.includes('Samosa'));

  // ---- every feature that must know about a fourth meal
  app = createApp();
  app.pills('snackFilter').find(p => p.dataset.value === 'mix').click();
  app.el.generateBtn.click();
  const snackIngs = app.evalIn('JSON.stringify([...new Set(lastWeeks.flat().flatMap(d => d.snack.ingredients.map(i => i.name)))])');
  check('grocery list includes the snacks\' ingredients', app.evalIn(`(function(){ const have = new Set(aggregateGroceries(lastWeeks, 2).map(i => i.name)); return ${snackIngs}.every(n => have.has(n)); })()`));
  check('nutrition totals include the snack (day total = all four meals)', app.evalIn('(function(){ const d = lastWeeks[1][2]; return dayTotalCalories(d) === d.breakfast.calories + d.lunch.calories + d.snack.calories + d.dinner.calories; })()'));
  app.el.openPrepBtn.click();
  check('the Sunday prep guide copes with a snack plan', app.el.prepListContent.innerHTML.includes('prep-item'));
  app.el.shareWhatsAppBtn.click();
  const wa4 = decodeURIComponent(app.state.opened.pop().replace('https://wa.me/?text=', ''));
  check('the WhatsApp message lists the snack too', wa4.includes('🍪') && wa4.includes('Evening Snack'));

  app.el.snackTime.value = '16:45'; app.el.snackTime.dispatch('change');
  app.el.exportCalendarBtn.click();
  const ics4 = app.blobs.get(app.anchorsClicked.filter(a => a.download === 'busywomen-cook-schedule.ics').pop().href).parts[0];
  check('calendar export: 112 events (28 days x 4 meals) when a snack is planned', (ics4.match(/BEGIN:VEVENT/g) || []).length === 112);
  check('...snack events use the chosen snack time (16:45)', (ics4.match(/DTSTART:\d{8}T164500/g) || []).length === 28 && ics4.includes('SUMMARY:Snack:'));
  check('...and the other meals keep their own times', (ics4.match(/DTSTART:\d{8}T080000/g) || []).length === 28 && (ics4.match(/DTSTART:\d{8}T200000/g) || []).length === 28);

  // ---- locks and swap work on the snack slot
  const lockSnack = (w, d) => press('scheduleOutput', 'lock', w, d, 'snack');
  const keptSnack = app.evalIn('lastWeeks[2][3].snack.name');
  lockSnack(2, 3);
  app.pills('snackFilter').find(p => p.dataset.value === 'sweet').click();
  app.el.generateBtn.click();
  check('a locked snack survives regenerating — even under a mode that would exclude it', app.evalIn('lastWeeks[2][3].snack.name') === keptSnack);
  press('scheduleOutput', 'swap', 0, 0, 'snack');
  check('swapping a snack stays inside the chosen mode (sweet) and the week has no repeats', app.evalIn('lastWeeks[0][0].snack.kind === "sweet"') && app.evalIn('new Set(lastWeeks[0].map(d => d.snack.name)).size === 7'));
  app.pills('snackFilter').find(p => p.dataset.value === 'off').click();
  app.el.generateBtn.click();
  check('turning the snack off and regenerating returns to a 3-meal plan', app.evalIn('lastWeeks.every(w => w.every(d => !("snack" in d)))'));

  // ---- persistence and plans saved before snacks existed
  app = createApp();
  app.pills('snackFilter').find(p => p.dataset.value === 'savoury').click();
  app.el.snackTime.value = '18:15'; app.el.snackTime.dispatch('change');
  app.el.generateBtn.click();
  check('the snack mode and time are saved with the plan', app.json('bwcs_last_plan').filters.snackMode === 'savoury' && app.json('bwcs_last_plan').filters.times.snack === '18:15');
  const savedSnack = app.json('bwcs_last_plan');
  app = createApp({ seed: { bwcs_last_plan: savedSnack } });
  check('...and restored on load (state, pill, time, and the snack rows)', app.evalIn('state.snackMode') === 'savoury' && app.pills('snackFilter').find(p => p.dataset.value === 'savoury').getAttribute('aria-checked') === 'true' && app.el.snackTime.value === '18:15' && app.el.scheduleOutput.innerHTML.includes('Evening Snack'));
  const oldPlan = { weeks: fakeWeeks(), filters: { diet: 'all', maxEffort: 3, portion: 2, quickOnly: false, lightOnly: false, budgetPicks: false, times: { breakfast: '08:00', lunch: '13:00', dinner: '20:00' } }, savedAt: Date.now() };
  app = createApp({ seed: { bwcs_last_plan: oldPlan } });
  check('a plan saved BEFORE snacks existed loads with the snack off and a default snack time', app.evalIn('state.snackMode') === 'off' && app.evalIn('state.times.snack') === '17:30' && app.el.snackTime.value === '17:30');
  app.el.exportCalendarBtn.click();
  const icsOld = app.blobs.get(app.anchorsClicked.filter(a => a.download === 'busywomen-cook-schedule.ics').pop().href).parts[0];
  check('...and its calendar export still works (84 events, no "undefined" times)', (icsOld.match(/BEGIN:VEVENT/g) || []).length === 84 && !/undefined|NaN/.test(icsOld));

  // ---- languages
  app = createApp();
  app.langBtns().find(b => b.dataset.lang === 'hi').click();
  app.pills('snackFilter').find(p => p.dataset.value === 'savoury').click();
  app.el.generateBtn.click();
  check('Hindi: the snack row is labelled in Hindi', app.el.scheduleOutput.innerHTML.includes('शाम का नाश्ता') && !app.el.scheduleOutput.innerHTML.includes('Evening Snack'));
  app.langBtns().find(b => b.dataset.lang === 'ta').click();
  check('Tamil: switching language re-labels the snack row in place', app.el.scheduleOutput.innerHTML.includes('மாலை சிற்றுண்டி'));
  app.langBtns().find(b => b.dataset.lang === 'en').click();

  // =====================================================================
  section('L. Colour contrast (WCAG AA 4.5:1) for every theme, from the shipped CSS');
  const lum = (hex) => { const [r,g,b] = [1,3,5].map(i => parseInt(hex.slice(i, i+2), 16) / 255).map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4)); return 0.2126*r + 0.7152*g + 0.0722*b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const blend = (fg, bg, a) => '#' + [1, 3, 5].map(i => Math.round(parseInt(fg.slice(i, i + 2), 16) * a + parseInt(bg.slice(i, i + 2), 16) * (1 - a)).toString(16).padStart(2, '0')).join('');
  const vars = (block) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map(m => [m[1], m[2]]));
  const baseVars = vars(SRC.css.match(/:root\{([^}]*)\}/)[1]);
  const themes = { teal: baseVars };
  for(const m of SRC.css.matchAll(/:root\[data-theme="(\w+)"\]\{([^}]*)\}/g)) themes[m[1]] = Object.assign({}, baseVars, vars(m[2]));
  check('found all 7 themes in the CSS', Object.keys(themes).length === 7);
  for(const [name, v] of Object.entries(themes)){
    const rows = [
      ['chili text on cream card',        ratio(v.chili, v.cream)],
      ['leaf text on cream card',         ratio(v.leaf, v.cream)],
      ['white text on chili button',      ratio(v.white, v.chili)],
      ['white text on leaf button',       ratio(v.white, v.leaf)],
      ['teal-deep text on turmeric button', ratio(v['teal-deep'], v.turmeric)],
      ['turmeric text on teal-deep hero', ratio(v.turmeric, v['teal-deep'])],
      ['ink text on cream',               ratio(v.ink, v.cream)],
      ['ink-soft text on cream',          ratio(v['ink-soft'], v.cream)],
      ['teal-mid cuisine tag on cream',   ratio(v['teal-mid'], v.cream)],
      ['teal-mid text on white (swap/lock button)', ratio(v['teal-mid'], v.white)],
      ['cream text on today-card button (14% cream overlay)', ratio(v.cream, blend(v.cream, v['teal-mid'], 0.14))],
    ];
    const bad = rows.filter(([, r]) => r < 4.5);
    check(`${name}: all ${rows.length} text pairings >= 4.5:1` + (bad.length ? '  FAILING: ' + bad.map(([l, r]) => `${l}=${r.toFixed(2)}`).join(', ') : ''), bad.length === 0);
  }
  check('"today" card title is not turmeric-on-cream (was 1.91:1)', /\.day-card\.is-today \.day-title\{ color:var\(--chili\)/.test(SRC.css));

  const { passes, fails } = check.summary();
  console.log(`\n${fails ? '❌' : '✅'}  ${passes} passed, ${fails} failed`);
  process.exit(fails ? 1 : 0);
}
main().catch(e => { console.error('SUITE CRASHED:', e); process.exit(2); });
