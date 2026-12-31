import createStandard from ".";

const x = createStandard("demo", "DEMO", {
    "uppercase": (something: string) => something == something.toUpperCase(),
    "lowercase": (something: string) => something == something.toLowerCase(),
});

console.log("Checking format 'lowercase' value 'hI': "+x.check("lowercase", "hI").valid);
console.log("Checking format 'lowercase' value 'dummy': "+x.check("lowercase", "dummy").valid);
console.log("Checking format 'uppercase' value 'DDs': "+x.check("uppercase", "DDs").valid);
console.log("Checking format 'uppercase' value 'KGF': "+x.check("uppercase", "KGF").valid);