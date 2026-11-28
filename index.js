//      1     //
x=window.prompt("enter your name")
y=window.prompt("enter your adge")
z=2026-y
console.log("Hello "+ x +"!"+" You are "+y+" years old and you were born around "+z     );



//     2       //
var X = Number(window.prompt("enter your pounds"));

var Y = 47.22;
var Z = 54.35;
var N = 61.95;

console.log(
    X + " EGP = " +
    "$" + Math.round((X / Y) * 100) / 100 + " USD, " +
    "€" + (X / Z).toFixed(2) + " EUR, " +
    "£" + Math.round((X / N) * 100) / 100 + " GBP"
);
 

//        3      //

    var x=window.prompt("enter your number")
if(x%2==0)
    console.log(x+" is an even number");
    else{
        console.log(x+" is an odd  number");
        
    }



    //        4          //
    var x=window.prompt("enter your number")
if(x>=0 && x<=11)
    console.log("Good morning!");
else if(x>=12 && x<=17)
console.log("Good afternoon!");
else if(x>=18 && x<=23)
console.log("Good evening!");




//         5      //
var x = Number(window.prompt("Enter first grade"));
var y = Number(window.prompt("Enter second grade"));
var z = Number(window.prompt("Enter third grade"));

var total = x + y + z;

var percentage = (total / 300) * 100;

if (percentage >= 50) {
    console.log("Average: " + (percentage).toFixed(2)   + ", Status: Pass");
}
else {
    console.log("Average: " + (percentage).toFixed(2) + ", Status: Fail");
}




//          6          //

var num1 = Number(window.prompt("Enter num1"));
var num2 = Number(window.prompt("Enter num2"));
var operator = window.prompt("Enter operator");

var result;

if (operator == "+") {
    result = num1 + num2;
}
else if (operator == "-") {
    result = num1 - num2;
}
else if (operator == "*") {
    result = num1 * num2;
}
else if (operator == "/") {
    result = num1 / num2;
}
else {
    result = "Invalid operator";
}

console.log(num1 + " " + operator + " " + num2 + " = " + result);




//       7         //
var x = Number(window.prompt("Enter a number"));
var result = "";

for (var i = 1; i <= 10; i++) {
    result += x + " x " + i + " = " + (x * i) + "\n";
}

console.log(result);




//        8         //
varx=10

for(i=1;i<=10;i++){
   if(i%2==0)
    console.log(i);
    
}






//        9        //
var x=5
var y=1
for(var i=1;i<=5;i++){
    y=y*i
   
}
console.log(y);








//       10      //
var n = 1;

while (n * n <= 50) {
    n++;
}

console.log(+ n);







//        11          //
var num1 = Number(window.prompt("Enter first number"));
var num2 = Number(window.prompt("Enter second number"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);






//           12        //
var x = Number(window.prompt("Enter your age"));
var y = window.prompt("Have ticket?");

if (x >= 18 || y == "yes") {
    console.log("Access granted: true");
}
else {
    console.log("Access granted: false");
}





//         13            //
var a = Number(window.prompt("Enter number 1"));
var b = Number(window.prompt("Enter number 2"));
var c = Number(window.prompt("Enter number 3"));

if (a >= b && a >= c) {
    console.log("Largest number is: " + a);
}
else if (b >= a && b >= c) {
    console.log("Largest number is: " + b);
}
else {
    console.log("Largest number is: " + c);
}





//       14           //
   var x=Number(window.prompt("enter your hours"))
var y=Number(window.prompt("enter your price"))

var o=x-40
var total=40*y
var n=o*y*1.5
var m=x*y
if(x>=40)
    console.log("Regular: $"+total+", "+"Overtime: $"+n+", "+"Total: $"+ (total+n));
else{
    console.log("Regular: $"+m+", "+"Overtime: $0, "+"Total: $"+m);
    
}   





//          15           //
var weight = Number(window.prompt("Enter your weight"));
var height = Number(window.prompt("Enter your height"));
var bmi= weight/(height*height)
if(bmi>=18.5&&bmi<=25)
    console.log("BMI: "+bmi.toFixed(2)+" - Normal weight ");
    else if(bmi<18.5)
        console.log("BMI: "+bmi.toFixed(2)+" - Underweight ");
    else if(bmi>=25&&bmi<30)
        console.log("BMI: "+bmi.toFixed(2)+" - Overweight ");
    else{
        console.log("BMI: "+bmi.toFixed(2)+" - Obese ");
        
    }
        
        

    
//           16          //
var amount = Number(window.prompt("Enter purchase amount"));

var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log(
    "Subtotal: $" + amount +
    ", Tax: $" + tax +
    ", Discount: $" + discount +
    ", Final: $" + finalPrice
);




//          17         //
var operation = Number(window.prompt("Enter operation"));

if (operation == 1) {
    var currentBalance = Number(window.prompt("Enter current balance"));

    console.log("Your balance is: $" + currentBalance);
}

else if (operation == 2) {
    var amount = Number(window.prompt("Enter amount"));
    var currentBalance = Number(window.prompt("Enter current balance"));

    currentBalance = currentBalance - amount;

    console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
}

else if (operation == 3) {
    var amount = Number(window.prompt("Enter amount"));
    var currentBalance = Number(window.prompt("Enter current balance"));

    currentBalance = currentBalance + amount;

    console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
}

else {
    console.log("Invalid operation");
}




//           18          //
var result = "";

for (var i = 1; i <= 100; i++) {
    var output = i;

    if (i % 3 == 0 && i % 5 == 0) {
        output = "FizzBuzz";
    }
    else if (i % 3 == 0) {
        output = "Fizz";
    }
    else if (i % 5 == 0) {
        output = "Buzz";
    }

    result += output + (i < 100 ? " " : "");
}

console.log(result);




//         19         //
var rows = Number(window.prompt("Enter number of rows"));

var result = "";

for (var i = 1; i <= rows; i++) {
    for (var j = 1; j <= i; j++) {
        result += "*";
    }

    result += "\n";
}

console.log(result.trim());




//         20        //

var rows = Number(window.prompt("Enter number of rows"));

var result = "";

for (var i = 1; i <= rows; i++) {
    var line = "";

    for (var j = 1; j <= rows - i; j++) {
        line += " ";
    }

    for (var k = 1; k <= i; k++) {
        line += "*";
    }

    result += line;

    if (i < rows) {
        result += "\n";
    }
}

console.log(result);

  
  


    
    

