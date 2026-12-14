import fs from "fs";
import path from "path";
import ts from "typescript";

export interface ScannedMethod {
  file: string;
  name: string;
  parameters: string[];
  comment: string | null;
}

const root = path.resolve(__dirname, "../..");

export function scanProductMethods(): ScannedMethod[] {
  const files = [
    ...list(path.join(root, "client/src")).filter((file) => file.endsWith(".ts") || file.endsWith(".vue")),
    ...list(path.join(root, "server")).filter((file) => file.endsWith(".ts") && !file.includes(`${path.sep}tests${path.sep}`)),
    ...list(path.join(root, "rules/src")).filter((file) => file.endsWith(".ts")),
  ];
  return files.flatMap(scanFile);
}

function list(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === "coverage") return [];
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? list(full) : [full];
  });
}

function scanFile(file: string): ScannedMethod[] {
  const sourceText = fs.readFileSync(file, "utf8");
  const script = file.endsWith(".vue") ? vueScript(sourceText) : sourceText;
  if (script === null) return [];
  const source = ts.createSourceFile(file, script, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  const found: ScannedMethod[] = [];
  const visit = (node: ts.Node) => {
    const method = asMethod(node);
    if (method) found.push({ file: path.relative(root, file), ...method, comment: leadingComment(source, node) });
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

function vueScript(text: string): string | null {
  const match = text.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);
  return match ? match[1] : null;
}

function asMethod(node: ts.Node): { name: string; parameters: string[] } | null {
  if (ts.isFunctionDeclaration(node) && node.name) {
    return { name: node.name.text, parameters: names(node.parameters) };
  }
  if (ts.isMethodDeclaration(node) || ts.isConstructorDeclaration(node) || ts.isMethodSignature(node) || ts.isGetAccessor(node) || ts.isSetAccessor(node)) {
    const name = node.name && ts.isIdentifier(node.name) ? node.name.text : node.kind === ts.SyntaxKind.Constructor ? "constructor" : "";
    if (!name) return null;
    return { name, parameters: names(node.parameters) };
  }
  if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer && (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer))) {
    return { name: node.name.text, parameters: names(node.initializer.parameters) };
  }
  return null;
}

function names(parameters: ts.NodeArray<ts.ParameterDeclaration>): string[] {
  return parameters.filter((parameter) => !(ts.isIdentifier(parameter.name) && parameter.name.text === "this")).map((parameter) => parameter.name.getText());
}

function leadingComment(source: ts.SourceFile, node: ts.Node): string | null {
  let current: ts.Node | undefined = node;
  while (current) {
    const comment = blockImmediatelyBefore(source, current);
    if (comment) return comment;
    const parent = current.parent;
    if (parent && (ts.isVariableDeclarationList(parent) || ts.isVariableStatement(parent))) {
      current = parent;
      continue;
    }
    return null;
  }
  return null;
}

function blockImmediatelyBefore(source: ts.SourceFile, node: ts.Node): string | null {
  const text = source.getFullText();
  const ranges = ts.getLeadingCommentRanges(text, node.getFullStart()) ?? [];
  const block = ranges.filter((range) => text.slice(range.pos, range.pos + 2) === "/*").pop();
  if (!block) return null;
  if (text.slice(block.end, node.getStart(source)).trim() !== "") return null;
  return text.slice(block.pos, block.end);
}
