
# JavaScript Variables: var, let and const

Variables are used to store data in JavaScript.
We can use var, let and const to declare variables.

## 1. var

var is used to declare a variable.
It can be redeclared and its value can be changed.

Example:

var name = "Tanusha";
name = "Ananya";

console.log(name);

Output: Ananya

## 2. let

let is used to declare a variable whose value
can change later.

It cannot be redeclared in the same scope.

Example:

let age = 18;
age = 19;

console.log(age);

Output: 19

## 3. const

const is used to declare a variable whose
value cannot be reassigned.

It must be initialized when declared.

Example:

const country = "India";

console.log(country);

Output: India

## Difference between var, let and const

- var can be redeclared and reassigned.
- let cannot be redeclared in the same scope
  but can be reassigned.
- const cannot be redeclared or reassigned
  in the same scope.

## Conclusion

var, let and const are used to store values.
let and const are generally preferred in
modern JavaScript because they have
block scope.
