// Normal function
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Rehaan"));

// Arrow function
const add = (a, b) => a + b;
console.log(add(5, 3)); // 8

// Default parameter
function power(base, exp = 2) {
  return base ** exp;
}
console.log(power(4));    // 16
console.log(power(2, 5)); // 32

// Function with a condition
const isEven = (n) => n % 2 === 0;
console.log(isEven(7)); // falsegit