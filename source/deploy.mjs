// npm run deploy : builds the site and copies it to the repository root,
// which is the folder that GitHub Pages shows at https://profile.chandus7.in
import { execSync } from 'node:child_process';
import { cpSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const here = import.meta.dirname;
const root = resolve(here, '..');
if (!existsSync(resolve(root, 'CNAME'))) throw new Error('CNAME not found: run this inside the "source" folder of the website repository.');

execSync('npx astro build', { cwd: here, stdio: 'inherit', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });

const made = readdirSync(resolve(here, 'dist'));
if (made.some((n) => ['.git', 'source', 'CNAME'].includes(n))) throw new Error('A file in "public" has a name that is not allowed.');
for (const name of made) rmSync(resolve(root, name), { recursive: true, force: true });
cpSync(resolve(here, 'dist'), root, { recursive: true });
console.log(`\nCopied to the website folder: ${made.join(', ')}\nNow put it online:\n  git add -A\n  git commit -m "Update portfolio"\n  git push`);
