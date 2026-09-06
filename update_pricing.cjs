const fs = require('fs');
let content = fs.readFileSync('src/components/BookingWidget.tsx', 'utf8');

// Replace the fallback ranges to be strictly 200 - 350 SAR (or route specific if available) when vehicle is not selected yet
const target1 = `      if (!vehicleId) {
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

const replacement1 = `      if (!vehicleId) {
        return {
          isMatched: true,
          base: 200,
          min: 200,
          max: 350,
          rangeFormatted: '200 – 350 SAR'
        };
      }`;

if (content.includes(target1)) {
  content = content.replace(target1, replacement1);
}

// Also for generic route when not in backend:
const target2 = `    if (selectedVeh && p && d) {
      let estBase = selectedVeh.startingPrice || 300;
      if (tripType === 'Round Trip') estBase *= 2;
      const minRange = Math.max(150, Math.floor((estBase * 0.9) / 10) * 10);
      const maxRange = Math.max(minRange + 50, Math.ceil((estBase * 1.2) / 10) * 10);
      return {
        isMatched: true,
        base: estBase,
        min: minRange,
        max: maxRange,
        rangeFormatted: \`\${minRange} – \${maxRange} SAR\`
      };
    }`;

const replacement2 = `    if (p && d) {
      if (!vehicleId) {
        return {
          isMatched: true,
          base: 200,
          min: 200,
          max: 350,
          rangeFormatted: '200 – 350 SAR'
        };
      }
      let estBase = selectedVeh ? (selectedVeh.startingPrice || 300) : 250;
      if (tripType === 'Round Trip') estBase *= 2;
      const minRange = Math.max(150, Math.floor((estBase * 0.9) / 10) * 10);
      const maxRange = Math.max(minRange + 50, Math.ceil((estBase * 1.2) / 10) * 10);
      return {
        isMatched: true,
        base: estBase,
        min: minRange,
        max: maxRange,
        rangeFormatted: \`\${minRange} – \${maxRange} SAR\`
      };
    }`;

if (content.includes(target2)) {
  content = content.replace(target2, replacement2);
}

fs.writeFileSync('src/components/BookingWidget.tsx', content);
console.log("Updated pricing estimation to show 200 - 350 SAR when vehicle is not selected yet!");
