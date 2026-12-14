# Research: Document Every Method

## Decision: A block comment directly above the method

**Decision**: Each named function and each class method gets one block comment immediately above its declaration. The first sentences, one or two, are the purpose. Each parameter is a `@param` line whose name matches the parameter and whose text is one short phrase for the value the caller passes. A method with no parameters has no `@param` lines. Constructors and interface methods get the same comment. A named function written as `export function`, a class method, or a named `const` assigned a function all count. An unnamed function nested inside a method does not.

**Rationale**: [spec.md](./spec.md) FR-001 requires the purpose where the reader sees it before the body. A block comment is already how TypeScript source carries that note, and the compiler attaches `@param` to the matching parameter. A separate manual would hide the note from the method.

**Alternatives considered**:

- End-of-line comments. Rejected because a purpose of two sentences and several parameters do not fit, and they are easy to miss.
- A markdown catalogue of every method. Rejected because the spec says notes sit with the method and a separate manual is out of scope.
- A documentation site generator. Rejected because it is a new dependency and a second place to read.

## Decision: Keep a note that is already good enough

**Decision**: If a method already has a block comment with a one-or-two-sentence purpose and a `@param` for every parameter, leave it or shorten it. Do not add a second comment above it. A comment that describes the wrong behavior is replaced. The method body is not edited to match an old comment.

**Rationale**: FR-006 forbids behavior changes. FR-007 forbids a duplicate purpose.

**Alternatives considered**:

- Rewrite every comment in one voice. Rejected because a correct existing note already meets the spec.

## Decision: Check the notes with the TypeScript compiler and Jest

**Decision**: `rules/tests/method-notes.test.ts` parses `client/src/**/*.ts`, the `<script>` of `client/src/**/*.vue`, `server/**/*.ts` except `server/tests`, and `rules/src/**/*.ts`. It uses `typescript` from the existing install. The test fails when a named function, class method, constructor, or interface method has no leading block comment, when that comment's purpose is empty or longer than two sentences, or when a parameter has no `@param` of the same name. It fails when a method with no parameters has a `@param`. It does not fail on unnamed functions.

**Rationale**: SC-001 and SC-002 ask for a count of zero missing notes. A hand review of ten methods covers SC-003, and the scan keeps later edits from dropping a note. Constitution IV forbids a new documentation package. Constitution V is satisfied because the check is a Jest test and the feature changes no play behavior. SC-004 is the existing `npx jest` game tests.

**Alternatives considered**:

- A regular expression over the files. Rejected because it cannot tell a named method from an unnamed callback, which is the spec's boundary.
- A Vue single-file parser package. Rejected because the script block is already TypeScript and can be sliced out without a new dependency.
- Skip the automated check and review by hand only. Rejected because the source is about a hundred methods and a later edit would not be caught.

## Decision: Product source only

**Decision**: Document `client/src`, `server` except `server/tests`, and `rules/src`. Do not document `client/tests`, `rules/tests`, `server/tests`, `dots/specs`, configuration files, `node_modules`, or build output.

**Rationale**: The spec's assumption limits the work to the game and its rules. Tests and specs are not methods a player of the source needs in this feature.

**Alternatives considered**:

- Document tests as well. Rejected because the spec puts them out of scope.
- Document only exported methods. Rejected because FR-001 says every named function and class method, including ones used only inside their file.
