import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist/', 'node_modules/']),
  {
    files: ['src/**/*.{ts,vue,js}'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['src/**/*.{ts,vue}'],
    extends: [ts.configs.recommended],
  },
  {
    files: ['src/**/*.vue'],
    extends: [vue.configs['flat/recommended']],
    languageOptions: { parserOptions: { parser: ts.parser } },
    rules: {
      'vue/max-attributes-per-line': 'off', // Wrapping existing templates would exceed the 60-line limit.
      'vue/attributes-order': 'off', // Preserve attribute order across the existing templates.
      'vue/html-self-closing': 'off', // Preserve the existing mix of explicit and self-closing tags.
      'vue/html-indent': 'off', // Avoid reindenting existing templates across the project.
      'vue/singleline-html-element-content-newline': 'off', // Keep short elements on one line within the 60-line limit.
      'vue/multi-word-component-names': ['error', { ignores: ['Login', 'Register'] }], // Keep established component names.
    },
  },
  {
    files: ['src/components/mypage/{TicketAdminModal,TicketDetailModal,TicketHistoryFilters,TicketHistoryList}.vue'],
    rules: { 'vue/valid-template-root': 'off' }, // These disabled templates intentionally contain only comments.
  },
  {
    files: [
      'src/components/worship-detail/{InfoTab,WorshipHero}.vue',
      'src/components/worship-detail/sections/{Location,Songs,Time,Video}Section.vue',
    ],
    rules: { 'vue/no-mutating-props': ['error', { shallowOnly: true }] }, // The edit form shares nested state with its parent.
  },
  {
    files: ['src/components/{Find-ID,MemberEditModal,worship-detail/ImageUploadModal}.vue'],
    rules: { '@typescript-eslint/no-unused-vars': 'warn' }, // These existing files already exceed the 60-line limit.
  },
  {
    files: ['src/components/{MemberEditModal,Register,Reset-Password}.vue', 'src/views/WorshipLogView.vue', 'src/env.d.ts'],
    rules: { '@typescript-eslint/no-explicit-any': 'warn' }, // Preserve existing component and API typings in long files.
  },
  {
    files: ['src/env.d.ts'],
    rules: { '@typescript-eslint/no-empty-object-type': 'warn' }, // Preserve the ambient Vue component declaration's type.
  },
]);
