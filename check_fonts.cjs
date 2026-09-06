const fs = require('fs');
const indexHtml = fs.readFileSync('index.html', 'utf8');
console.log("Index.html fonts/stylesheets:");
console.log(indexHtml);
