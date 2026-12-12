
// // Question 1

// let name = "Abobakr Adel";
// let age = 18;

// let birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);


// // Question 2

// let egp = Number(prompt("Enter amount in EGP"));

// let usd = egp / 47.22;
// let eur = egp / 54.35;
// let gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");


// // Question 3

// let number = Number(prompt("Enter a number"));

// if (number % 2 === 0) {
//     console.log(number + " is an even number");
// } else {
//     console.log(number + " is an odd number");
// }


// // Question 4

// let hour = 14;

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }


// // Question 5

// let score1 = Number(prompt("Enter first score"));
// let score2 = Number(prompt("Enter second score"));
// let score3 = Number(prompt("Enter third score"));

// let average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log("Average: " + average.toFixed(2) + ", Status: Pass");
// } else {
//     console.log("Average: " + average.toFixed(2) + ", Status: Fail");
// }


// // Question 6

// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// let operator = prompt("Enter operator (+, -, *, /)");

// switch (operator) {
//     case "+":
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;
//     case "-":
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;
//     case "*":
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;
//     case "/":
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         break;
//     default:
//         console.log("Invalid operator");
// }


// // Question 7

// let num = Number(prompt("Enter a number"));

// for (let i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }


// // Question 8

// for (let i = 2; i <= 10; i += 2) {
//     console.log(i);
// }


// // Question 9

// let result = 1;

// for (let i = 1; i <= 5; i++) {
//     result = result * i;
// }

// console.log(result);


// // Question 10

// let n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);


// // Question 11

// let swapNum1 = Number(prompt("Enter first number"));
// let swapNum2 = Number(prompt("Enter second number"));

// swapNum1 = swapNum1 + swapNum2;
// swapNum2 = swapNum1 - swapNum2;
// swapNum1 = swapNum1 - swapNum2;

// console.log("After Swapping: num1=" + swapNum1 + ", num2=" + swapNum2);


// // Question 12

// let movieAge = Number(prompt("Enter your age"));
// let hasTicket = prompt("Do you have a ticket? (yes/no)");

// let access = movieAge >= 18 || hasTicket === "yes";

// console.log("Access granted: " + access);


// // Question 13

// let a = Number(prompt("Enter first number"));
// let b = Number(prompt("Enter second number"));
// let c = Number(prompt("Enter third number"));

// if (a > b) {
//     if (a > c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b > c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }


// // Question 14

// let hours = Number(prompt("Enter hours worked"));
// let rate = Number(prompt("Enter hourly rate"));

// let regularSalary;
// let overtimeSalary;

// if (hours > 40) {
//     regularSalary = 40 * rate;
//     overtimeSalary = (hours - 40) * rate * 1.5;
// } else {
//     regularSalary = hours * rate;
//     overtimeSalary = 0;
// }

// let totalSalary = regularSalary + overtimeSalary;

// console.log("Regular: $" + regularSalary + ", Overtime: $" + overtimeSalary + ", Total: $" + totalSalary);


// // Question 15

// let weight = Number(prompt("Enter your weight in kg"));
// let height = Number(prompt("Enter your height in meters"));

// let bmi = weight / (height * height);

// if (bmi < 18.5) {
//     console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
// } else if (bmi < 25) {
//     console.log("BMI: " + bmi.toFixed(2) + " - Normal weight");
// } else if (bmi < 30) {
//     console.log("BMI: " + bmi.toFixed(2) + " - Overweight");
// } else {
//     console.log("BMI: " + bmi.toFixed(2) + " - Obese");
// }


// // Question 16

// let amount = Number(prompt("Enter purchase amount"));

// let tax = amount * 0.10;
// let discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// let finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);


// // Question 17

// let operation = Number(prompt("Choose operation: 1-Balance, 2-Withdraw, 3-Deposit"));
// let currentBalance = 500;
// let atmAmount;

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         atmAmount = Number(prompt("Enter amount to withdraw"));
//         currentBalance = currentBalance - atmAmount;
//         console.log("Withdrew $" + atmAmount + ". New balance: $" + currentBalance);
//         break;

//     case 3:
//         atmAmount = Number(prompt("Enter amount to deposit"));
//         currentBalance = currentBalance + atmAmount;
//         console.log("Deposited $" + atmAmount + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation");
// }


// // Question 18

// for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }


// // Question 19

// let rows = Number(prompt("Enter number of rows"));

// for (let i = 1; i <= rows; i++) {
//     let stars = "";

//     for (let j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }
