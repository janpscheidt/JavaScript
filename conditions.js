let firstNumber = Number(prompt("What is your first number?"));
let secondNumber = Number(prompt("What is your second number?"));
let choice = prompt("Operation? +, -, *, /, %");

switch (choice) {
    case "+":
        console.log(firstNumber + secondNumber);
        break;
    case "-":
        console.log(firstNumber - secondNumber);
        break;
    case "*":
        console.log(firstNumber * secondNumber);
        break;
    case "/":
        if (secondNumber !== 0) {
            console.log(firstNumber / secondNumber);
        } else {
            console.log("Error choice");
        }
        break;
    case "%":
        if (secondNumber % 2 === 0) {
            console.log("Even number");
        } else {
            console.log("Odd number");
        }
        break;


}