

// we have a condition statement in JavaScript called if statement. It is used to execute a block of code if a specified condition is true. The syntax of an if statement is as follows:
// Syntax:
if(condition) {
    // code to be executed if the condition is true
}

// Example:

 function accessChecker(){
    
    const barAge = 18;
    let age = 20;

    if(age >= barAge){
        console.log("your eligible for voting");
    }
    else{
        console.log("your under 18, so your not able to voting acccess");
        
    }
}
accessChecker();


function result(){

    const passMark = 35;
    let tamil = 40;

    if(tamil >= passMark){
        console.log("your pass in Tamil subject");
    }
    else{
        console.log("Fail");   
    }
}
result();


//multiple condition statement : else if statement

function movieAgeLimit(){

    let age = 25;
    const underFive = 5;
    const underFifteen = 15;
    const underFourty = 40;
    const underEighty = 80;
    const underOneTwenty = 120;
    
    if(age >= 1 && age <= underFive){
        log("Baby song")
    }
    else if(age > underFive && age <= underFifteen){
        console.log("crafts and songs");
    }
    else if(age > underFive && age <= underFourty){
        console.log("songs and movies");
    }
    else if(age > underFive && age <= underEighty){
        console.log("news");
    }
    else if(age > underFive && age <= underOneTwenty){
        console.log("old movies");
    }
    else{
        console.log("check the age, you given age number is not valid");
    }
}
movieAgeLimit();

//Switch Statement

//we can use multiple condition statement using switch statement. It is used to perform different actions based on different conditions. The syntax of a switch statement is as follows:
// Syntax:
switch(expression) {
    case value1:    
        // code to be executed if expression === value1
        break;  
    case value2:
        // code to be executed if expression === value2
        break;
    // you can have any number of case statements
    default:
        // code to be executed if expression doesn't match any case
}

//ZenV 
function petCheckecker(){
    
let pet = "dog";

    switch(pet){

        case "cat" :
            console.log("I have a cat");
            break;
        case "fish" :
            console.log("I have a fish");
            break;
        case "parrot" :
            console.log("I have a parrot");
            break;
        case "dog" :
            console.log("I have a dog");
            break;
        default :
            console.log("I don't have a pet");
    }
}
petCheckecker();

// Example: // By VsCode ai code
function calculator(){
    let operator = "+";
    let num1 = 10;
    let num2 = 5;
    switch(operator){
        case "+":
            console.log(num1 + num2);               
            break;
        case "-":
            console.log(num1 - num2);
            break;
        case "*":
            console.log(num1 * num2);
            break;      
        case "/":
            console.log(num1 / num2);
            break;
        case "%":
            console.log(num1 % num2);
            break;
        case "**":
            console.log(num1 ** num2);
            break;
        default:
            console.log("invalid operator");
    }   
}
calculator();


function car(){

let brand = "crysta";

    switch(brand){

        case "swift":
            console.log("Yes it's suzuki brand and model is : " + brand);
            break;
        case "xuv700":
            console.log("Yes it's mahindra brand ans model is : " + brand);
            break;
        case "phantom":
            console.log("Yes it's a BMW brand and model is : " + brand);
            break;
        case "crysta":
            console.log("Yes it's a Toyota brand and model is : " + brand);
            break;
        default:
            console.log("enter the valid car model");
    }
}
car();


