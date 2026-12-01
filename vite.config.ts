/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';

export default defineConfig({
    base: '/team-store/',
    test: {
        environment: 'jsdom',
        globals: true,
    },
});
