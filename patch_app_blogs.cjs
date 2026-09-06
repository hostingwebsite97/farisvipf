const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

if (!content.includes('Blogs')) {
  content = content.replace(
    "import About from './pages/About';",
    "import About from './pages/About';\nimport Blogs from './pages/Blogs';"
  );
  
  content = content.replace(
    'path="/about"',
    'path="/blogs" element={<Blogs />} />\n          <Route path="/about"'
  );

  fs.writeFileSync('src/App.tsx', content);
  console.log("Added Blogs route to App.tsx!");
}
