import svelte from "eslint-plugin-svelte";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import { createBaseConfig } from "../../eslint.config.base.js";
import svelteConfig from "./svelte.config.js";

const displayCode = {
  regex: String.raw`^svelte(/|$)|\.svelte(\.ts)?$`,
  message: "Calculations never import display code.",
};
const exportWhereDeclared =
  "Export a type or value where it's declared, not in a list or from another file.";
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
    files: ["src/**/*.ts", "src/**/*.svelte"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: "ExportNamedDeclaration[declaration=null]",
          message: exportWhereDeclared,
        },
        { selector: "ExportAllDeclaration", message: exportWhereDeclared },
      ],
    },
  },
  {
    files: ["src/components/**/*.{ts,svelte}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "(^|/)(entities|features|pattern|export)/",
              message:
                "Generic components know nothing about patterns: import no entities, features, calculations or export.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/entities/**/*.{ts,svelte}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "(^|/)(features|export)/",
              message: "Entities never import features or the export.",
            },
          ],
        },
      ],
    },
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
