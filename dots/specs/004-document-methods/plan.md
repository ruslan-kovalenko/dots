# Implementation Plan: Document Every Method

**Branch**: `004-document-methods` | **Date**: 2026-11-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-document-methods/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Every named function and every class method in the product source gets a short English note directly above it: one or two sentences for the purpose, and one short phrase for each parameter. Methods with no parameters get no parameter lines. The notes do not change play. A Jest check walks the same source with the TypeScript compiler already in the repo and fails when a method has no purpose or a parameter has no note.

## Technical Context

**Language/Version**: TypeScript on Node.js. Notes are ordinary block comments the TypeScript compiler already understands. The client remains Vue 3.

**Primary Dependencies**: None added. The checker uses `typescript` and Jest, both already installed.

**Storage**: N/A. Notes live in the source files. No database and no generated manual.

**Testing**: `npx jest` from the git root. One new test scans `client/src`, `server` except `server/tests`, and `rules/src`. The existing game tests must still pass unchanged.

**Target Platform**: The notes are for a person reading the source. Players see no new screen. Local play stays at `http://127.0.0.1:8080` and port 3000.

**Project Type**: npm workspaces web application: `client`, `server`, and `rules`. Documentation is added in place. No new workspace.

**Performance Goals**: The scan finishes as part of the normal Jest run. It does not run during a player's turn.

**Constraints**:

- Purpose is one or two sentences. Each parameter note is one short phrase and names that parameter.
- No parameter notes on a method that takes none.
- English. No second copy of a note that already meets the rule.
- No change to parameters, return values, or play.
- Unnamed functions inside a method are not documented on their own.
- Tests, configuration, dependency folders, and generated files are out of scope.

**Scale/Scope**: The current product source is on the order of one hundred named functions and class methods across `client/src` (including `App.vue`), `server` outside tests, and `rules/src`. Interface methods and constructors are included. A separate manual is out of scope.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Before Phase 0 | After Phase 1 |
| --- | --- | --- |
| I. Clean code | Pass, if a note says what the method is for and does not restate the body line by line. | Pass. [research.md](./research.md) limits the note to a purpose plus one phrase per parameter. No new layer. |
| II. Simple UX | Pass, if players gain no control and no screen. | Pass. [contracts/method-note.md](./contracts/method-note.md) is a source note, not a player control. |
| III. Responsive design | Pass. Layout is untouched. | Pass. No style or canvas change. |
| IV. Minimal dependencies | Pass only if no documentation package is added. | Pass. The checker uses the installed TypeScript compiler. |
| V. Jest for behavior changes | Pass, if play does not change and the missing-note check itself runs in Jest. | Pass. `rules/tests/method-notes.test.ts` scans the product source. Existing game tests stay the proof that play did not change. |
| Stack: TypeScript, Node.js, WebSocket, SASS, Vue 3 | Pass. Comments do not change the stack. | Pass. |
| Structure: npm workspaces, one `npm run dev` | Pass. | Pass. `npm run dev` still starts client and server only. |

No unjustified gate failure. Phase 0 and Phase 1 may proceed.

## Project Structure

### Documentation (this feature)

```text
dots/specs/004-document-methods/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── method-note.md
└── tasks.md             # /speckit-tasks, not this command
```

### Source Code (repository root)

```text
client/src/          # notes on named functions, class methods, and Vue methods
server/              # notes on product source; server/tests is out of scope
rules/src/           # notes on named functions, class methods, constructors, interface methods
rules/tests/method-notes.test.ts   # fails when a purpose or a parameter note is missing
```

**Structure Decision**: Notes stay in the file above the method. The only new file is the Jest scan. No manual and no documentation site.

## Complexity Tracking

No constitution violations.
