/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

const pathsToRemove = [
  "src/app/(app)/examples",
  "src/app/(app)/items",
  "src/tests",
  "public/data/example.json",
  "src/components/sections",
  "src/components/forms/ContactForm.tsx",
  "src/components/ui/button.stories.tsx",
  "src/components/ui/card.stories.tsx"
];

const ensureRemoved = (targetPath) => {
  const resolved = path.join(root, targetPath);
  if (!fs.existsSync(resolved)) {
    return;
  }
  fs.rmSync(resolved, { recursive: true, force: true });
};

pathsToRemove.forEach(ensureRemoved);

const homePage = path.join(root, "src/app/(app)/page.tsx");
if (fs.existsSync(homePage)) {
  fs.writeFileSync(
    homePage,
    `export default function HomePage() {\n  return (\n    <div className=\"space-y-3\">\n      <h1 className=\"text-2xl font-semibold\">Welcome</h1>\n      <p className=\"text-sm text-slate-600\">Start building your product here.</p>\n    </div>\n  );\n}\n`
  );
}

console.log("Template examples removed.");
