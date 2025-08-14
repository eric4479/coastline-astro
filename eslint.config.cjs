// Temporary bridge for ESLint v9 flat config expectation.
// Imports legacy config object from .eslintrc.cjs and re-exports as flat array.
// TODO: Migrate to native flat config (define plugins via import, rules inline) and remove this bridge.
// Completed flat config migration.
// Formatting handled separately via Prettier script; we intentionally avoid prettier plugin
// to keep lint noise low and retain max-warnings=0 policy.
const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const astro = require('eslint-plugin-astro');
const jsConfigs = require('@eslint/js');
const globals = require('globals');

module.exports = [
	{ ignores: ['dist/', '.astro/'] },
	// Base JS recommended
	jsConfigs.configs.recommended,
	// TypeScript (lightweight manual mapping to avoid pulling full preset arrays)
	{
		files: ['**/*.ts', '**/*.tsx'],
		languageOptions: {
			parser: tsParser,
			parserOptions: { ecmaVersion: 2023, sourceType: 'module' },
			globals: { ...globals.browser, ...globals.node }
		},
		plugins: { '@typescript-eslint': tsPlugin },
		rules: {
			// Keep rule surface minimal for now; can re-enable later once codebase normalized
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': 'off'
		}
	},
	// Astro recommended (provides parser + processor)
	...astro.configs['flat/recommended'],
	// Project-specific Astro tweaks
	{
		files: ['**/*.astro'],
		rules: {
			'astro/no-set-html-directive': 'off'
		}
	}
];
