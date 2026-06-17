//This is the external JS file
console.log("JS file is successfully loaded!\n")


//STEPS
/*
//STEP 1) Convert the following highlighted identifiers to Camel Case notation:
 
function toCamelCase(identifier) {
    //First, convert all characters to lower case using toLowerCase() method
    //use replace() and toUppercase() methods.
    //converts hyphens, underscores and spaces to replace uppercase letter after that;
    return identifier   
        .toLowerCase()
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
}

//Test results - use console.log
console.log(toCamelCase('some_month'));  //return -> someMonth
console.log(toCamelCase('the Month'));   //return -> theMonth
console.log(toCamelCase('current-month')); //return -> currentMonth
console.log(toCamelCase('summer_month')); //return -> summerMonth
console.log(toCamelCase('MyLibrary-function')); //return -> myLibraryFunction
*/
/*
//STEP 2) Give me an example of a numeric literal expression, a string literal expression, 
// a Boolean literal expression, and a null literal expression.

//numeric literal expression
const year = 2026;
console.log(year)   //return -> 2026
//a string literal expression
let hello  = "Hi there!"
console.log(hello) //return -> Hi there!
//a Boolean literal expression
const isTrue = true; 
console.log(isTrue)  //return true
//a null literal expression
let x = null;  //return -> null
console.log(x)
*/
/*
//STEP 3) Give me two examples of complex / variable expressions.
//example one
let last = 'DOE';
let lastName = last.replace(/^./, char => char.toUpperCase());
let first = 'john';
let firstName = first.replace(/^./, char => char.toUpperCase());
let year = 1999;

const infoMsg = `Record shows ${firstName} ${lastName} was born in ${year}.`
console.log(infoMsg)
console.log()

//example two
//must add the npm package before using prompt when running from Node.js
//npm install prompt-sync
const prompt = require('prompt-sync')({ sigint: true }); //example 40
let fee = prompt("How much is the monthly membership? ");
let monthly = Number(fee);
let yearly = monthly * 12

const total = `I will have to spend \$${yearly} per year for the membership!`
console.log(total) //I will have to spend $480 per year for the membership!
*/

/*
//STEP 4) Declare (but do not assign) 9 variables for the following identifiers:
//  First Name, Last Name, Address, City, State, Zip Code, Your Age, Referral Source,
//  May We Contact You. Use Camel Casing and Hungarian Notation when naming your identifiers.

let sFirstName, sLastName, sAddress, sCity, sState, nZipCode, sYourAge, sReferralSource, sMayWeContactYou;
*/

/*
//STEP 5) Take the 3 of the 9 variables that you created above and demonstrate 3 ways 
// for declaring and assigning values to those variables.
//e.g. 1
let sLastName;
sLastName = "Smith";

let sLastName = "Smith";

sLastName = "Smith";

//e.g. 2
let nZipCode;
nZipCode = 92111;

let nZipCode = 92111;

nZipCode = 92111;

//e.g 3
let sMayWeContactYou;
sMayWeContactYou = true;

let sMayWeContactYou = true;

sMayWeContactYou = true;
*/
/*
//STEP 6) Create a variable.
// Add a number and a string and display the coerced result in the browser’s console window.
const dozen = 12;
let item = " eggs";
//dozen as integer is coerced into a string
const total = dozen + item;
console.log(total)
*/
/*
//STEP 7) Create two variables.
//  For the first variable, add a Boolean and a string and display the coerced result.
//  For the second variable, add a number and a Boolean and display the coerced result.
const yes = true; //boolean
const sFault = " or false?";
const response = yes + sFault;
console.log(response)

let num = 0;
let result = yes + num;
console.log(result)  //return -> yes = 1 and 1 + 0 = 1
*/

