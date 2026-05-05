

//Day-02

//i make this concept inside the function

//1. Re-declaration

function reDeclar(){

    let veg = "potato";                 //we can't achieve in let & const
    let veg = "tomato";
        console.log("let : " + veg);

    const vegTable = "potato";
    const vegTable = "tomato";
        console.log("const : " + vegTable);

    var vegies = "potato";              //we can achieve in var
    var vegies = "tomato";
        console.log("var : " + vegies);
}
reDeclar();

//2. Re-Assignment
function reAssign(){
    let veg = "potato";                 //we can achieve in let
    veg = "tomato";
        console.log("let : " + veg); 

    // const vegTable = "potato";           //we can't achieve in const
    // vegTable = "tomato";
    //  console.log("const : " + vegTable);          

    var vegies = "potato";                  //we can achieve in var          
    vegies = "tomato";   
        console.log("var : " + vegies);
} 
reAssign();
        
//block level scope
function scope(){
    let blockScopedLet = "let";
    const blockScopedConst = "const";
    var blockScopedVar = "var";

    // console.log(blockScoped);            // This would result in an error for let and const
        console.log(blockScopedLet);
        console.log(blockScopedConst);
        console.log(blockScopedVar);
}
scope();


//3. Hoisting

function hoist(){
    console.log(col);

    // let col = "red";

    // const col = "red";

    var col = "red";                    //support but can't read the value
}
hoist();