import ts from 'typescript';

// Jest runs CommonJS, and korimsoft-tyfun ships ES modules. This turns each of its .js files
// into CommonJS on its own, with TypeScript's transpileModule: no type checking, nothing else changes.
export default {
  process(sourceText, sourcePath) {
    const {outputText, sourceMapText} = ts.transpileModule(sourceText, {
      fileName: sourcePath,
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2021,
        allowJs: true,
        sourceMap: true,
      },
    });
    return {code: outputText, map: sourceMapText};
  },
};
