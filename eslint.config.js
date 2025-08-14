import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    // Use Node.js globals (process, __dirname, etc). Add browser too if needed.
    languageOptions: { globals: { ...globals.node } },
  },
]);
