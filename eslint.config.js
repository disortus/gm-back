import js from "@eslint/js"
import tseslint from "typescript-eslint"
import prettier from "eslint-config-prettier"

export default [

/* базовые правила JS */
js.configs.recommended,

/* правила для TS */
...tseslint.configs.recommended,

{
files: ["**/*.ts"],
languageOptions: {
  parser: tseslint.parser,

  parserOptions: {
    project: "./tsconfig.json"
  }
},
rules: {
  /* предупреждение если переменная не используется */
  "@typescript-eslint/no-unused-vars": [
    "warn",
    {
      "argsIgnorePattern": "^_"
    }
  ],
  /* предупреждение если используешь any */
  "@typescript-eslint/no-explicit-any": "warn",

  /* можно использовать console.log */
  "no-console": "off"
}
},
/* отключает конфликты eslint и prettier */
prettier
]
