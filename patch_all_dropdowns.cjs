const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'utf8');

// Ensure all absolute dropdown lists / datalists or custom dropdown wrappers in BookingWidget have high z-index (z-[9999])
content = content.replace(/z-50/g, 'z-[9999]');
content = content.replace(/z-\[9999\]/g, 'z-[9999]'); // idempotent

fs.writeFileSync('src/components/BookingWidget.tsx', content);
console.log("Applied global z-[9999] fix to all BookingWidget dropdowns!");
