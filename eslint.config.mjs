import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Node CLI 유틸 스크립트 (CommonJS) - 앱 번들 대상 아님
    "scripts/**",
    // 보관용 미사용 컴포넌트 (어디서도 import하지 않음)
    "components/_unused/**",
  ]),
]);

export default eslintConfig;
