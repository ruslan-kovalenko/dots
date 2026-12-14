---

description: "Task list for a short purpose and parameter note on every product method"
---

# Tasks: Document Every Method

**Input**: Design documents from `/specs/004-document-methods/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/method-note.md, quickstart.md

**Tests**: Included. The plan names `rules/tests/method-notes.test.ts` as the check that every purpose and every parameter note exists, and Constitution Principle V requires that check to run in Jest. The notes do not change play, so no new game test is added. Write each story's assertion first and confirm it fails before editing the methods it covers.

**Organization**: Tasks are grouped by user story so the purpose can be checked before the parameter notes.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: User story this task belongs to (US1, US2)
- Paths are relative to the git root, one level above `dots/`

## Path Conventions

- `client/src/` — Vue application, including `.vue` script blocks
- `server/` — socket.io server, excluding `server/tests`
- `rules/src/` — shared rules
- `rules/tests/method-notes.test.ts` — the note scan
- No new package and no `package.json` dependency change

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Keep the current toolchain

- [X] T001 Confirm `jest.config.js` already runs `rules/tests/**/*.test.ts` and that no `package.json` gains a dependency. The scan uses the installed `typescript` package

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: One walker that lists the methods both stories check

**⚠️ CRITICAL**: No user story work begins until this phase is complete

- [X] T002 Add `rules/tests/method-notes-scan.ts` using the installed `typescript` parser. It lists every named function, class method, constructor, and interface method in `client/src/**/*.ts`, the `<script>` block of `client/src/**/*.vue`, `server/**/*.ts` except `server/tests`, and `rules/src/**/*.ts`. A named `const` whose value is a function counts. An unnamed function nested inside a method does not. Each entry includes the file, the name, the parameter names in order, and the leading block comment text if one is present

**Checkpoint**: The walker can list methods and their current comments without failing the suite

---

## Phase 3: User Story 1 - Read what a method is for (Priority: P1) 🎯 MVP

**Goal**: Every named function and class method in the product source has a one-or-two-sentence purpose immediately above it.

**Independent Test**: Run the purpose assertion. Then open ten methods, including one with no parameters, and confirm each purpose matches the method and is one or two sentences.

### Tests for User Story 1

- [X] T003 [US1] Write a failing Jest test in `rules/tests/method-notes.test.ts` that uses `rules/tests/method-notes-scan.ts` and fails while any listed method has no leading block comment, or the text before any `@param` is not one or two English sentences

### Implementation for User Story 1

- [X] T004 [P] [US1] Add the purpose, and nothing else, above every named function and class method in `rules/src/geometry.ts`, `rules/src/board.ts`, `rules/src/helpers/sort.ts`, `rules/src/players/player.ts`, `rules/src/types/chain.ts`, `rules/src/types/node.ts`, `rules/src/types/coordinate.ts`, `rules/src/types/constants.ts`, and `rules/src/index.ts`. Skip a file that has no such method. One or two English sentences, immediately above the method. Keep or tighten a comment that already says the purpose. Do not add a second comment and do not change the method
- [X] T005 [P] [US1] Add that same purpose comment in `rules/src/services/score.service.ts`, `rules/src/services/node-storage.service.ts`, `rules/src/services/coordinate.service.ts`, and `rules/src/services/chain.service.ts`, including constructors
- [X] T006 [P] [US1] Add that same purpose comment in `rules/src/strategy/lookup.ts`, `rules/src/strategy/lookup-direction.ts`, `rules/src/strategy/blank-point-helper.ts`, `rules/src/strategy/substrategy/ISubstrategy.ts`, `rules/src/strategy/substrategy/next-node.ts`, and every `rules/src/strategy/substrategy/*-substrategy.ts`, including interface methods
- [X] T007 [P] [US1] Add that same purpose comment in `rules/src/match.ts`, `rules/src/ai/choose-move.ts`, and `rules/src/ai/preview-capture.ts`
- [X] T008 [P] [US1] Add that same purpose comment in `server/server/server.ts`, `server/server/socket.ts`, and `server/services/user.service.ts`. Do not edit `server/tests`
- [X] T009 [P] [US1] Add that same purpose comment in `client/src/main.ts`, `client/src/board-point.ts`, `client/src/end-request.ts`, `client/src/opponent-choice.ts`, `client/src/paint-game.ts`, `client/src/result-label.ts`, `client/src/services/player.service.ts`, `client/src/services/socketio.service.ts`, `client/src/shims-vue.d.ts`, and `client/src/types/circle.ts`. Skip a file that has no such method
- [X] T010 [US1] Add that same purpose comment on every method in the `<script>` of `client/src/App.vue`

**Checkpoint**: The purpose assertion passes. Parameter notes are still absent except where a pre-existing comment already had them

---

## Phase 4: User Story 2 - Read what each parameter is for (Priority: P2)

**Goal**: Every incoming parameter has its own short note. A method with no parameters gains none.

**Independent Test**: Run the parameter assertion. Then open ten methods that take parameters, including one with more than one parameter, and confirm each parameter's note names it and states the role of the passed value.

### Tests for User Story 2

- [X] T011 [US2] Extend `rules/tests/method-notes.test.ts` with a failing assertion: every parameter name has one `@param` of that name whose text is one short phrase, and a method with no parameters has no `@param`

### Implementation for User Story 2

- [X] T012 [P] [US2] Add the `@param` lines inside the existing purpose comment for every parameter in the files from T004. One short English phrase per parameter, naming it. Do not add a `@param` to a method with no parameters and do not add a second purpose
- [X] T013 [P] [US2] Add those `@param` lines in the files from T005
- [X] T014 [P] [US2] Add those `@param` lines in the files from T006
- [X] T015 [P] [US2] Add those `@param` lines in the files from T007
- [X] T016 [P] [US2] Add those `@param` lines in the files from T008
- [X] T017 [P] [US2] Add those `@param` lines in the files from T009
- [X] T018 [US2] Add those `@param` lines on the methods in `client/src/App.vue`

**Checkpoint**: Both assertions in `rules/tests/method-notes.test.ts` pass, and no method body has changed

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Prove the notes are complete and play is unchanged

- [X] T019 Run `npx jest rules/tests/method-notes.test.ts` and then `npx jest` from the git root, and read ten methods as `dots/specs/004-document-methods/quickstart.md` describes

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Depends on Setup and blocks both stories
- **User Story 1 (Phase 3)**: Depends on Foundational. No dependency on US2
- **User Story 2 (Phase 4)**: Depends on User Story 1, because `@param` lines go inside the purpose comment US1 adds
- **Polish (Phase 5)**: Depends on both stories

### User Story Dependencies

- **User Story 1 (P1)**: Purposes on every method. MVP
- **User Story 2 (P2)**: Parameter notes inside those same comments

### Within Each User Story

- The assertion is written and fails before the comments for that story are added
- File groups in one story touch different files and can run together
- US2 edits the comment US1 created. It does not add a second comment

### Parallel Opportunities

- T004, T005, T006, T007, T008, and T009 touch different files
- T012, T013, T014, T015, T016, and T017 touch different files
- T010 and T018 both edit `client/src/App.vue`, so T018 waits for T010

---

## Parallel Example: User Story 1

```bash
# After the purpose assertion exists and fails:
Task: "Purpose comments in rules/src/geometry.ts, board.ts, helpers, players, and types"
Task: "Purpose comments in rules/src/services"
Task: "Purpose comments in rules/src/strategy"
Task: "Purpose comments in rules/src/match.ts and rules/src/ai"
Task: "Purpose comments in server/server and server/services"
Task: "Purpose comments in client/src TypeScript files"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3
3. Stop and read ten methods. Each purpose is one or two sentences. Parameter notes may still be missing

### Incremental Delivery

1. Setup and the walker
2. User Story 1: purposes, checked by the first assertion
3. User Story 2: one `@param` per parameter, checked by the second assertion
4. Phase 5: the note test and the full Jest suite

### Parallel Team Strategy

1. Finish the walker together
2. Split the file groups in Parallel Example across people
3. Repeat the same split for the parameter notes after every purpose comment is in place

---

## Notes

- [P] tasks use different files and do not need an unfinished task
- The comment shape is the block in `dots/specs/004-document-methods/contracts/method-note.md`
- Do not document `client/tests`, `rules/tests`, `server/tests`, specs, or configuration
- Do not change a method's parameters, return value, or behavior
- Commit after each task or logical group
- Stop at the User Story 1 checkpoint to read ten methods before adding parameter notes
