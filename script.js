// import java.util.Scanner;

// public class CityWelcome {
//     public static void main(String[] args) {
        
//         Scanner input = new Scanner(System.in);

//         System.out.print("Enter city name: ");
//         String city = input.nextLine();

//         if(city.equalsIgnoreCase("Karachi")) {
//             System.out.println("Welcome to city of lights");
//         }

//         
//     }
// }
// import java.util.Scanner;

// public class GenderGreeting {
//     public static void main(String[] args) {

//         Scanner input = new Scanner(System.in);

//         System.out.print("Enter your gender: ");
//         String gender = input.nextLine();

//         if (gender.equalsIgnoreCase("male")) {
//             System.out.println("Good Morning Sir");
//         }
//         else if (gender.equalsIgnoreCase("female")) {
//             System.out.println("Good Morning Ma’am");
//         }

//        
//     }
// }
// import java.util.Scanner;

// public class TrafficSignal {
//     public static void main(String[] args) {

//         Scanner input = new Scanner(System.in);

//         System.out.print("Enter signal color: ");
//         String color = input.nextLine();

//         if (color.equalsIgnoreCase("Red")) {
//             System.out.println("Must Stop");
//         }
//         else if (color.equalsIgnoreCase("Yellow")) {
//             System.out.println("Ready to move");
//         }
//         else if (color.equalsIgnoreCase("Green")) {
//             System.out.println("Move now");
//         }

//       
//     }
// }
// import java.util.Scanner;

// public class FuelCheck {
//     public static void main(String[] args) {

//         Scanner input = new Scanner(System.in);

//         System.out.print("Enter remaining fuel in litres: ");
//         double fuel = input.nextDouble();

//         if (fuel < 0.25) {
//             System.out.println("Please refill the fuel in your car");
//         }

        
//     }
// }
// var a = 4;

// if (++a === 5){
// alert("given condition for variable a is true");
// }
// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }
// var c = 12;

// if (c++ === 13){
// alert("condition 1 is true");
// }

// if (c === 13){
// alert("condition 2 is true");
// }

// if (++c < 14){
// alert("condition 3 is true");
// }

// if(c === 14){
// alert("condition 4 is true");
// }
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;

// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }
// if (true){
// alert("True");
// }

// if (false){
// alert("False");
// }
// var sub1 = +prompt("Enter marks of Subject 1:");
// var sub2 = +prompt("Enter marks of Subject 2:");
// var sub3 = +prompt("Enter marks of Subject 3:");
// var totalMarks = +prompt("Enter total marks:");

// var obtained = sub1 + sub2 + sub3;
// var percentage = (obtained / totalMarks) * 100;

// var grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// }
// else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// }
// else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// }
// else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("Total Marks: " + totalMarks + "<br>");
// document.write("Marks Obtained: " + obtained + "<br>");
// document.write("Percentage: " + percentage + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);
var secretNumber = 7;

var guess = +prompt("Guess the secret number (1 to 10)");

if (guess === secretNumber) {
    alert("Bingo! Correct answer");
}
else if (guess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}
var num = +prompt("Enter a number");

if (num % 3 === 0) {
    alert("The number is divisible by 3");
}
else {
    alert("The number is not divisible by 3");
}
var number = +prompt("Enter a number");

if (number % 2 === 0) {
    alert("The number is Even");
}
else {
    alert("The number is Odd");
}
var T = +prompt("Enter temperature");

if (T > 40) {
    alert("It is too hot outside.");
}
else if (T > 30) {
    alert("The Weather today is Normal.");
}
else if (T > 20) {
    alert("Today’s Weather is cool.");
}
else if (T > 10) {
    alert("OMG! Today’s weather is so Cool.");
}
var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");
var operation = prompt("Enter operation (+, -, *, /, %)");

var result;

if (operation === "+") {
    result = num1 + num2;
}
else if (operation === "-") {
    result = num1 - num2;
}
else if (operation === "*") {
    result = num1 * num2;
}
else if (operation === "/") {
    result = num1 / num2;
}
else if (operation === "%") {
    result = num1 % num2;
}

alert("Result: " + result);