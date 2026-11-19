import nextPlugin from "@next/eslint-plugin-next";
import tsEslint from "typescript-eslint";

export default [
  ...tsEslint.configs.recommended,
  nextPlugin.configs["core-web-vitals"],
  {
    rules: {
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
];
