import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      ".agents/**",
      ".next/**",
      ".vercel/**",
      "next-env.d.ts",
      "node_modules/**",
      "out/**",
    ],
  },
];

export default eslintConfig;
