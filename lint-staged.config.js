module.exports = {
  "*.{css,js,cjs,mjs,ts,mts,tsx,json,jsonc,json5}": [
    "biome check --write --no-errors-on-unmatched",
  ],
  "*.{md,yml,yaml,html}": ["prettier --write"],
  // A function prevents lint-staged from appending filenames, so tsc uses tsconfig.json.
  "*.{ts,mts,tsx}": () => "tsc --noEmit",
}
