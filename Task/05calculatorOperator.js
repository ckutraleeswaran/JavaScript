


// TASK :   By KutraleeswaranC
//  4.switch

// calculator operation
// let operator="-" [+ , - , * , / , % , **]

function calculator(a, b, operator){

    switch(operator){

    case "+" :                                  //addition
        console.log("a + b ; " + (a + b) );
        break;
    case "-":                                   //subtraction
        console.log("a - b ; " + (a - b) );
        break;
    case "*":                                   //multiply two values
        console.log("a * b ; " + (a * b) );
        break;
    case "/":                                   //quotient 
        console.log("a / b ; " + (a / b) );
        break;
    case "%":                                   //remainder
        console.log("a % b ; " + (a % b) );
        break;
    default :
        console.log("enter the valid calculator Operator : " );
    }

}
calculator(20, 10, "%");

function cal(x, y, operator){
    
    const operations = {
        "=" : () => a + b,
    }

}    
