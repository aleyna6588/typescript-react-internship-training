
// MODULE 4: CLASSES AND INHERITANCE

// 1. Creating a class
class Employee {
    name: string;
    role: string;

    constructor(name: string, role: string) {
        this.name = name;
        this.role = role;
    }

    displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Role:", this.role);
    }
}

const employee1 = new Employee("Aleyna", "Software Intern");

employee1.displayDetails();

// 2. Access modifiers
class BankAccount {
    public accountHolder: string;
    private balance: number;
    protected bankName: string;

    constructor(holder: string, balance: number) {
        this.accountHolder = holder;
        this.balance = balance;
        this.bankName = "ABC Bank";
    }

    public showBalance(): void {
        console.log("Balance:", this.balance);
    }
}

const account = new BankAccount("Aleyna", 5000);

console.log("Account Holder:", account.accountHolder);
account.showBalance();

// 3. Inheritance
class Developer extends Employee {
    programmingLanguage: string;

    constructor(name: string, language: string) {
        super(name, "Developer");
        this.programmingLanguage = language;
    }

    showLanguage(): void {
        console.log("Language:", this.programmingLanguage);
    }
}

const developer = new Developer("Aleyna", "TypeScript");

developer.displayDetails();
developer.showLanguage();

// 4. Implements interface
interface Printable {
    printDetails(): void;
}

class Report implements Printable {
    printDetails(): void {
        console.log("TypeScript Training Report");
    }
}

const report = new Report();
report.printDetails();

export {};
