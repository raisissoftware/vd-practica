const fs = require('fs');
const path = require('path');

const targetDirs = [
  path.join(__dirname, '../components/admin'),
  path.join(__dirname, '../app/admin')
];

const replacements = [
  // Backgrounds
  { from: /bg-\[#2B1B13\]\/60/g, to: 'bg-white' },
  { from: /bg-\[#2B1B13\]\/40/g, to: 'bg-white' },
  { from: /bg-\[#2B1B13\]\/30/g, to: 'bg-[#FAF6EE]' },
  { from: /bg-\[#2B1B13\]\/20/g, to: 'bg-[#FAF6EE]' },
  { from: /bg-\[#2B1B13\]/g, to: 'bg-[#FAF6EE]' },
  { from: /bg-\[#24160F\]\/80/g, to: 'bg-white' },
  { from: /bg-\[#24160F\]/g, to: 'bg-[#FAF6EE]' },
  { from: /bg-\[#301C12\]\/50/g, to: 'bg-[#FAF6EE]' },
  { from: /bg-\[#301C12\]\/80/g, to: 'bg-white' },
  { from: /bg-\[#301C12\]/g, to: 'bg-[#FAF6EE]' },
  { from: /bg-\[#1c100a\]/g, to: 'bg-[#F5EBE0]' },
  { from: /bg-amber-950\/20/g, to: 'bg-[#F7B44A]/10' },
  { from: /bg-[#7FA34A]\/25/g, to: 'bg-[#7FA34A]/10' },

  // Borders
  { from: /border-\[#4A3225\]\/30/g, to: 'border-[#F1E8DA]' },
  { from: /border-\[#4A3225\]\/40/g, to: 'border-[#F1E8DA]' },
  { from: /border-\[#4A3225\]\/45/g, to: 'border-[#F1E8DA]' },
  { from: /border-\[#4A3225\]\/50/g, to: 'border-[#F1E8DA]' },
  { from: /border-\[#4A3225\]\/60/g, to: 'border-[#F1E8DA]' },
  { from: /border-\[#4A3225\]/g, to: 'border-[#F1E8DA]' },
  { from: /border-amber-900\/50/g, to: 'border-[#F1E8DA]' },

  // Texts
  { from: /text-amber-200\/60/g, to: 'text-[#6C665F]' },
  { from: /text-amber-200\/50/g, to: 'text-[#6C665F]/60' },
  { from: /text-amber-200\/40/g, to: 'text-[#6C665F]/40' },
  { from: /text-amber-200\/65/g, to: 'text-[#6C665F]' },
  { from: /text-amber-200/g, to: 'text-[#C47D20]' },
  { from: /text-amber-100\/90/g, to: 'text-[#3B352F]' },
  { from: /text-amber-100/g, to: 'text-[#3B352F]' },
  { from: /text-amber-50/g, to: 'text-[#3B352F]' },
  { from: /text-[#DFF0C4]/g, to: 'text-[#7FA34A]' },
  { from: /text-amber-300/g, to: 'text-[#C47D20]' },
  { from: /text-amber-400/g, to: 'text-[#C47D20]' },
  { from: /placeholder-amber-200\/20/g, to: 'placeholder-[#6C665F]/30' },
  { from: /hover:bg-white\/\[0\.03\]/g, to: 'hover:bg-[#FAF6EE]' },

  // Layout Text Colors (where text-white was used inside dark panels)
  { from: /text-white font-heading/g, to: 'text-[#3B352F] font-heading' },
  { from: /text-white font-bold/g, to: 'text-[#3B352F] font-bold' },
  { from: /text-white truncate/g, to: 'text-[#3B352F] truncate' },
  { from: /text-white pr-8/g, to: 'text-[#3B352F] pr-8' },
  { from: /text-white line-clamp/g, to: 'text-[#3B352F] line-clamp' },
  { from: /text-white hover:text/g, to: 'text-[#3B352F] hover:text' },
  { from: /text-white/g, to: 'text-[#3B352F]' },
  // Restore text-white for buttons or badge elements specifically if needed
  { from: /bg-[#3B352F] text-[#3B352F]/g, to: 'bg-[#3B352F] text-white' },
  { from: /bg-\[#3B352F\] text-\[#3B352F\]/g, to: 'bg-[#3B352F] text-white' },
  { from: /bg-\[#7FA34A\] text-\[#3B352F\]/g, to: 'bg-[#7FA34A] text-white' },
  { from: /bg-indigo-600 text-\[#3B352F\]/g, to: 'bg-indigo-600 text-white' },
  { from: /bg-emerald-600 text-\[#3B352F\]/g, to: 'bg-emerald-600 text-white' },
  { from: /bg-rose-600 text-\[#3B352F\]/g, to: 'bg-rose-600 text-white' },
  { from: /bg-[#E87A63] text-\[#3B352F\]/g, to: 'bg-[#E87A63] text-white' }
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
console.log('Theme styling complete!');
