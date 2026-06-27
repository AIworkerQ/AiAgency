import fs from "fs";
import path from "path";

const replacements = [
  ["text-white/80", "text-muted-strong"],
  ["text-white/70", "text-muted-strong"],
  ["text-white/60", "text-muted"],
  ["text-white/55", "text-muted"],
  ["text-white/50", "text-muted-subtle"],
  ["text-white/45", "text-muted-subtle"],
  ["text-white/40", "text-muted-subtle"],
  ["text-white/30", "text-muted-subtle"],
  ["placeholder:text-white/30", "placeholder:text-placeholder"],
  ["border-white/15", "border-border-strong"],
  ["border-white/20", "border-border-strong"],
  ["border-white/10", "border-border"],
  ["border-white/8", "border-border"],
  ["bg-white/[0.06]", "bg-card-hover"],
  ["bg-white/[0.03]", "bg-card"],
  ["hover:bg-white/[0.06]", "hover:bg-card-hover"],
  ["hover:bg-white/15", "hover:bg-card-hover"],
  ["hover:bg-white/10", "hover:bg-card-hover"],
  ["bg-white/10", "bg-card-hover"],
  ["bg-white/5", "bg-card"],
  ["bg-black/90", "bg-surface-overlay"],
  ["bg-black/70", "bg-surface-elevated"],
  ["bg-black/40", "bg-surface"],
  ["hover:border-white/30", "hover:border-border-strong"],
  ["hover:border-white/20", "hover:border-border-strong"],
  ["hover:text-white", "hover:text-foreground"],
  ["text-violet-300", "text-accent"],
  ["text-violet-400", "text-primary"],
  ["hover:text-violet-300", "hover:text-primary/80"],
  ["focus-visible:ring-white/30", "focus-visible:ring-ring"],
  ["from-white/[0.05]", "from-foreground/5"],
  ["bg-violet-600/25", "bg-glow-violet"],
  ["bg-blue-600/15", "bg-glow-blue"],
  ["bg-cyan-600/10", "bg-glow-cyan"],
  ["bg-violet-600/15", "bg-glow-violet"],
  ["border-white/5", "border-border"],
  ["bg-white/[0.01]", "bg-background"],
  ["bg-white/[0.02]", "bg-card"],
  ["bg-white/[0.04]", "bg-card"],
  ["bg-white/[0.05]", "bg-card"],
  ["hover:bg-white/[0.04]", "hover:bg-card-hover"],
  ["hover:bg-white/[0.07]", "hover:bg-card-hover"],
  ["border-white/12", "border-border-strong"],
  ["bg-black/50", "bg-surface-elevated"],
  ["shadow-black/40", "shadow-shadow/40"],
  ["text-white/35", "text-muted-subtle"],
  ["bg-black/30", "bg-surface"],
  ["bg-black/60", "bg-surface-elevated"],
  ["border-white/30", "border-border-strong"],
  ["bg-white/20", "bg-card-hover"],
  ["hover:bg-white/40", "hover:bg-card-hover"],
  ["bg-black/20", "bg-surface"],
];

const keepWhitePattern =
  /from-violet|to-blue|to-violet|bg-violet-6|bg-emerald|bg-gradient|text-white shadow|variant="gradient"/;

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory() && ent.name !== "node_modules") walk(p, files);
    else if (ent.isFile() && (p.endsWith(".tsx") || p.endsWith(".ts"))) files.push(p);
  }
  return files;
}

const root = path.resolve("src");
let changed = 0;

for (const file of walk(root)) {
  let content = fs.readFileSync(file, "utf8");
  const original = content;

  for (const [from, to] of replacements) {
    content = content.split(from).join(to);
  }

  content = content.replace(/\btext-white\b/g, (match, offset, str) => {
    const before = str.slice(Math.max(0, offset - 120), offset);
    const after = str.slice(offset, offset + 120);
    if (keepWhitePattern.test(before + after)) return match;
    return "text-foreground";
  });

  if (content !== original) {
    fs.writeFileSync(file, content);
    changed++;
    console.log("updated:", path.relative(root, file));
  }
}

console.log("Total files updated:", changed);
