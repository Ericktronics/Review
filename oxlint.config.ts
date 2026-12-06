import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  ignorePatterns: [...cloudflare.ignorePatterns, 'dist', 'docs'],
  rules: {
  },
  overrides: [
    {
      // next may be a value or an updater function, and typeof cannot narrow a generic T to a function
      files: ["src/utils/storage.ts"],
      // JSON.parse returns any and the stored shape is the caller's contract, so the cast cannot be a guard
      rules: { "@nkzw/no-instanceof": "off", "typescript/no-unsafe-type-assertion": "off" },
    },
    {
      // Card content files are left untouched
      files: ["src/data/**"],
      rules: { "no-useless-escape": "off", "typescript/array-type": "off" },
    },
  ],
});
