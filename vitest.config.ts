import path from "node:path";
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "json-summary"],
      include: ["src/utils/**", "src/data/**"],
      exclude: ["src/**/__tests__/**", "src/**/*.test.*"],
      thresholds: {
        statements: 56,
        branches: 77,
        functions: 80,
        lines: 53,
      },
    },
  },
})
