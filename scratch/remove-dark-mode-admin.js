const fs = require('fs');
const path = require('path');

const targetDirs = [
  path.join(__dirname, '../components/admin'),
  path.join(__dirname, '../app/admin')
];

// Matches "dark:" classes including arbitrary brackets/hex values (e.g., dark:bg-[#12151c])
const darkClassRegex = /\bshadow-warm-lg\b/g; // Wait, let's do the dark class replacement:
const regex = /\s*dark:[a-zA-Z0-9\-_\/\[\\#\]\:\.\,\%]+/g;

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;
  
  // Replace dark: classes
  content = content.replace(regex, '');
  
  // Also clean up any double spaces inside classNames
  content = content.replace(/className="([^"]*)"/g, (match, classStr) => {
    const cleaned = classStr.replace(/\s+/g, ' ').trim();
    return `className="${cleaned}"`;
  });
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Cleaned dark mode from: ${filePath}`);
  }
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      walkDir(fullPath);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      processFile(fullPath);
    }
  }
}

for (const dir of targetDirs) {
  console.log(`Processing directory: ${dir}`);
  walkDir(dir);
}
console.log('Dark mode removal complete!');
