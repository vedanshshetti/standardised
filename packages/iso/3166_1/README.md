
 # standardised/core

`standardised/core` contains the shared core library. Its public API is the set of
symbols exported from [`src/index.ts`](./src/index.ts); import from that entry
point rather than reaching into individual implementation files.

## Use the library

From another package in this repository, import the functions or types you need
from the core package's configured package entry point. For example:

```ts
import createStandard from "@standardised/core";

const myStandardsForStrings = createStandard(
    "strings", // a name; you can name it anything, if something goes wrong, this is the name that would pop-up
    "Fictionary Organisation for Fictionary Standards - FOfFS, Sect. 134 Subsection 4",
    // Reference, where this standard is formally defined. Helps with debugging and such.
    {
        "uppercase": (x: string) => x == x.toUpperCase(), // define your validators as {"name": (arg: T) => boolean}
        "lowercase": (x: string) => x == x.toLowerCase(), 
    }
);
```

Alternatively, you can also define `T` once at the top:

```ts
import createStandard from "@standardised/core";

const myStandardsForStrings = createStandard<T extends string>(
    "strings",
    "Fictionary Organisation for Fictionary Standards - FOfFS, Sect. 134 Subsection 4",
    {
        "uppercase": (x) => x == x.toUpperCase(), // Now, you can leave out the `:string` part
        "lowercase": (x: T) => x == x.toLowerCase(), // or, use `T` instead
    }
);
```

Now, you've defined a standard, how do you use it?

```ts
const result = myStandardsForStrings.check(
    "uppercase", // name of your format, exactly how you typed it. VSCode Intellisense or equivalent in your IDE should infer and suggest options.
    "value" // The value you want to check
);
```

Finally, you have a `result`. But what is the result object? Well, it's pretty straightforward:

```json
{
    "valid": boolean, // True or false, shows whether given argument passes the defined checks. In our example above, it should be `false`.
    "message": string, 
    // "OK" if `valid` is true, else an error message. Error message format is: 
    // "Error - Value "${value}" is not compliant with format "${format}" in "${name}" Standard, please refer to ${referenceStandard} for more information."
}
```

>Hope this helps!
