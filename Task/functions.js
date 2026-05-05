// Day-03 Functions :
// ------------------------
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