/*
//STEP 8) Is the following string literal valid? If not, how would you fix it?
// Answer: No. Need an escape char for '; Fixed below
let someString = 'Who once said, "Only two things are infinite, the universe and human stupidity, and I\'m not sure about the former."'
console.log(someString)
*/
/*
//STEP 9) Create a variable that produces a null value in the console window.
//  Then, create a variable that produces an undefined value in the console window.
let x = null;
console.log(x) //return null
let y;
console.log(y)  //return -> undefined
*/
/*
//STEP 10) Use the unary typeof operator on various literals to return the following types 
// within the console window: string, number, Boolean, object, and undefined.
console.log(typeof "Hi there");     //return -> string
console.log(typeof 0);              // return -> number
console.log(typeof true);           // return -> boolean
console.log(typeof null);           // return -> object
console.log(typeof undefined);      // return -> undefined
*/
/*
//STEP 11) Within an alert box, use the concatenation operator (+) to display text in the alert box that appears as follows:
//Hello Zak Ruvalcaba, welcome to the JavaScript class!
//Substitute my name for your name. Although not necessary in practice, I want you to use 2 concatenation operators 
// to construct this string of text. One after the text “Hello” and a second one after your name and before the comma.
let last = "Smith";
let first = "Jane";
let fullName = first + ' ' + last
let msg = `Hello ${fullName}, welcome to the JavaScript class!`
 
//alert(msg)  //return -> Hello Jane Smith, welcome to the JavaScript class!
//console.log(msg)  //testing with console.log here when I can't run alert using Node.js
*/
/*
//STEP 12) Declare a variable called name and set it equal to your name.
//  Substitute your name in the previous alert string with the variable instead.
let name = "Bonnie Dunnells"
let msg = `Hello ${name}, welcome to the JavaScript class!`
 
//alert(msg)  //return -> Hello Bonnie D welcome to the JavaScript class!
console.log(msg)  //testing with console.log here when I can't run alert using Node.js
*/
/*
//STEP 13) Declare a variable called course and set it equal to “JavaScript”.
//  Rework your alert string so that it displays the string of text but using the variables as opposed to hard coded text.
let course = "JavaScript"
let name = "Bonnie Dunnells"
let msg = `Hello ${name}, welcome to the ${course} class!`
 
//alert(msg)  //return -> Hello Bonnie D welcome to the JavaScript class!
console.log(msg)  //testing with console.log here when I can't run alert using Node.js
*/

/*
//STEP 14) Rework the above string so that a line break is added right before the word “Welcome”. Your alert box should display as follows:
//  Hello Zak Ruvalcaba.
//  Welcome to the JavaScript class!

let course = "JavaScript"
let name = "Bonnie Dunnells"
let msg = `Hello ${name}.\nWelcome to the ${course} class!`
 
//alert(msg)  //return -> Hello Bonnie D welcome to the JavaScript class!
console.log(msg)  //testing with console.log here when I can't run alert using Node.js
*/
/*
//STEP 15) Replace the hardcoded string of your name with a prompt that asks the user for their name. 
//  The prompt’s response will now be captured in the name variable.

//must add the npm package before using prompt when running from Node.js
//npm install prompt-sync
const prompt = require('prompt-sync')({ sigint: true });  
let name = prompt("Please enter your name (hint: first name, followed by last name)? ");
let course = "JavaScript"
let msg = `Hello ${name}.\nWelcome to the ${course} class!`
console.log(msg)  //return -> Hello Bonnie D.\n Welcome to the JavaScript class!
*/

/*
//STEP 16) Replace the hardcoded string of the class you are taking with a prompt that asks the user for the class 
//   they are taking. The prompt’s response will now be captured in the course variable.

//must add the npm package before using prompt when running from Node.js
//npm install prompt-sync
const prompt = require('prompt-sync')({ sigint: true });  
let course = prompt("Which class are you taking? ");
let name = "Bonnie Dunnells"
let msg = `Hello ${name}.\nWelcome to the ${course} class!`
console.log(msg)  //return -> Hello Bonnie D.\n Welcome to the JavaScript class!
*/
/*
//STEP 17) Declare a variable called x and assign it a value of 10.
// Declare a variable called y and assign it a value of 20.
// Display the sum of those two numbers in the console window.
let x = 10
let y = 20
console.log((x+y))
*/
/*
//STEP 18) Declare a variable called x and assign it a value of 20.
// Add and assign 20 to that variable and display the result in the console window.
// The result should be 40.
let x = 20
console.log((20+x))
*/

/*
//STEP 19) Declare a variable called x and assign it a value of 20.
//Multiply and assign 5 to that variable and display the result in the console window.
//The result should be 100.
let x = 20
console.log((5*x))
*/
/*
//STEP 20) Declare a variable called x and assign it a value that equals the remainder of 20 divided by 3.
//Divide and assign 1 to that variable and display the result in the console window.
//The result should be 2. If you got 6.66 try again.
let x = 20 % 3
console.log((x/1))
*/
