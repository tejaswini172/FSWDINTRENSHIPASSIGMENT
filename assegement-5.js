let choice = Number(prompt(
    "Calculator Menu:\n1. Addition\n2. Subtraction\n3. Multiplication\n4. Division\n5. Modulus\n\nEnter your choice:"
));\

let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));

if (choice === 1) {
    console.log("Result (Addition):", a + b);
} 
else if (choice === 2) {
    console.log("Result (Subtraction):", a - b);
} 
else if (choice === 3) {
    console.log("Result (Multiplication):", a * b);
} 
else if (choice === 4) {
    console.log("Result (Division):", a / b);
} 
else if (choice === 5) {
    console.log("Result (Modulus):", a % b);
} 
else {
    console.log("Invalid choice!");
}(run in chrome)