const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'utf8');

// Ensure showDestDropdown state exists
if (!content.includes('showDestDropdown')) {
  content = content.replace(
    'const [showPickupDropdown, setShowPickupDropdown]',
    'const [showDestDropdown, setShowDestDropdown] = useState(false);\n  const [showPickupDropdown, setShowPickupDropdown]'
  );
}

// Fix the destination input block to include dropdown button and conditional list
const targetDestBlockPattern = /\{[/]* Drop-off \/\}[^]*?\{\/\* Destination \*\/\}/s;
// Let's inspect the destination input in BookingWidget.tsx around drop-off location
console.log("Checking destination field...");
