import gulpConfig from "eslint-config-gulp";
import globals from "globals";

export default [
  ...gulpConfig,
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.browser,
      },
    },
  },
];
