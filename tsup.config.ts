import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: { "web/index": "src/web/index.ts" },
    format: ["esm"],
    dts: { entry: "src/web/index.ts" },
    sourcemap: true,
    clean: true,
  },
  {
    entry: { "native/index": "src/native/index.ts" },
    format: ["esm"],
    dts: { entry: "src/native/index.ts" },
    sourcemap: true,
  },
]);
