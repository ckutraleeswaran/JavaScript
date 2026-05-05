//Day 03 Functions -- (25-04-2026)


//Functions

function functionName(){                //static function
    console.log("hello hii");
}

//calling the function
functionName();

//function declaration
function details(name, age, native) {   //static function

    console.log("My name is   : " + name);
    console.log("My age is    : " + age);
    console.log("My native is : " + native);
}   
    details("kutraleeswaran", 22, "kutralam" );      //arguments --> array like object

//function expression
let electronic = function (name, price) {
    console.log("hi i am " + name + "and  my cost is " + price);
}
    electronic("iphone18", 100000);

//arrow function
let movie = (movieName, ticketCost, snacks, petrol, parking) =>{
    console.log("hi i am going to watch " + movieName + "and my ticket cost is " + 
               (ticketCost + snacks + petrol + parking));
}
    movie("Avengers Doom's Day : ", 500, 200, 100, 50);

//immediately invoked function expression (IIFE)
//create and run the function at the same time

(function(){
    console.log("hi i am an IIFE function");
})
();


//function constructor
function Person(name, age) {
    this.name = name;
    this.age = age;
}

