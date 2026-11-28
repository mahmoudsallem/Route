// 1. Personalized Greeting

// const userName = window.prompt("Enter your name", "Your name");
// const ageInput = window.prompt("Enter your age", "20");
// const age = Number(ageInput);

// if (!userName || ageInput === null || Number.isNaN(age) || age < 0) {
//   console.log("Please enter a valid name and age.");
// } else {
//   const birthYear = new Date().getFullYear() - age;
//   console.log(`Hello ${userName}, you are ${age} years old and you were born around ${birthYear}.`);
// }


// --------------------------------------------------------------------------------------------------------------


// 2. Currency Converter 

// const Currency = window.prompt("Enter your Currency in egp", "20");

// var USD = Currency/47.22  , EUR = Currency/54.35 ,GBP = Currency/61.95 ;



// console.log(`${Currency} EGP = $${USD.toFixed(2)} USD, €${EUR.toFixed(2)} EUR, £${GBP.toFixed(2)} GBP`)





//----------------------------------------------------------------------------------------------------------------

// 3. Even or Odd Checker

// const number = Number(window.prompt("Enter your Number"));


// if (number%2 == 0){
//     console.log(`${number} is an even number`)
// }
// else{
//     console.log(`${number} is an odd number`)
// }


//------------------------------------------------------------------------------------------------------------------



// 4. Time of Day Greeting


// const num = Number(window.prompt("Number (1-24):"));

// if (Number.isNaN(num) || num < 1 || num > 24) {
//     alert("Invalid");
// } else if (num < 11) {
//     console.log('Good morning!');
// } else if (num < 17) {
//     console.log('Good afternoon!');
// } else {
//     console.log('Good evening!');
// }



//---------------------------------------------------------------------------------------------------------------



// 5. Average Score Calculato

// var num1, num2, num3;

// for (var i = 1; i <= 3; i++) {
//   window["num" + i] = Number(window.prompt(`score ${i}`));
// }

// var avg = (num1 + num2 + num3) / 3;

// if (avg >= 50) {
//   console.log(`Average: ${avg.toFixed(2)}, Status: Pass`);
// } else {
//   console.log(`Average: ${avg.toFixed(2)}, Status: Fail`);
// }






//------------------------------------------------------------------------------------------------

// 6. Simple Calculator

// var num1, num2

// for (var i = 1; i <= 2; i++) {
//   window["num" + i] = Number(window.prompt(`num ${i}`));
// }
// var  operator = window.prompt(`operator (+ , / , *) = `)

// if (operator == '+'){
//     console.log(`${num1} + ${num2} = ${num1 + num2}`)
// }
// else if (operator == '/'){
//     console.log(`${num1} / ${num2} = ${num1 / num2}`)
// }
// else{
//     console.log(`${num1} * ${num2} = ${num1 * num2}`)
// }



//-----------------------------------------------------------------------------------------------------------


// 7. Multiplication Table


// var num1 =  Number(window.prompt(`num = `))

// for (var i = 1 ; i <=10 ; i++){
//     console.log(`${num1} * ${i} = ${num1 * i}`)
// }




//------------------------------------------------------------------------------------------------------


// 8. Even Numbers Printer

// for (let i = 2; i <= 10; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }

// ----------------------------------------------------------------------------------------------------------


// 9. Factorial Calculato


// var num = Number(window.prompt(`num = `));
// var factorial = 1;

// for (var i = num; i >= 1; i--) {
//   factorial *= i;
// }

// console.log(factorial); 


//---------------------------------------------------------------------------------------------------------------------------------------------------



// 10. Smallest Integer Finder

// var n = 1;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n); 





//----------------------------------------------------------------------------------------------------------------------



// 11. Value Swapper 

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log(`After Swapping: num1=${num1}, num2=${num2}`);











//------------------------------------------------------------------------------------------


// 12. Movie Access Checke


// var age = Number(window.prompt("Enter your age : ")), hasTicket = window.prompt("Yout have a hasTicket (yes/no) : ")


// if(age > 18 && hasTicket === 'yes'){
//     console.log("Access granted: true")
// }else{
//     console.log("Access granted: false")
// }




