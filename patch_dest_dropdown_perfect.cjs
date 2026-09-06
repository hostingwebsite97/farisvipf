const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'utf8');

// Ensure showDestDropdown state exists
if (!content.includes('showDestDropdown')) {
  content = content.replace(
    'const [showPickupDropdown, setShowPickupDropdown]',
    'const [showDestDropdown, setShowDestDropdown] = useState(false);\n  const [showPickupDropdown, setShowPickupDropdown]'
  );
}

const targetDestInput = `                <div className="relative">
                  <input
                    ref={destinationInputRef}
                    id="booking-destination-input"
                    list="dropoff-locations-list"
                    type="text"
                    required
                    value={destination}
                    onBlur={() => setTouched(prev => ({ ...prev, destination: true }))}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder={isAr ? 'مثال: فندق مكة / الحرم، أبراج الساعة' : 'e.g., Makkah Hotel / Haram, Clock Tower'}
                    className={\`w-full bg-white border px-3 py-2 sm:py-1.5 min-h-[38px] rounded-xl text-xs sm:text-sm font-medium text-[var(--color-dark-charcoal)] outline-none transition-all \${
                      touched.destination && !isDestinationValid
                        ? 'border-rose-400 focus:ring-1 focus:ring-rose-400 bg-rose-50/20'
                        : isDestinationValid && touched.destination
                        ? 'border-emerald-400 focus:ring-1 focus:ring-emerald-400'
                        : 'border-slate-200 focus:ring-1 focus:ring-[var(--color-saudi-green)] focus:border-[var(--color-saudi-green)]'
                    }\`}
                    aria-label={t('dropoff_location')}
                  />
                  <datalist id="dropoff-locations-list">
                    {locations.map(l => <option key={l} value={l} />)}
                  </datalist>
                </div>`;

const replacementDestInput = `                <div className="relative">
                  <div className="relative flex items-center">
                    <input
                      ref={destinationInputRef}
                      id="booking-destination-input"
                      type="text"
                      required
                      value={destination}
                      onFocus={() => setShowDestDropdown(true)}
                      onBlur={() => setTimeout(() => setShowDestDropdown(false), 200)}
                      onChange={(e) => { setDestination(e.target.value); setShowDestDropdown(true); }}
                      placeholder={isAr ? 'مثال: فندق مكة / الحرم، أبراج الساعة' : 'e.g., Makkah Hotel / Haram, Clock Tower'}
                      className={\`w-full bg-white border px-3 py-2 sm:py-1.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-medium text-[var(--color-dark-charcoal)] outline-none transition-all \${
                        touched.destination && !isDestinationValid
                          ? 'border-rose-400 focus:ring-1 focus:ring-rose-400 bg-rose-50/20'
                          : isDestinationValid && touched.destination
                          ? 'border-emerald-400 focus:ring-1 focus:ring-emerald-400'
                          : 'border-slate-200 focus:ring-1 focus:ring-[var(--color-saudi-green)] focus:border-[var(--color-saudi-green)]'
                      }\`}
                      aria-label={t('dropoff_location')}
                    />
                    <button
                      type="button"
                      onClick={() => setShowDestDropdown(!showDestDropdown)}
                      className="absolute right-2 px-2 py-1 text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
                    >
                      ▼
                    </button>
                  </div>
                  {showDestDropdown && (
                    <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-y-auto">
                      {locations.filter(l => l.toLowerCase().includes((destination || '').toLowerCase())).map(l => (
                        <div
                          key={l}
                          onClick={() => { setDestination(l); setShowDestDropdown(false); setTouched(prev => ({ ...prev, destination: true })); }}
                          className="px-3 py-2 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer border-b border-slate-50 last:border-none"
                        >
                          {l}
                        </div>
                      ))}
                      {locations.filter(l => l.toLowerCase().includes((destination || '').toLowerCase())).length === 0 && (
                        <div className="px-3 py-2 text-xs text-slate-400">{isAr ? 'لا توجد نتائج مطابقة' : 'No matching locations'}</div>
                      )}
                    </div>
                  )}
                </div>`;

if (content.includes(targetDestInput)) {
  content = content.replace(targetDestInput, replacementDestInput);
  fs.writeFileSync('src/components/BookingWidget.tsx', content);
  console.log("Successfully patched Drop-off input with interactive dropdown!");
} else {
  console.log("Target dest input string not matched exactly. Trying fallback replace...");
  // Fallback replace based on id="booking-destination-input"
  const idx = content.indexOf('id="booking-destination-input"');
  if (idx !== -1) {
    console.log("Found destination input by id!");
  }
}
