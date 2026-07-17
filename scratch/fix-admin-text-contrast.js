const fs = require('fs');
const path = require('path');

const targetDirs = [
  path.join(__dirname, '../components/admin'),
  path.join(__dirname, '../app/admin')
];

const replacements = [
  { from: /text-\[#DFF0C4\]/g, to: 'text-[#7FA34A]' },
  { from: /text-amber-300/g, to: 'text-[#C47D20]' },
  { from: /text-amber-100/g, to: 'text-[#3B352F]' }
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;
  
  for (const rep of replacements) {
    content = content.replace(rep.from, rep.to);
  }
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated: ${filePath}`);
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
console.log('Text contrast fix complete!');
