import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettierConfig from "eslint-config-prettier";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**", "**/*.test.js"],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
          doMock:
            "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
          mockObject:
            "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
          importMock:
            "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
          fn: "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
          spyOn:
            "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
          stubGlobal:
            "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
          stubEnv:
            "Mocks não são permitidos nos testes (AGENTS.md). Teste contra o servidor e o banco reais.",
        },
      ],
    },
  },
  prettierConfig,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
