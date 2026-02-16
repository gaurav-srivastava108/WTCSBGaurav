const calculator = () => ({
    add: (a, b) => a + b,
    sub: (a, b) => a - b,
    mul: (a, b) => a * b,
    div: (a, b) => b !== 0 ? a / b : "Division by zero not allowed"
});

// Example usage
const calc = calculator();

console.log(calc.add(10, 5)); // 15
console.log(calc.sub(10, 5)); // 5
console.log(calc.mul(10, 5)); // 50
console.log(calc.div(10, 5)); // 2
console.log(calc.div(10, 0)); // Division by zero not allowed