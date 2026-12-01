const js = require('@eslint/js');
const { defineConfig, globalIgnores } = require('eslint/config');
const globals = require('globals');

module.exports = defineConfig([
    globalIgnores(['node_modules/', 'uploads/']),
    {
        files: ['**/*.{js,cjs,mjs}'],
        extends: [js.configs.recommended],
        languageOptions: { globals: globals.nodeBuiltin },
    },
    {
        files: ['**/*.{js,cjs}'],
        languageOptions: { sourceType: 'commonjs', globals: globals.node },
    },
]);
