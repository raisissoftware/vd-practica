// prisma/fix-esm.mjs
// Automatically adds "type": "commonjs" to the generated Prisma client's
// package.json so it works in an ESM project ("type": "module").
// This runs after `prisma generate` via the "postgenerate" script.

import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgPath = resolve(__dirname, '..', 'src', 'generated', 'prisma', 'package.json');

const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
if (pkg.type !== 'commonjs') {
  pkg.type = 'commonjs';
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.log('✔ Patched generated prisma/package.json with "type": "commonjs"');
} else {
  console.log('✔ Generated prisma/package.json already has "type": "commonjs"');
}
