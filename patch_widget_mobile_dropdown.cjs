const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'utf8');

// Replace standard input + datalist with a clickable dropdown / interactive suggestion list for mobile and desktop
const targetInput = `                <div className="relative">
                  <input
                    list="pickup-locations-list"
                    type="text"
                    required
                    value={pickup}
                    onBlur={() => setTouched(prev => ({ ...prev, pickup: true }))}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder={isAr ? 'مثال: مطار جدة (JED) أو فندقك' : 'e.g., Jeddah Airport (JED) or Hotel'}
                    aria-label={t('pickup_location')}
                    className={\`w-full bg-white border px-3 py-2 sm:py-1.5 min-h-[38px] rounded-xl text-xs sm:text-sm font-medium text-[var(--color-dark-charcoal)] outline-none transition-all \${
                      touched.pickup && !isPickupValid
                        ? 'border-rose-400 focus:ring-1 focus:ring-rose-400 bg-rose-50/20'
                        : isPickupValid && touched.pickup
                        ? 'border-emerald-400 focus:ring-1 focus:ring-emerald-400'
                        : 'border-slate-200 focus:ring-1 focus:ring-[var(--color-saudi-green)] focus:border-[var(--color-saudi-green)]'
                    }\`}
                  />
                  <datalist id="pickup-locations-list">
                    {locations.map(l => <option key={l} value={l} />)}
                  </datalist>
                </div>`;

const replacementInput = `                <div className="relative">
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      required
                      value={pickup}
                      onFocus={() => setShowPickupDropdown(true)}
                      onBlur={() => setTimeout(() => setShowPickupDropdown(false), 200)}
                      onChange={(e) => { setPickup(e.target.value); setShowPickupDropdown(true); }}
                      placeholder={isAr ? 'مثال: مطار جدة (JED) أو فندقك' : 'e.g., Jeddah Airport (JED) or Hotel'}
                      aria-label={t('pickup_location')}
                      className={\`w-full bg-white border px-3 py-2 sm:py-1.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-medium text-[var(--color-dark-charcoal)] outline-none transition-all \${
                        touched.pickup && !isPickupValid
                          ? 'border-rose-400 focus:ring-1 focus:ring-rose-400 bg-rose-50/20'
                          : isPickupValid && touched.pickup
                          ? 'border-emerald-400 focus:ring-1 focus:ring-emerald-400'
                          : 'border-slate-200 focus:ring-1 focus:ring-[var(--color-saudi-green)] focus:border-[var(--color-saudi-green)]'
                      }\`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPickupDropdown(!showPickupDropdown)}
                      className="absolute right-2 px-2 py-1 text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
                    >
                      ▼
                    </button>
                  </div>
                  {showPickupDropdown && (
                    <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-y-auto">
                      {locations.filter(l => l.toLowerCase().includes((pickup || '').toLowerCase())).map(l => (
                        <div
                          key={l}
                          onClick={() => { setPickup(l); setShowPickupDropdown(false); setTouched(prev => ({ ...prev, pickup: true })); }}
                          className="px-3 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer border-b border-slate-50 last:border-none"
                        >
                          {l}
                        </div>
                      ))}
                      {locations.filter(l => l.toLowerCase().includes((pickup || '').toLowerCase())).length === 0 && (
                        <div className="px-3 py-2 text-xs text-slate-400">{isAr ? 'لا توجد نتائج مطابقة' : 'No matching locations'}</div>
                      )}
                    </div>
                  )}
                </div>`;

if (content.includes(targetInput)) {
  content = content.replace(targetInput, replacementInput);
  
  // Also add showPickupDropdown state
  content = content.replace(
    'const [pickup, setPickup] = useState',
    'const [showPickupDropdown, setShowPickupDropdown] = useState(false);\n  const [pickup, setPickup] = useState'
  );
  
  fs.writeFileSync('src/components/BookingWidget.tsx', content);
  console.log("Successfully patched pickup input with interactive mobile dropdown!");
} else {
  console.log("Target input not found exactly.");
}
