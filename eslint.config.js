module.exports = [
  {
    files: ["**/*.js"],
    ignores: ["libs/**"],
    rules: {
      semi: ["error", "always"],
      "no-var": "error",
      "no-unused-vars": "error",
    },
  },
];
