//Task 1: Traffic Signal Management

let signal = "Red";

switch(signal){
    case "Red":
        console.log("Stop");
        break;

    case "Yellow":
        console.log("Get Ready");
        break;

    case "Green":
        console.log("Go");
        break;

    default:
        console.log("Invalid Signal");
}

//Task 2: Employee Attendance Report

for(let employee = 1; employee <= 30; employee++) {
    console.log("Employee " + employee + " Present");
}

//Task 3: ATM Cash Withdrawal

let balance = 10000;

while(balance > 0){
    balance = balance - 500;
    console.log("Remaining Balance: ₹" + balance);
}


//Task 4: College Admission Eligibility

let age = 19;
let percentage = 75;
let entranceExam = true;

if(age >= 18){

    if(percentage >= 70){

        if(entranceExam === true){
            console.log("Admission Approved");
        }else{
            console.log("Rejected: Entrance Exam Not Passed");
        }

    }else{
        console.log("Rejected: Percentage Below 70");
    }

}else{
    console.log("Rejected: Age Must Be 18 or Above");
}

//Task 5: Food Delivery Status

function delivery(customerName, foodItem, address) {

    console.log("Customer: " + customerName);
    console.log("Food: " + foodItem);
    console.log("Address: " + address);
    console.log(" Hello sri your Order Delivered Successfully to tpt");
}

delivery("Sri", "Pizza", "Chennai");

//Task 6: Salary Processing System

function calculateSalary() {
    let salary = 50000;

    return salary;  
}

function calculateBonus(salary) {
    let bonus = salary * 0.10;

    return salary + bonus;   
}
let finalSalary = calculateBonus(calculateSalary());

console.log("Final Salary: ₹" + finalSalary);

//Task 7: E-commerce Discount Engine

function applyDiscount(amount, callback) {

    let discount = amount * 0.10;
    let finalAmount = amount - discount;

    console.log("Discount Applied: ₹" + discount);

    callback(finalAmount); // Execute invoice function
}

function generateInvoice(total) {
    console.log("Invoice Generated");
    console.log("Final Amount: ₹" + total);
}

applyDiscount(5000, generateInvoice);

//Task 8: Promotional Offers

function* generateOffers() {

    yield "10% OFF";
    yield "20% OFF";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

let offers = generateOffers();

console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);
console.log(offers.next().value);

//Task 9: Student Database Merge

let scienceStudents = ["Sri", "Vidhya", "bhuvi"];

let commerceStudents = ["Reshma", "Arun", "Devi"];

let studentDatabase = [
    ...scienceStudents,
    ...commerceStudents
];

console.log(studentDatabase);

//Task 10: Online Exam System

function calculateMarks(studentName, ...marks) {

    let total = 0;

    for(let mark of marks){
        total = total + mark;
    }

    console.log("Student Name: " + studentName);
    console.log("Total Marks: " + total);
}

calculateMarks("Sri", 98, 92, 79, 89, 95);

//Task 11: Employee Profile

let employee = {
    name: "Sri",
    department: "IT",
    salary: 60000,
    experience: 4
};

let { name, department, salary, experience } = employee;

console.log("Name:", name);
console.log("Department:", department);
console.log("Salary:", salary);
console.log("Experience:", experience);

//Task 12: Product Inventory Filter

let products = [
    {
        name: "Mobile",
        price: 15000,
        category: "Electronics"
    },
    {
        name: "Headphone",
        price: 3000,
        category: "Accessories"
    },
    {
        name: "Laptop",
        price: 55000,
        category: "Electronics"
    },
    {
        name: "Smartwatch",
        price: 4500,
        category: "Wearable"
    }
];

let expensiveProducts = products.filter(function(product){
    return product.price > 5000;
});

console.log(expensiveProducts);

//Task 13: Find First Premium Customer

let customers = [
    {
        name: "Arun",
        purchaseAmount: 25000
    },
    {
        name: "Sri",
        purchaseAmount: 65000
    },
    {
        name: "Divya",
        purchaseAmount: 80000
    }
];

let premiumCustomer = customers.find(function(customer){
    return customer.purchaseAmount > 50000;
});

console.log(premiumCustomer);

//Task 14: Company Expense Tracker

let expenses = [12000, 8000, 15000, 5000, 10000];

let totalExpense = expenses.reduce(function(total, expense){
    return total + expense;
}, 0);

console.log("Total Company Expense: ₹" + totalExpense);

//Task 15: Gaming Tournament Verification

let players = [
    {
        name: "Arun",
        age: 20
    },
    {
        name: "Sri",
        age: 22
    },
    {
        name: "Divya",
        age: 19
    }
];

let eligible = players.every(function(player){
    return player.age > 18;
});

console.log("All Players Above 18:", eligible);

//Task 16: Job Portal Search

let candidates = [
    {
        name: "Arun",
        skills: ["HTML", "CSS"]
    },
    {
        name: "Sri",
        skills: ["JavaScript", "React"]
    },
    {
        name: "Divya",
        skills: ["Python", "SQL"]
    }
];

let reactCandidate = candidates.some(function(candidate){
    return candidate.skills.includes("React");
});

console.log("React Candidate Available:", reactCandidate);

//Task 17: Mobile Number Validator

let mobileNumber = "9876543210";

if(
    mobileNumber.length === 10 &&
    (
        mobileNumber.startsWith("6") ||
        mobileNumber.startsWith("7") ||
        mobileNumber.startsWith("8") ||
        mobileNumber.startsWith("9")
    )
){
    console.log("Valid Mobile Number");
}else{
    console.log("Invalid Mobile Number");
}

//Task 18: URL Slug Generator

let title = "Learn JavaScript Complete Course";
let slug = title
    .toLowerCase()
    .split(" ")
    .join("-");

console.log(slug);

//Task 19: Employee Sorting Dashboard

let employees = [
    { name: "Arun", salary: 30000 },
    { name: "Sri", salary: 50000 },
    { name: "Divya", salary: 40000 }
];


let highestToLowest = [...employees].sort(function(a, b){
    return b.salary - a.salary;
});


let lowestToHighest = [...employees].sort(function(a, b){
    return a.salary - b.salary;
});

console.log("Highest → Lowest");
console.log(highestToLowest);

console.log("Lowest → Highest");
console.log(lowestToHighest);

//Task 20: Movie Booking System

let movies = [
    "Leo",
    "Jailer",
    "Vikram",
    "Master"
];

let bookingIds = movies.map(function(movie, index){

    return {
        movieName: movie,
        bookingId: "BOOK" + (index + 1)
    };

});

console.log(bookingIds);












