
console.log("About Me");

let name = "Tanusha";
let course = "Computer Science Engineering";
let year = 1;
let hobbies = "Reading, Writing and Music";
let goal = "Become a Software Developer";

console.table({
    Name: name,
    Course: course,
    Year: year,
    Hobbies: hobbies,
    Goal: goal
});

// var, let and const examples

var age = 18;
let city = "Bengaluru";
const country = "India";

console.log(age);
console.log(city);
console.log(country);

// Temperature Converter

const celsius = 37;
const fahrenheit = celsius * 9 / 5 + 32;

console.log(`Temperature in Fahrenheit: ${fahrenheit}`);

// Type Report

let str = "Hello";
let num = 25;
let bigNum = 12345678901234567890n;
let bool = true;
let undef;
let sym = Symbol("id");
let obj = { name: "Tanusha" };
let empty = null;

console.log(typeof str);
console.log(typeof num);
console.log(typeof bigNum);
console.log(typeof bool);
console.log(typeof undef);
console.log(typeof sym);
console.log(typeof obj);
console.log(typeof empty);

// typeof null returns "object" because of
// a historical JavaScript behavior.

// Predict and Run

console.log("5" + 2);           // 52
console.log("5" - 2);           // 3
console.log("5" * 2);           // 10
console.log("5" / 2);           // 2.5
console.log(true + 1);           // 2
console.log(false + 1);          // 1
console.log(null + 1);           // 1
console.log(undefined + 1);      // NaN
console.log("10" == 10);         // true
console.log("10" === 10);        // false
console.log(0 == false);         // true
console.log(0 === false);        // false
console.log("" == false);        // true
console.log("" === false);       // false
console.log("Hello" + 5);        // Hello5
