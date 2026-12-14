import { scanProductMethods } from "./method-notes-scan";

function purpose(comment: string): string {
  const body = comment
    .replace(/^\/\*\*?/, "")
    .replace(/\*\/$/, "")
    .split("\n")
    .map((line) => line.replace(/^\s*\*\s?/, ""))
    .join("\n");
  return body.split(/@param\b/)[0].replace(/@[a-zA-Z]+[^\n]*/g, "").trim();
}

function sentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).map((sentence) => sentence.trim()).filter(Boolean);
}

describe("method notes", () => {
  const methods = scanProductMethods();

  it("gives every method a purpose of one or two sentences", () => {
    const missing = methods.filter((method) => {
      if (!method.comment) return true;
      const text = purpose(method.comment);
      const count = sentences(text).length;
      return !/[.!?]$/.test(text) || count < 1 || count > 2;
    });
    expect(missing.map((method) => `${method.file} ${method.name}`)).toEqual([]);
  });

  it("notes every parameter and invents none", () => {
    const missing = methods.filter((method) => {
      const tags = method.comment ? [...method.comment.matchAll(/@param\s+([A-Za-z0-9_]+)\s+(\S+)/g)].map((match) => match[1]) : [];
      if (method.parameters.length === 0) return tags.length > 0;
      return method.parameters.some((name) => !tags.includes(name)) || tags.length !== method.parameters.length;
    });
    expect(missing.map((method) => `${method.file} ${method.name}(${method.parameters.join(", ")})`)).toEqual([]);
  });
});