//----------------------------------------------------------------------------------------------------


// 13. Largest Number Finder


// var num1, num2 , num3

// for (var i = 1; i <= 3; i++) {
//   window["num" + i] = Number(window.prompt(`num ${i}`));
// }

// if (num1 > num2){
//     if (num1 > num3){
//         console.log(`Largest number is: ${num1}`)
//     }
// }
// else if(num1 < num2){
//     if (num2 > num3){
//         console.log(`Largest number is: ${num2}`)
//     }
// }
// else{
//     console.log(`Largest number is: ${num3}`)
// }







//-----------------------------------------------------------------------------------------------------



// 14. Salary Calculator

// var hours = Number(window.prompt(`hours = `)) , rate = Number(window.prompt(`rate = `)) 


// if (hours <= 40 ){
//     console.log(`Regular: $${hours * rate}, Overtime: $0, Total: $${hours * rate}"`)
// }else {
//     overtime  = hours - 40
//     console.log(`Regular: $${40 * rate}, Overtime: $${overtime * rate * 1.5 }, Total: $${(40 * rate) + (overtime * rate * 1.5) }"`)   
// }




//--------------------------------------------------------------------------------------------------------------------------------------

// 15. BMI Calculator


// var weight = Number(window.prompt(`weight = `)) , height = Number(window.prompt(`height = `)) 

// var BMI = weight / height**2

// if (BMI < 18.5){
//     console.log(` BMI: ${BMI.toFixed(2)} - Underweight`)
// }
// else if (BMI < 25){
//     console.log(`BMI: ${BMI.toFixed(2)} - Normal weight`)
// }
// else if (BMI < 30){
//     console.log(`BMI: ${BMI.toFixed(2)} - Overweight`)
// }
// else{
//     console.log(`BMI: ${BMI.toFixed(2)} - Obesity`)
// }





//-----------------------------------------------------------------------------------------------------------------------------------



// 16. Shopping Cart Total


// var subtotal = Number(prompt("Enter purchase amount:"));
// var tax = subtotal * 0.10;
// var discount = 0;

// if (subtotal > 100) {
//   discount = subtotal * 0.05;
// }

// var finalPrice = subtotal + tax - discount;

// console.log(`Subtotal: $${subtotal}, Tax: $${tax}, Discount: $${discount}, Final: $${finalPrice}`);





//---------------------------------------------------------------------------------------------------------------------------------



// 17. ATM Simulator


// var currentBalance = 500;
// var operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");

// switch (operation) {
//   case "1":
//     console.log(`Your balance is: $${currentBalance}`);
//     break;

//   case "2":
//     var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//     if (withdrawAmount <= currentBalance) {
//       currentBalance -= withdrawAmount;
//       console.log(`Withdrew $${withdrawAmount}. New balance: $${currentBalance}`);
//     } else {
//       console.log("Insufficient balance");
//     }
//     break;

//   case "3":
//     var depositAmount = Number(prompt("Enter amount to deposit:"));
//     currentBalance += depositAmount;
//     console.log(`Deposited $${depositAmount}. New balance: $${currentBalance}`);
//     break;

//   default:
//     console.log("Invalid operation");
// }



//-----------------------------------------------------------------------------------------------------------------------------------------------


// 18. FizzBuzz



// for (var i = 1; i <= 100; i++) {
//   var output = "";

//   if (i % 3 === 0) {
//     output += "Fizz";
//   }
//   if (i % 5 === 0) {
//     output += "Buzz";
//   }

//   console.log(output || i);
// }







//-------------------------------------------------------------------------------------------------------------------------------------------------------------





// 19. Star Pattern Printer


// var rows = Number(window.prompt(`rows =  `)) 

// for (var i = 1 ; i <= rows ; i++ ){
//     console.log("*".repeat(i))
// }



//---------------------------------------------------------------------------------------------------------------------------------------

// 20. Sum of Digits


// var num = window.prompt(`num =  `)

// var results = 0 ; 

// for (var i = 0; i < num.length; i++) {
// //   console.log(num[i]);
//     results+=Number(num[i]) 
// }

// console.log(results)
