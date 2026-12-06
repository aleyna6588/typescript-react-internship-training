
// MODULE 3: OBJECTS AND INTERFACES

// 1. Object
let employee = {
    name: "Aleyna",
    age: 21,
    department: "Software Development"
};

console.log("Employee:", employee);

// 2. Interface
interface Employee {
    id: number;
    name: string;
    age: number;
    department: string;
}

// 3. Using an interface
let intern: Employee = {
    id: 101,
    name: "Aleyna",
    age: 21,
    department: "Technology"
};

console.log("Intern:", intern);

// 4. Optional property
interface Student {
    name: string;
    email?: string;
}

let student: Student = {
    name: "Aleyna"
};

console.log("Student:", student);

// 5. Readonly property
interface Company {
    readonly companyId: number;
    companyName: string;
}

let myCompany: Company = {
    companyId: 1,
    companyName: "Tech Solutions"
};

console.log("Company:", myCompany.companyName);

// 6. Type alias
type Product = {
    productName: string;
    price: number;
};

let laptop: Product = {
    productName: "MacBook",
    price: 75000
};

console.log("Product:", laptop);
export {};
