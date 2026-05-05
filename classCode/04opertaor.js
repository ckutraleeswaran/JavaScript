//Day_04 Operator -- (26-04-2026)
// we use operator within function

//arithmatic operator
function arithmatic(){
    let a = 21;
    let b = 5;

    console.log("The sum is        : " + (a + b));
    console.log("The difference is : " + (a - b));
    console.log("The product is    : " + (a * b));
    console.log("The quotient is   : " + (a / b));
    console.log("The modulus is    : " + (a % b));
    console.log("The exponent is   : " + (a ** b)); // E power

}
arithmatic();

function assignment(){
    let x = 20;
    let y = 5;

        console.log("x + y = " + (x += y));
        console.log("x - y = " + (x -= y));
        console.log("x * y = " + (x *= y));
        console.log("x / y = " + (x /= y));
        console.log("x % y = " + (x %= y));
        console.log("x ** y = " + (x **= y));
}
assignment();

function incrementDecrement(){

    let a = 100;

     a++; // Post Increment operator
    console.log("After incrementing a: " + a);

    a--; // Podt Decrement operator
    console.log("After decrementing a: " + a);

    ++a; // Pre Increment operator
    console.log("After pre-incrementing a: " + a);  

    --a; // Pre Decrement operator
    console.log("After pre-decrementing a: " + a);
}
incrementDecrement();

function equalityComparison(){

    let  a = 20;
    let  b = 10;
    let  c = 10;
    let  d = "20";

    // loose equality operator (==) checks for value equality with type coercion
    console.log("a == b : " + (a == b)); // false
    console.log("b == c : " + (b == c)); // true
    console.log("a == d : " + (a == d)); // true (loose equality, type coercion)        
    
    // strict equality operator (===) checks for both value and type equality
    console.log("a === d : " + (a === d)); // false (strict equality, no type coercion)
    console.log();
    

    //not equal operator (!=) checks for value inequality with type coercion
    console.log("a != b : " + (a != b)); // true
    console.log("b != c : " + (b != c)); // false
    console.log("a != d : " + (a != d)); // false (loose inequality, type coercion)

    //strict not equal operator (!==) checks for both value and type inequality
    console.log("a !== d : " + (a !== d)); // true (strict inequality, no type coercion)    
    console.log("b !== c : " + (b !== c)); // false (strict equality, no type coercion)
    console.log("a !== d : " + (a !== d)); // true (strict inequality, no type coercion)
}    
equalityComparison();

function logicalOperators(){

    let a = 10;
    let b = 5;
    let c = 5;     


    // Logical AND (&&) operator returns true if both operands are true
    console.log("a > b && b == c : " + (a > b && b == c)); // true
    console.log("a<");
    

    // Logical OR (||) operator returns true if at least one operand is true
    console.log("a < b || b == c : " + (a < b || b == c)); // Logical NOT (!) operator returns true if the operand is false
    console.log("!(a < b) : " + !(a < b)); // true (negation of false)

    // Logical NOT (!) operator returns true if the operand is false
    console.log("!(a > b) : " + !(a > b)); // false (negation of true)

}
logicalOperators();

function comparisonOperators(){     //By KutraleeswaranC
    
    let goldPrice = 14500;
    let silverPrice = 750;

        let isGoldExpensive = goldPrice > silverPrice; // Greater than operator
        console.log("Gold rate is higher than silver : " + isGoldExpensive);

    let petrolPrice = 102;
    let dieselPrice = 90;

        let ispetrolcheaper = petrolPrice < dieselPrice; // Less than operator
        console.log("is petrol price chepear than diesel : " + ispetrolcheaper);
        
    let summerTemp = 35;
    let winterTemp = 15;

        let isSummerHotter = summerTemp >= winterTemp; // Greater than or equal to operator
        console.log("is summerTemp is hotter than winter : " + isSummerHotter);
        
    let passMark = 35;
    let studentScore = 40;

        let Mark = passMark <= studentScore; // Less than or equal to operator
        console.log("has the student pass : " + Mark);
        
}
comparisonOperators();

//ternary operator
function ternaryOperator(){//by KutraleeswaranC

    SyntaxError 
        // variable condition ? expressionIfTrue : expressionIfFalse;

    let age = 20;
    let eligibility = (age >= 18) ? "Eligible to vote" : "Not eligible to vote";
    console.log("Voting eligibility: " + eligibility);
}   
ternaryOperator();



// 1 to 100 mark : 35 above pass mark & below 35 fail mark
function result(){

    let mark = 45;

    let markAnalysis  = ( mark >= 35 ) ? "Pass" : "Fail";
        console.log("Exam Result is : " + markAnalysis);         
}
result();