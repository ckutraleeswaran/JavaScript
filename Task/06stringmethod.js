// // 6th day : 30 - 05 - 2026 : completed By KutraleeswaranC
// -----------------------------------------------------------

// create variable and value is : banana
// Task 01 : output should be like this : replace '@' instead 'a'  EX : b@n@n@
// Task 02 : output should be like this : split use by using 'a'   Ex : ['b', 'a', 'n', 'a', 'n', 'a']

function replaceAllMethod(){

let fruit = "banana";

    console.log(`before replace '@' instead 'a' : ` + fruit);

//replaceAll '@' instead 'a'
let replaced = fruit.replaceAll("a", "@");
    console.log(`after replace '@' instead 'a' : ` + replaced);

}
replaceAllMethod();

function splitMethod(){

let fruit = "banana";
    console.log(`before split : ` + fruit);
    
//split method
let splited = fruit.split('a');
    console.log(`after split  : ` + splited);
    
}
splitMethod();