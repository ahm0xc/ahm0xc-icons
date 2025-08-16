import { readdir, readFile, mkdir, writeFile, rm } from "node:fs/promises";
import { join, basename } from "node:path";
import { optimize } from "svgo";
import { transform } from "@svgr/core";

const ASSETS_DIR = "icons";
const OUT_WEB = "src/web";
const OUT_NATIVE = "src/native";

function pascalCase(name: string) {
  const digitToWord: Record<string, string> = {
    "0": "Zero",
    "1": "One",
    "2": "Two",
    "3": "Three",
    "4": "Four",
    "5": "Five",
    "6": "Six",
    "7": "Seven",
    "8": "Eight",
    "9": "Nine",
  };

  // Map specific symbols to words (keep minimal to avoid unintended renames)
  const symbolToWord: Record<string, string> = {
    ":": "Colon",
  };

  // Expand leading digits to words (e.g., 3d -> Three d)
  let working = name.replace(/^\d+/, (digits) =>
    digits
      .split("")
      .map((d) => digitToWord[d] ?? d)
      .join(" ")
  );

  // Replace non-alphanumeric characters:
  // - If mapped in symbolToWord, insert the word token
  // - Otherwise, treat as a separator (space)
  working = Array.from(working)
    .map((ch) => {
      if (/[a-zA-Z0-9]/.test(ch)) return ch;
      const mapped = symbolToWord[ch];
      return mapped ? ` ${mapped} ` : " ";
    })
    .join("");

  // Title-case each word and join
  const titled = working
    .trim()
    .replace(/(^[a-zA-Z0-9]|\s[a-zA-Z0-9])/g, (m) => m.trim().toUpperCase())
    .replace(/\s+/g, "");

  // Fallback if empty
  const result = titled || "Icon";

  // Ensure the identifier starts with a letter or underscore
  if (!/^[A-Za-z_]/.test(result)) {
    return `Icon${result}`;
  }
  return result;
}

async function ensureDir(dir: string) {
  await mkdir(dir, { recursive: true });
}

async function cleanOut() {
  await rm(OUT_WEB, { recursive: true, force: true }).catch(() => {});
  await rm(OUT_NATIVE, { recursive: true, force: true }).catch(() => {});
}

async function generate() {
  await cleanOut();
  await ensureDir(OUT_WEB);
  await ensureDir(OUT_NATIVE);

  const files = (await readdir(ASSETS_DIR)).filter(f => f.endsWith(".svg"));
  const webExports: string[] = [];
  const nativeExports: string[] = [];
  const usedNamesLower = new Set<string>();

  for (const file of files) {
    const svgPath = join(ASSETS_DIR, file);
    const raw = await readFile(svgPath, "utf8");

    if (!raw.toLowerCase().includes("<svg")) {
      console.warn(`Skipping non-SVG content: ${file}`);
      continue;
    }

    const { data: optimized } = optimize(raw, {
      multipass: true,
      plugins: [
        "preset-default",
        { name: "removeDimensions" },
        { name: "removeXMLNS" }
      ]
    }) as any;

    if (!optimized.toLowerCase().includes("<svg")) {
      console.warn(`Skipping after optimization (no <svg>): ${file}`);
      continue;
    }

    const rawName = pascalCase(basename(file, ".svg")) || "Icon";
    let compName = `${rawName}Icon`;
    if (usedNamesLower.has(compName.toLowerCase())) {
      let attempt = `${rawName}AltIcon`;
      let counter = 2;
      while (usedNamesLower.has(attempt.toLowerCase())) {
        attempt = `${rawName}Alt${counter}Icon`;
        counter += 1;
      }
      compName = attempt;
    }
    usedNamesLower.add(compName.toLowerCase());
    const webCode = await transform(
      optimized,
      {
        typescript: true,
        icon: true,
        jsxRuntime: "automatic",
        svgo: false,
        plugins: ["@svgr/plugin-jsx"],
        prettier: false
      },
      { componentName: compName }
    );

    const rnCode = await transform(
      optimized,
      {
        typescript: true,
        icon: true,
        native: true,
        jsxRuntime: "automatic",
        svgo: false,
        plugins: ["@svgr/plugin-jsx"],
        prettier: false,
      },
      { componentName: compName }
    );

    const webOut = join(OUT_WEB, `${compName}.tsx`);
    const rnOut = join(OUT_NATIVE, `${compName}.tsx`);
    await writeFile(webOut, webCode, "utf8");
    await writeFile(rnOut, rnCode, "utf8");

    webExports.push(`export { default as ${compName} } from "./${compName}";`);
    nativeExports.push(`export { default as ${compName} } from "./${compName}";`);
  }

  await writeFile(join(OUT_WEB, "index.ts"), webExports.join("\n") + "\n", "utf8");
  await writeFile(join(OUT_NATIVE, "index.ts"), nativeExports.join("\n") + "\n", "utf8");
}

generate().catch((e) => {
  console.error(e);
  process.exit(1);
});
