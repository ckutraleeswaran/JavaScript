//Task For: KutraleeeswaranC

//1. you have to create 3 variables name age and native
// name=Shalini
// age=5
// native=Tirupur

// output:
//  	"My name is Shalini"
//  	"My age is 5"
//  	"My native is Tirupur"

{
let name = "G.D.Naidu";
let age = 80;
let native = "coimbatore";
}
//BY using individual console.log statements
console.log("By using individual console :");

    console.log("My name is " + name );
    console.log("My age is " + age);
    console.log("My native is " + native);

//BY using single console.log statement
console.log("\nBy using single console : ","\nMy name is " + name + ",","\nMy age is " + age + ",","\nMy native is " + native);


//----------------------------------------------------------------------------------------------------------------------------

//2. Create a program JS that does the following:
// a.Create 3 variables:  [name,programming language,experience]
// b. Print them in a single sentence like a profile summary.
// c. Then update ONLY the years of experience variable to +1 (like next year future experience) and print again.

let name = "Kutraleeswaran";
let lang = "java selenium";
let exp  = 4;

    console.log("Hi my name is " + name + ",","i have " + exp + "+", "years of experience in " + lang + ".");

exp = 5;    // re-assign the variable 
    console.log("Hi my name is " + name + ",","i have " + exp + "+", "years of experience in " + lang + ".");
    
//-------------------------------------------------------------------------------------------------------------------

//3. Create a program JS that does the following:
// Task 1
// --------
// Create a function called Area
// It should take two parameters: length and width
// It should return the area (length × width)

// OUTPUT  | AREA : 120

// Task 2
// -------
// Create a function called Result
// It should take five parameters (marks of 5 subjects)
// It should return total marks ( (Tamil + English + Maths + Science + SS)/500*100 )

// OUTPUT  | PERCENTAGE: 98%


function area(length, width){
    console.log("Area = " + length * width);
}
    area(20, 10);
    


function result(tamil, english, maths, science, socialScience){
    console.log("PERCENTAGE: ", (tamil + english + maths + science + socialScience)/500 * 100);
}
    result(75, 65, 50, 89, 60);















