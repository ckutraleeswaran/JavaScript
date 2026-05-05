
// 3.create a function and pass parameter for name,age,mark of(tamil,english,maths,science,ss)
// pass the name in lowercase and convert into upper
// find total and percentage of marks

// output
// Name: SHALINI
// Age: 15
// Total Mark : 453
// Percentage : 90%     totalmark/500*100  || totalmark/5
// Remark: very good

// if/else if/else

// 91-100(excellent)
// 71-90(very good)
// 51-70(good)
// 35-50(average)
// 34-fail


//Task : student Report : By KutraleeswaranC
function studentResult(name, age, mark, tamil, english, maths, science, ss){

    let upperCase = name.toUpperCase();
    let totalMark = (tamil + english + maths + science + ss);
    let percentage = ((totalMark / 500)*100);
    let remark;


    //BY using if else condition to find pass || fail
    if(percentage >=1 && percentage <=100){                         //To filter the input value within 1 to 100 only
    }
    if(percentage < 34){
        console.log(remark = "fail");
    }
    else if(percentage >= 35 && percentage <= 50){
        console.log("you get a " + percentage + (remark = "Average"));
    }
    else if(percentage >= 51 && percentage <= 70){
        console.log("you get a " + percentage + (remark = " Good"));
    }
    else if(percentage >=71 && percentage <= 90){
        console.log("you get a " + percentage + (remark = "Very Good"));
    }
    else if(percentage >= 91){
        console.log("you get a " + percentage + (remark = "Excellent"));
    }   
    else{
        console.log("please enter the valid input");
    }
        console.log("studentName    : " + name);
        console.log("afterUpperCase : " + upperCase);
        console.log("totalMark      : " + totalMark);
        console.log("percentage     : " + percentage + "%");
        console.log("studentRemark  : " + remark);
}
studentResult("shalini", 15, 90, 90, 95, 95, 95, 96);

// function studentResult(name, age, tamil, english, maths, science, ss){

//     let upperCase = name.toUpperCase();

//     let total = tamil + english + maths + science + ss;

//     let percentage = (total / 500) * 100;

//     let remark;

//     if (percentage >= 91) {
//         remark = "Excellent";
//     } else if (percentage >= 71) {
//         remark = "Very Good";
//     } else if (percentage >= 51) {
//         remark = "Good";
//     } else if (percentage >= 35) {
//         remark = "Average";
//     } else {
//         remark = "Fail";
//     }

//     console.log("Name: " + upperCase);
//     console.log("Age: " + age);
//     console.log("Total Mark: " + total);
//     console.log("Percentage: " + percentage + "%");
//     console.log("Remark: " + remark);
// }

// studentResult("shalini", 15, 15, 25, 5, 29, 9);