
// MODULE 5: UNION, INTERSECTION AND TYPE NARROWING

// 1. Union type
let userId: number | string;

userId = 101;
console.log("Numeric ID:", userId);

userId = "USER101";
console.log("String ID:", userId);

// 2. Type narrowing using typeof
function displayValue(value: string | number): void {
    if (typeof value === "string") {
        console.log("Uppercase:", value.toUpperCase());
    } else {
        console.log("Number:", value.toFixed(2));
    }
}

displayValue("typescript");
displayValue(25.567);

// 3. Intersection type
type PersonalInfo = {
    name: string;
    age: number;
};

type ProfessionalInfo = {
    role: string;
    company: string;
};

type Employee = PersonalInfo & ProfessionalInfo;

const employee: Employee = {
    name: "Aleyna",
    age: 21,
    role: "Software Intern",
    company: "Tech Solutions"
};

console.log("Employee:", employee);

// 4. Narrowing using the in operator
type Admin = {
    name: string;
    permissions: string[];
};

type Customer = {
    name: string;
    purchaseCount: number;
};

function displayUser(user: Admin | Customer): void {
    if ("permissions" in user) {
        console.log("Admin permissions:", user.permissions);
    } else {
        console.log("Purchases:", user.purchaseCount);
    }
}

displayUser({
    name: "Alex",
    permissions: ["read", "write"]
});

displayUser({
    name: "Sam",
    purchaseCount: 5
});

// 5. instanceof narrowing
class Developer {
    code(): void {
        console.log("Developer is writing code");
    }
}

class Designer {
    design(): void {
        console.log("Designer is creating UI");
    }
}

function performWork(person: Developer | Designer): void {
    if (person instanceof Developer) {
        person.code();
    } else {
        person.design();
    }
}

performWork(new Developer());
performWork(new Designer());

export {};
