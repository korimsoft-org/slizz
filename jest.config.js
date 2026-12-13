/** @type {import('ts-jest').JestConfigWithTsJest} **/
export default {
  testEnvironment: "node",
  transform: {
    // The package is ES modules, but Jest runs CommonJS unless Node is started with an experimental flag.
    // ts-jest therefore compiles the tests and the code to CommonJS, with type checking.
    "^.+\\.tsx?$": ["ts-jest", { tsconfig: { module: "CommonJS", moduleResolution: "Node10", rootDir: ".", types: ["jest"] } }],
    // korimsoft-tyfun is ES modules too: its .js files only need converting to CommonJS (see the file).
    "^.+\\.js$": "<rootDir>/jest.esm-to-cjs.js",
  },
  // Jest compiles nothing in node_modules by default: make an exception for korimsoft-tyfun.
  transformIgnorePatterns: ["/node_modules/(?!(\\.pnpm/)?korimsoft-tyfun)"],
  // The sources import './selectorFn.ts', and ts-jest rewrites that to './selectorFn.js' like the build does.
  // In the tests no .js file exists: without the ending, Jest finds the .ts file itself.
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
};
