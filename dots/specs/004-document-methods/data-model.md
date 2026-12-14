# Data Model: Document Every Method

No runtime state and no stored records. The notes are part of the source.

## Method

| Field | Required | Rule |
| --- | --- | --- |
| name | yes | The function, method, constructor, or interface method name. Two methods with the same name in different places are two methods. |
| kind | yes | Named function, class method, constructor, or interface method. An unnamed function nested inside a method is not a method for this feature. |
| file | yes | A file under `client/src`, `server` except `server/tests`, or `rules/src`. |
| parameters | yes | The incoming parameters, in order. May be empty. |
| purpose | yes | One or two English sentences immediately above the method. |
| parameter notes | yes | One short English phrase per parameter, each naming that parameter. Empty when there are no parameters. |

## Where the notes live

| Source | Included | Not included |
| --- | --- | --- |
| `client/src/**/*.ts` | Named functions and class methods | Tests |
| `client/src/**/*.vue` | Methods and named functions in the script block | Template and style |
| `server/**/*.ts` | Product source | `server/tests` |
| `rules/src/**/*.ts` | Named functions, class methods, constructors, interface methods | `rules/tests` |

## Validation

- The purpose is one or two sentences and does not retell the body line by line.
- Each parameter name in the note matches a parameter on the method. No extra parameter notes.
- A method with no parameters has no parameter notes.
- An existing comment that already satisfies this is kept or shortened, not repeated.
- Adding or replacing a note does not change parameters, return values, or play.

## Relationships

- One method has one purpose and one note per parameter.
- A nested unnamed function belongs to the method that contains it and has no note of its own.
