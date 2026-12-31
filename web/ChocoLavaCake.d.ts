// This is effectively same as a "global.d.ts",
// TypeScript doesn't care about the name.
// And please don't open a PR renamin this to "global.d.ts",
// I WILL CLOSE THAT... 
// unless for some reason microsoft/TypeScript now says
// it HAS TO BE "global.d.ts" and not "ChocoLavaCake.d.ts"

declare type ID = `${string}-${string}-4${string}-${8 | 9 | "a" | "b"}${string}-${string}`; // UUIDv4
