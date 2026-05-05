// 7th day : 01 - 05 - 2026 : By KutraleeswaranC
// ----------------------------------------------

// 1."playwright"  => get last 3 char

// 2."hi i am javascript"  => word count

// 3."chennai city center"  =>change "c" into "C" lower to upper case

// 4.Create an empty array

// 	push 10,20 and 30 into it
// 	use pop to remove the last element
// 	use unshift(5) to add 5 at the beginning
// 	use shift to remove the first element
// 	print the final array after each operation

// 5.reverse a string using method  let name="abinaya"   => "ayaniba"  => join

// 6.palindrome

// 	"moon" === "noom" ===> use if else

// 7."Apple" => string start as vowel



// 1."playwright"  => get last 3 char

function lastThreeChar(){

let testTool = "playwright";
let ans = testTool.slice(-3);

    console.log("last 3 char from playwright : " + ans);
    
}
lastThreeChar();


// 2."hi i am javascript"  => word count

function wordCount(){

    let word = "hi i am javascript";
        console.log("before word split : " + word);
        
    let count = word.split(" ").length;
        
        console.log("after split  word count : " + count);
}
wordCount();

// 3."chennai city center"  =>change "c" into "C" lower to upper case
function lowerToUpper(){

    let lowToUpper = "chennai city center";
}
lowerToUpper();


// 4.Create an empty array

function arraay(){

    let arr = [];
        console.log("Empty Array : " + arr);
        
    arr.push(10, 20, 30);                               // 	push 10,20 and 30 into it
        console.log("After push : " + arr);
        
    arr.pop()                                           // 	use pop to remove the last element
        console.log("After pop  : " + arr);

    arr.unshift(5);                                     // 	use unshift(5) to add 5 at the beginning
        console.log("After unshift  : " + arr);

    arr.shift();                                        // 	use shift to remove the first element
        console.log("After shift : " + arr);
    
    console.log("Final array after each operation : " + arr); // 	print the final array after each operation

}
arraay();

// 5.reverse a string using method  let name="abinaya"   => "ayaniba"  => join

 


