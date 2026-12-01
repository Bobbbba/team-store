/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';

export default defineConfig({
    base: '/team-store/',
    test: {
        globals: true,
    },
});
