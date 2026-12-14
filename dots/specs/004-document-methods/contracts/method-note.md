# Contract: Method Note

The note sits in a block comment immediately above the method. Players never see it. It is the only form this feature adds.

## Shape

```text
/**
 * One or two sentences saying what the method is for.
 * @param firstName The role of the value the caller passes.
 * @param secondName The role of the other value, distinct from the first.
 */
```

| Piece | Rule |
| --- | --- |
| Purpose | The comment text before any `@param`. One or two sentences. English. Says what the method is for, not a line-by-line restatement of the body. |
| `@param` | One per incoming parameter. The name is the parameter's name. The text is one short phrase for the value the caller passes. |
| No parameters | The purpose stands alone. There is no `@param`. |
| Placement | The comment is the declaration's own leading comment. A second purpose comment is not added above a comment that already meets this contract. |

## Counts as a method

- A named `function`.
- A class method, including a constructor.
- A method on an interface.
- A named binding whose value is a function.

An unnamed function inside one of those is not a method and gets no note of its own.

## Out of scope

Tests, configuration, dependency folders, generated files, and a separate manual. The note does not change parameters or what the method returns.
