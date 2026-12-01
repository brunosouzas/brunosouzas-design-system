// Components take colours only from the tokens (spec motion-components; tasks
// 3.2): no `#` with three or six hex digits, `rgb(` or `hsl(` in src/brand/.
// `transparent` and `none` are allowed.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { builtinModules } from "node:module";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));
const COLOUR_LITERAL = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_])|\b(?:rgba?|hsla?)\(/g;

/** Node built-ins without the `node:` prefix (`fs`, `module`, `fs/promises`), and the subsetter package. */
const UNSAFE_BARE = [...builtinModules.filter((name) => !name.startsWith("_")), "harfbuzzjs"]
  .map((name) => name.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"))
  .join("|");
/** An import of a `node:` module, a bare built-in, `harfbuzzjs` or `../fonts/`, in any form: `from`, side-effect, dynamic `import()` or `require()`. */
const UNSAFE_IMPORT = new RegExp(`(?:from\\s+|import\\s*\\(?\\s*|require\\(\\s*)["'](?:node:|\\.\\./fonts/|(?:${UNSAFE_BARE})(?:/[^"']*)?["'])`);
/** Relative specifiers a module imports or re-exports, in any form. */
const relativeImports = (source: string): string[] =>
  [...source.matchAll(/(?:\bfrom\s+|\bimport\s*\(?\s*|\brequire\(\s*)["'](\.{1,2}\/[^"']+)["']/g)].map((m) => m[1]);
/** The source file a relative specifier names (`.js` written for `.ts`, or no extension). */
const resolveSource = (from: string, specifier: string): string => {
  const base = join(dirname(from), specifier);
  const candidates = [base, base.replace(/\.js$/, ".ts"), base.replace(/\.js$/, ".tsx"), `${base}.ts`, `${base}.tsx`, join(base, "index.ts")];
  const found = candidates.find((path) => existsSync(path) && statSync(path).isFile());
  if (found === undefined) throw new Error(`cannot resolve ${specifier} from ${relative(repoRoot, from)}`);
  return found;
};
/** The source of package.json `exports["."]` (its `import`, from dist/ back to the .ts in the repository). */
const rootEntry = (): string => {
  const manifest = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8")) as { exports: { ".": { import: string } } };
  return join(repoRoot, manifest.exports["."].import.replace(/^\.\/dist\//, "").replace(/\.js$/, ".ts"));
};
/** Every module reachable from `entry` through relative imports, the entry included. */
const reachable = (entry: string): string[] => {
  const seen = new Set<string>();
  const visit = (path: string) => {
    if (seen.has(path)) return;
    seen.add(path);
    for (const specifier of relativeImports(readFileSync(path, "utf8"))) visit(resolveSource(path, specifier));
  };
  visit(entry);
  return [...seen].sort();
};

/** Every colour literal under `folder`, as "file:line: literal" relative to the repository. */
const colourLiterals = (folder: string): string[] => {
  const found: string[] = [];
  const visit = (path: string) => {
    if (statSync(path).isDirectory()) {
      for (const name of readdirSync(path).sort()) visit(join(path, name));
      return;
    }
    if (!/\.(ts|tsx)$/.test(path)) return;
    readFileSync(path, "utf8")
      .split("\n")
      .forEach((line, index) => {
        for (const match of line.matchAll(COLOUR_LITERAL)) found.push(`${relative(repoRoot, path)}:${index + 1}: ${match[0]}`);
      });
  };
  visit(join(repoRoot, folder));
  return found;
};

const TOP_LEVEL_STATE = /\bcolor\.(healthy|blocked|transitional|caller|backend|failure|failFast)\b/g;
/** Every read of a top-level state colour under `folder`, as "file:line: path". */
const topLevelStateColours = (folder: string): string[] => {
  const found: string[] = [];
  const visit = (path: string) => {
    if (statSync(path).isDirectory()) {
      for (const name of readdirSync(path).sort()) visit(join(path, name));
      return;
    }
    if (!/\.(ts|tsx)$/.test(path)) return;
    readFileSync(path, "utf8")
      .split("\n")
      .forEach((line, index) => {
        for (const match of line.matchAll(TOP_LEVEL_STATE)) found.push(`${relative(repoRoot, path)}:${index + 1}: ${match[0]}`);
      });
  };
  visit(join(repoRoot, folder));
  return found;
};

describe("Component values come from the tokens", () => {
  test("Colour literal in a component", () => {
    expect(colourLiterals("test/fixtures/colour-literals")).toEqual([
      "test/fixtures/colour-literals/HexBlock.ts:4: #FF8A3D",
      "test/fixtures/colour-literals/RgbBlock.ts:5: rgb(",
    ]);
  });

  test("Real sources are clean", () => {
    expect(colourLiterals("src/brand")).toEqual([]);
    // No file reads a removed top-level state colour instead of color.state.* (change identity-v2-type-pieces-cleanup).
    expect(topLevelStateColours("src/brand")).toEqual([]);
  });

  // The components are not rendered here: their source shows where outlines, radii and shadows come from.
  test("Component source reads the tokens", () => {
    const reads: [file: string, component: string, values: string[]][] = [
      ["components.tsx", "InkBlock", ["outline.block", "radius.block", "shadow.block"]],
      ["components.tsx", "Pill", ["outline.small", "radius.pill", "shadow.pill"]],
      ["flow-components.tsx", "ContainerTab", ["outline.small", "radius.pill", "shadow.pill"]],
      ["components.tsx", "CallSquare", ["outline.small", "radius.small", "shadow.small"]],
      ["components.tsx", "Tokens", ["outline.small", "shadow.small"]],
      ["components.tsx", "Arrow", ["outline.arrow"]],
      ["components.tsx", "Countdown", ["outline.small"]],
    ];
    for (const [file, component, values] of reads) {
      const source = readFileSync(join(repoRoot, "src/brand", file), "utf8");
      const start = source.indexOf(`export const ${component}:`);
      expect(start, component).toBeGreaterThanOrEqual(0);
      const end = source.indexOf("export const ", start + 1);
      const body = source.slice(start, end === -1 ? undefined : end);
      for (const value of values) expect(body, `${component} reads ${value}`).toMatch(new RegExp(`\\b${value.replace(".", "\\.")}\\b`));
    }
    const literalStart = /\b(?:strokeWidth|border|borderRadius|boxShadow)\s*[=:]\s*\{?\s*["'`]?\s*-?\.?\d/;
    for (const line of ["strokeWidth={3}", "border: `3px solid ${color.ink}`", "borderRadius: 8,", 'boxShadow: "4px 4px 0"']) {
      expect(literalStart.test(line), line).toBe(true);
    }
    for (const file of ["components.tsx", "flow-components.tsx"]) {
      expect(readFileSync(join(repoRoot, "src/brand", file), "utf8"), file).not.toMatch(literalStart);
    }
  });

  // Spec illustration-pieces, "Colours only from tokens" (change illustration-pieces, tasks 2.4).
  test("Source without literals", () => {
    expect(colourLiterals("src/pieces")).toEqual([]);
  });

  // Spec illustration-pieces, "Pure pieces": piece modules read nothing (no node: imports).
  test("No file access in piece modules", () => {
    const offenders = readdirSync(join(repoRoot, "src/pieces"))
      .filter((name) => /\.(ts|tsx)$/.test(name))
      .filter((name) => /from\s+["']node:/.test(readFileSync(join(repoRoot, "src/pieces", name), "utf8")));
    expect(offenders).toEqual([]);
  });

  // Spec illustration-pieces, "Fonts entry point" (change identity-v2-type-pieces-cleanup, task 1.3):
  // the embedding reads files and loads WebAssembly, so only the subpath ./fonts exports it.
  // Every import form counts (static, side-effect, dynamic, require), in every
  // piece module and in every module the root entry reaches by relative imports.
  test("Root entry stays pure", async () => {
    for (const line of ['import "node:fs";', 'await import("node:fs")', 'import ( "../fonts/embed.ts" )', 'require("node:path")', 'require( "../fonts/x")', 'export * from "../fonts/embed.ts"', 'import { readFileSync } from "fs";', 'import "harfbuzzjs";', 'await import("fs/promises")', 'require("module")']) {
      expect(UNSAFE_IMPORT.test(line), line).toBe(true);
    }
    expect(UNSAFE_IMPORT.test('import { el } from "./node.ts"')).toBe(false);
    expect(UNSAFE_IMPORT.test('import { tokens } from "../../tokens/generated/tokens.ts"')).toBe(false);
    expect(UNSAFE_IMPORT.test('import { fsLike } from "./fs.ts"')).toBe(false);
    const pieceModules = readdirSync(join(repoRoot, "src/pieces"))
      .filter((name) => /\.(ts|tsx)$/.test(name))
      .map((name) => join(repoRoot, "src/pieces", name));
    const reached = reachable(rootEntry());
    expect(reached.map((path) => relative(repoRoot, path))).toContain("src/pieces/library.ts");
    expect(reached.map((path) => relative(repoRoot, path))).toContain("tokens/generated/tokens.ts");
    const offenders = [...new Set([...pieceModules, ...reached])]
      .filter((path) => UNSAFE_IMPORT.test(readFileSync(path, "utf8")) || path.startsWith(join(repoRoot, "src/fonts")))
      .map((path) => relative(repoRoot, path));
    expect(offenders).toEqual([]);
    // The walk would see it: the fonts module itself is not pure.
    expect(UNSAFE_IMPORT.test(readFileSync(join(repoRoot, "src/fonts/embed.ts"), "utf8"))).toBe(true);
    const root = await import("../../src/pieces/index");
    expect("embedFonts" in root).toBe(false);
  });
});
