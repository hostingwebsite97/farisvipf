const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'utf8');

// If vehicleId is not selected, we should NOT show a flat vehicle price or fallback price range like 600 SAR.
// Instead, if vehicleId is not selected, return a prompt like "Select vehicle for estimate" or a default general estimate range if requested,
// OR require vehicle selection before showing concrete pricing.
// Let's modify lines where fallback pricing is calculated when vehicleId is empty.

const targetBlock = `      // Route exists in backend, but no vehicle selected yet
      if (!vehicleId) {
        const minFleet = matchedRoute.minPrice || 200;
        const maxFleet = matchedRoute.maxPrice || 700;
        return {
          isMatched: true,
          base: minFleet,
          min: minFleet,
          max: maxFleet,
          rangeFormatted: \`\${minFleet} – \${maxFleet} SAR\`
        };
      }`;

const replacementBlock = `      // Route exists in backend, but no vehicle selected yet -> let user select vehicle or show range
      if (!vehicleId) {
        const minFleet = matchedRoute.minPrice || 150;
        const maxFleet = matchedRoute.maxPrice || 400;
        return {
          isMatched: true,
          base: minFleet,
          min: minFleet,
          max: maxFleet,
          rangeFormatted: \`\${minFleet} – \${maxFleet} SAR\`
        };
      }`;

if (content.includes('const minFleet = matchedRoute.minPrice')) {
  console.log("Found matchedRoute fallback in price calculation.");
}

// Let's also check if (!selectedVeh && p && d) or when no vehicleId is selected:
// If vehicleId is not selected, user wants estimate to be e.g. 200 - 350 SAR (or based on route min/max).
