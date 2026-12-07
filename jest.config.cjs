module.exports = {
  testEnvironment: '<rootDir>/tests/environment.cjs',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  testMatch: ['<rootDir>/tests/**/*.test.[jt]s?(x)'],
  moduleNameMapper: { '\\.css$': '<rootDir>/tests/styleMock.cjs' },
  transform: {
    '^.+\\.(?:jsx?|mjs)$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!(?:@open-draft/[^/]+|rettime|until-async)/)'],
  collectCoverageFrom: ['src/**/*.{js,jsx}'],
  coverageThreshold: {
    global: { statements: 60, functions: 60, lines: 60 },
  },
}
