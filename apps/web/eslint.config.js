import svelte from "eslint-plugin-svelte";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import { createBaseConfig } from "../../eslint.config.base.js";
import svelteConfig from "./svelte.config.js";

const displayCode = {
  regex: String.raw`^svelte(/|$)|\.svelte(\.ts)?$`,
  message: "Calculations never import display code.",
};
const outsidePatternFolder = "Calculations import only from src/pattern/.";

export default defineConfig([
  createBaseConfig(import.meta.dirname),
  {
    files: ["**/*.svelte"],
    extends: [tseslint.configs.recommendedTypeChecked],
  },
  // After typescript-eslint, whose parser would otherwise replace Svelte's.
  svelte.configs.recommended,
  // The same for every file, or typescript-eslint loads the project again for each kind.
  { languageOptions: { parserOptions: { extraFileExtensions: [".svelte"] } } },
  {
    files: ["**/*.svelte", "**/*.svelte.ts"],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        parser: tseslint.parser,
        svelteConfig,
      },
    },
    // svelte-check finds undefined names, and knows the browser's.
    rules: { "no-undef": "off" },
  },
  {
    files: ["src/pattern/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            displayCode,
            { regex: String.raw`^\.\./`, message: outsidePatternFolder },
          ],
        },
      ],
    },
  },
  {
    files: ["src/pattern/*/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            displayCode,
            { regex: String.raw`^\.\./\.\./`, message: outsidePatternFolder },
          ],
        },
      ],
    },
  },
]);
