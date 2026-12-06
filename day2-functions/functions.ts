
// MODULE 2: FUNCTIONS, ARRAYS, TUPLES AND ENUMS

// 1. Function with parameters and return type
function addNumbers(a: number, b: number): number {
    return a + b;
}

console.log("Addition:", addNumbers(10, 20));

// 2. Optional parameter
function greet(name: string, age?: number): void {
    console.log(`Hello ${name}`);

    if (age !== undefined) {
        console.log(`Age: ${age}`);
    }
}

greet("Aleyna", 21);

// 3. Array
let subjects: string[] = ["Java", "Python", "TypeScript"];

console.log("Subjects:", subjects);

// 4. Tuple
let student: [string, number] = ["Aleyna", 21];

console.log("Student:", student);

// 5. Enum
enum Role {
    Intern,
    Developer,
    Manager
}

let myRole: Role = Role.Intern;

console.log("Role:", Role[myRole]);
export {};
