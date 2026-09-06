const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');

// Ensure 'blog' or 'Blogs' is in companyLinks array
if (!content.includes('/blogs')) {
  content = content.replace(
    "const companyLinks = [",
    "const companyLinks = [\n    { name: isAr ? 'المدونة' : 'Blogs', path: '/blogs', icon: BookOpen },"
  );
  if (!content.includes('import { BookOpen')) {
    content = content.replace(
      "import {",
      "import { BookOpen,"
    );
  }
  fs.writeFileSync('src/components/Header.tsx', content);
  console.log("Added Blogs to Header companyLinks!");
}
