// The package is ES modules, but Jest runs CommonJS unless Node is started with an experimental flag.
// SWC therefore compiles the tests and the code to CommonJS. It only removes the types: `pnpm typecheck` checks them.
const swc = (parser) => ["@swc/jest", { jsc: { parser, target: "es2021" }, module: { type: "commonjs" } }];

export default {
  testEnvironment: "node",
  transform: {
    "^.+\\.ts$": swc({ syntax: "typescript" }),
    "^.+\\.tsx$": swc({ syntax: "typescript", tsx: true }),
    // Korimsoft's libraries (korimsoft-tyfun, ...) are ES modules too: their .js files only need converting to CommonJS.
    "^.+\\.js$": swc({ syntax: "ecmascript" }),
  },
  // Jest compiles nothing in node_modules by default: make an exception for Korimsoft's libraries.
  transformIgnorePatterns: ["/node_modules/(?!(\\.pnpm/)?korimsoft-)"],
};
