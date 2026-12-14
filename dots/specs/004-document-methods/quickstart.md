# Quickstart: Document Every Method

Validation for [spec.md](./spec.md). The note shape is in [contracts/method-note.md](./contracts/method-note.md). Which files count is in [data-model.md](./data-model.md).

## Prerequisites

From the git root, dependencies are already installed:

```
npm install
```

No new package is required.

## Notes are present

```
npx jest rules/tests/method-notes.test.ts
```

Expected: the test passes. A missing purpose, a purpose longer than two sentences, a parameter without a matching `@param`, or a `@param` on a method that takes nothing fails the test.

## Play is unchanged

```
npx jest
```

Expected: the same suites pass as before the notes, including turns, capture, ending, and the computer game.

## A person can read ten methods

Open ten methods at random under `client/src`, `server` (not `server/tests`), and `rules/src`. Include one method with no parameters and one with more than one parameter.

Expected for each:

- A block comment immediately above the method states its purpose in one or two English sentences.
- Each parameter has one `@param` whose name matches and whose phrase says what the caller passes.
- The note is enough to answer what the method and each parameter are for without reading the body.
