
// TYPESCRIPT INTERNSHIP TRAINING
// Module 1: TypeScript Fundamentals

// 1. String
let studentName: string = "Aleyna";

// 2. Number
let age: number = 21;

// 3. Boolean
let isStudent: boolean = true;

// 4. Any
let dynamicValue: any = "Hello";
dynamicValue = 100;

// 5. Unknown
let unknownValue: unknown = "TypeScript";

if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}

// 6. Void function
function displayStudent(): void {
    console.log("Student:", studentName);
    console.log("Age:", age);
    console.log("Is Student:", isStudent);
}

// 7. Type inference
let college = "VJEC";
let marks = 90;

// Execute
displayStudent();

console.log("College:", college);
console.log("Marks:", marks);
