module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src"],
  testMatch: [
    "**/__tests__/**/*.test.ts",
    "**/__tests__/**/*.spec.ts",
    "**/*.test.ts",
    "**/*.spec.ts",
  ],
  transform: {
    "^.+\\.ts$": "ts-jest",
  },
  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/**/*.d.ts",
    "!src/main.ts", // Exclude server startup file
    "!src/**/interfaces/**/*.ts", // Exclude interfaces
    "!src/**/__tests__/**/*.ts", // Exclude test files
    "!src/**/setup.ts", // Exclude setup file
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  setupFilesAfterEnv: ["<rootDir>/src/__tests__/setup.ts"],
  testTimeout: 10000, // 10 seconds for async tests
  verbose: true,
  // Remove the invalid moduleNameMapping option
  moduleNameMapping: undefined,
};
