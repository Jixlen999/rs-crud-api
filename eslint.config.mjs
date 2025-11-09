import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,ts,mjs,mts,cjs,cts}"],
    languageOptions: {
      globals: {
        ...tseslint.globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": tseslint,
      prettier: tseslint,
    },
    extends: [
      "eslint:recommended",
      "plugin:@typescript-eslint/recommended",
      "plugin:prettier/recommended",
    ],
    rules: {
      "prettier/prettier": "error",
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
]);
