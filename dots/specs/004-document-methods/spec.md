# Feature Specification: Document Every Method

**Feature Branch**: `004-document-methods`

**Created**: 2026-11-11

**Status**: Draft

**Input**: User description: "write documentation for every method in the repository: a short purpose of one or two sentences, and a short note for each incoming parameter"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Read what a method is for (Priority: P1)

A person reading the product source can tell what a method is for without reading its body. Each named function and each class method carries a purpose of one or two sentences, written in plain language next to the method.

**Why this priority**: The purpose is the part the reader needs first. Parameter notes are useless if the method itself is unexplained.

**Independent Test**: Pick ten methods at random from the product source, including at least one that takes no parameters. Confirm each has a purpose of one or two sentences, and that the purpose matches what the method actually does.

**Acceptance Scenarios**:

1. **Given** a named function or a class method in the product source, **When** a reader looks at it, **Then** a purpose of one or two sentences is visible immediately above it.
2. **Given** a method that takes no parameters, **When** a reader looks at it, **Then** the purpose is still present and no parameter notes are invented.
3. **Given** a method whose existing note already states the purpose in one or two sentences, **When** the documentation is added, **Then** that note is kept or tightened, and a second purpose is not stacked above it.

---

### User Story 2 - Read what each parameter is for (Priority: P2)

Each incoming parameter has a short note that says what the caller is handing in. The note names the parameter and its role. It does not restate the method's purpose.

**Why this priority**: Parameters are the other half of the request. They can be checked only after the methods themselves are identified.

**Independent Test**: Pick ten methods that take at least one parameter. Confirm every parameter has its own short note, and that a method with three parameters has three notes.

**Acceptance Scenarios**:

1. **Given** a method with one or more parameters, **When** a reader looks at it, **Then** each parameter has a short note of what value the caller passes.
2. **Given** two parameters that share a method, **When** a reader compares their notes, **Then** the notes distinguish the two roles.
3. **Given** a parameter whose name already says the role in full, **When** the note is written, **Then** the note stays to one short phrase and does not repeat the method purpose.

---

### Edge Cases

- A method is nested inside another method and has no name of its own. It is not documented separately. Its behavior belongs to the method that contains it.
- A method is only a test, a configuration entry, or a generated file. It is out of scope.
- A method's current comment is wrong. The new purpose replaces it. The method's behavior is not changed to match the old comment.
- A parameter is unused. The note still says what the caller passes. The parameter is not removed in this feature.
- Overloads or two methods with the same name in different places each get their own purpose and their own parameter notes.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Every named function and every class method in the product source MUST have a purpose of one or two sentences, placed where a reader sees it before the method body.
- **FR-002**: The purpose MUST say what the method is for. It MUST NOT be a line-by-line restatement of the body.
- **FR-003**: Every incoming parameter MUST have its own short note naming that parameter and the role of the value the caller passes.
- **FR-004**: A method with no parameters MUST NOT gain empty parameter notes.
- **FR-005**: Documentation MUST be in English, matching the language of the source.
- **FR-006**: This feature MUST NOT change how the game plays, what a method returns, or which parameters it accepts.
- **FR-007**: An existing note that already meets FR-001 and FR-003 MUST be kept or tightened, not duplicated.

### Key Entities

- **Method**: A named function or a class method in the product source. Nested unnamed functions are part of the method that contains them.
- **Purpose**: One or two sentences saying what the method is for.
- **Parameter note**: A short phrase for one incoming parameter, naming it and the role of the passed value.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a review of the whole product source, every named function and every class method has a purpose of one or two sentences. The count of methods missing a purpose is zero.
- **SC-002**: In that same review, every parameter of those methods has a short role note. The count of parameters missing a note is zero.
- **SC-003**: A reader can answer "what is this method for?" and "what is this parameter for?" from the notes alone for 10 methods chosen at random, without reading the body.
- **SC-004**: The existing game checks still pass with the same outcomes as before the notes were added.

## Assumptions

- "Product source" means the game the person plays and the rules it follows. Tests, configuration, dependency folders, and generated files are out of scope.
- A method is a named function or a class method. Unnamed functions inside a method are not documented on their own.
- Notes sit with the method in the source. A separate manual is out of scope.
- One or two sentences for the purpose, and one short phrase per parameter, are the length limits. Examples, diagrams, and a full retelling of the body are out of scope.
- The notes are English because the source is English.
- Wrong old comments are corrected. Unused parameters are described, not deleted.
- No play rule, score, turn, or screen changes as part of writing the notes.
