/*
 * creates a typescript declaration file for json files in locale-data 
 */
const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const { promisify } = require('util');

const readdir = promisify(fs.readdir);
const readFile = promisify(fs.readFile);
const writeFile = promisify(fs.writeFile);

const locale_path = path.join(__dirname, '../locale-data');
const interface_path = path.join(__dirname, '../src/types/LocaleData.ts');
const outfile = path.join(locale_path, './index.d.ts');

// use locale 'en' as example
const json_files = readdir(path.join(locale_path, 'en')).then(files =>
  files.filter(file => file.endsWith('.json'))
);

Promise.all([readStatements(interface_path), json_files])
  .then(([interfaces, json_files]) => {
    const modules = json_files.map(file => {
      const type = file.endsWith('stat_descriptions.json')
        ? 'StatLocaleData'
        : 'any';

      return createJsonModule(`poe-i18n/locale-data/*/${file}`, type);
    });

    const declaration_file = ts.createSourceFile(
      path.basename(outfile),
      '',
      ts.ScriptTarget.Latest
    );
    const printer = ts.createPrinter();

    const source = [...interfaces, ...modules]
      .map(statement =>
        printer.printNode(ts.EmitHint.Unspecified, statement, declaration_file)
      )
      .join('\n');

    return writeFile(outfile, source);
  })
  .then(() => console.log('done'));

function readStatements(path) {
  return readFile(path).then(
    source =>
      ts.createSourceFile(path, source.toString(), ts.ScriptTarget.ES2015)
        .statements
  );
}

function createJsonModule(name, type) {
  return ts.createModuleDeclaration(
    [],
    [ts.createToken(ts.SyntaxKind.DeclareKeyword)],
    ts.createLiteral(name),
    ts.createModuleBlock([
      ts.createVariableStatement(
        [],
        ts.createVariableDeclarationList(
          [
            ts.createVariableDeclaration(
              'json',
              ts.createTypeReferenceNode(type)
            )
          ],
          ts.NodeFlags.Const
        )
      ),
      ts.createExportAssignment(
        [],
        [ts.ModifierFlags.Default],
        false,
        ts.createIdentifier('json')
      )
    ])
  );
}
