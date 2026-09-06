const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'undiff' in fs ? undefined : 'utf8');

// Increase z-index and ensure overflow doesn't clip the dropdowns
content = content.replace(
  /className="absolute z-50 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-56 overflow-y-auto"/g,
  'className="absolute z-[9999] left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl max-h-60 overflow-y-auto"'
);

fs.writeFileSync('src/components/BookingWidget.tsx', content);
console.log("Updated dropdown z-index and shadow for mobile visibility!");
