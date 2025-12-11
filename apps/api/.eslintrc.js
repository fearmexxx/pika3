module.exports = {
  root: true,
  extends: ['@repo/eslint-config/node.js'],
  parserOptions: {
    project: 'tsconfig.json',
    tsconfigRootDir: __dirname,
    sourceType: 'module',
  },
  ignorePatterns: ['.eslintrc.js', 'jest.config.js', 'test/**/*'],
};
