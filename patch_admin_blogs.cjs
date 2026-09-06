const fs = require('fs');
let content = fs.readFileSync('src/pages/admin/Dashboard.tsx', 'utf8');

if (!content.includes('BlogsAdmin')) {
  content = content.replace(
    "import SystemHealthAdmin from './SystemHealthAdmin';",
    "import SystemHealthAdmin from './SystemHealthAdmin';\nimport BlogsAdmin from './BlogsAdmin';"
  );
  
  content = content.replace(
    "case 'settings':",
    "case 'blogs':\n        return <BlogsAdmin />;\n      case 'settings':"
  );

  content = content.replace(
    "icon: Settings,",
    "icon: FileText,\n      labelEn: 'Blogs & Articles',\n      labelAr: 'المقالات والمدونة',\n      id: 'blogs'\n    },\n    {\n      icon: Settings,"
  );

  fs.writeFileSync('src/pages/admin/Dashboard.tsx', content);
  console.log("Added BlogsAdmin tab to Admin Dashboard!");
}
