// Writes the shadcn registry: one item per icon, so `npx shadcn add Mamdism/mo-icons/bell` copies just that icon.
import fs from 'node:fs';
const src = fs.readFileSync('src/generated.ts', 'utf8');
fs.rmSync('registry', { recursive: true, force: true });
fs.mkdirSync('registry', { recursive: true });
fs.copyFileSync('src/create-icon.tsx', 'registry/create-icon.tsx');
fs.copyFileSync('src/styles.css', 'registry/mo-icons.css');
const file = (path, name) => ({ path, type: 'registry:file', target: `components/mo-icons/${name}` });
const items = [...src.matchAll(/^export const (\w+) = \/\* @__PURE__ \*\/ createIcon\("([^"]+)".*$/gm)].map(([line, id, name]) => {
  fs.writeFileSync(`registry/${name}.tsx`, `// Solar Icons by 480 Design, CC BY 4.0. Animation by Mo Ui Kit (mouikit.xyz).\nimport './mo-icons.css';\nimport { createIcon } from './create-icon';\n\n${line}\n`);
  return { name, type: 'registry:component', title: id, description: `Animated ${name.replace(/-/g, ' ')} icon.`,
    files: [file('registry/create-icon.tsx', 'create-icon.tsx'), file('registry/mo-icons.css', 'mo-icons.css'), file(`registry/${name}.tsx`, `${name}.tsx`)] };
});
fs.writeFileSync('registry.json', JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'mo-icons', homepage: 'https://mouikit.xyz', items }, null, 1));
console.log(items.length, 'items');
