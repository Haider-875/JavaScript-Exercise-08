
// Chapter 38 To 42


// Q1.

// function power(a, b) {
//     var result = 1;
//     for (var i = 0; i < b; i++) {
//         result *= a;
//     }
//     return result;
// }

// console.log("2 raised to 3 is:", power(2, 3));


// Q2.


// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         return true;
//     } else {
//         return false;
//     }
// }

// var year = prompt("Enter a year:");
// year = parseInt(year);

// if (isLeapYear(year)) {
//     console.log(year + " is a leap year.");
// } else {
//     console.log(year + " is not a leap year.");
// }


// Q3.

// function semiPerimeter(a, b, c) {
//     return (a + b + c) / 2;
// }

// function triangleArea(a, b, c) {
//     var s = semiPerimeter(a, b, c);
//     var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
//     return area;
// }

// // Example usage
// var a = parseFloat(prompt("Enter side a:"));
// var b = parseFloat(prompt("Enter side b:"));
// var c = parseFloat(prompt("Enter side c:"));

// var area = triangleArea(a, b, c);
// console.log("Area of triangle is:", area);


// Q4.

// function calculateAverage(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function calculatePercentage(m1, m2, m3, totalMarks) {
//     var obtained = m1 + m2 + m3;
//     return (obtained / (3 * totalMarks)) * 100;
// }

// function mainFunction() {
//     var m1 = parseFloat(prompt("Enter marks for subject 1:"));
//     var m2 = parseFloat(prompt("Enter marks for subject 2:"));
//     var m3 = parseFloat(prompt("Enter marks for subject 3:"));

//     var average = calculateAverage(m1, m2, m3);
//     var percentage = calculatePercentage(m1, m2, m3, 100);

//     console.log("Average Marks:", average.toFixed(2));
//     console.log("Percentage:", percentage.toFixed(2) + "%");
// }

// mainFunction();


// Q5.

// function customIndexOf(str, char) {
//     for (var i = 0; i < str.length; i++) {
//         if (str[i] === char) {
//             return i;
//         }
//     }
//     return -1; // If not found
// }

// // Example usage
// console.log(customIndexOf("hello", "e")); // Output: 1
// console.log(customIndexOf("world", "z")); // Output: -1

// Q6.


// function removeVowels(sentence) {
//     return sentence.replace(/[aeiouAEIOU]/g, '');
// }


// var input = prompt("Enter a sentence (max 25 chars):");
// if (input.length <= 25) {
//     console.log("Without vowels:", removeVowels(input));
// } else {
//     console.log("Sentence too long!");
// }


// Q7.

// function countSuccessiveVowels(sentence) {
//     var count = 0;
//     const vowels = "aeiouAEIOU";

//     for (var i = 0; i < sentence.length - 1; i++) {
//         switch (true) {
//             case vowels.includes(sentence[i]) && vowels.includes(sentence[i + 1]):
//                 count++;
//                 break;
//         }
//     }

//     return count;
// }


// var line = prompt("Enter a line of text:");
// console.log("Number of successive vowels:", countSuccessiveVowels(line));


// Q8.

// function toMeters(km) {
//     return km * 1000;
// }

// function toFeet(km) {
//     return km * 3280.84;
// }

// function toInches(km) {
//     return km * 39370.1;
// }

// function toCentimeters(km) {
//     return km * 100000;
// }

// function mainConvertDistance() {
//     var km = parseFloat(prompt("Enter distance between two cities in kilometers:"));
//     console.log("Distance in meters:", toMeters(km));
//     console.log("Distance in feet:", toFeet(km));
//     console.log("Distance in inches:", toInches(km));
//     console.log("Distance in centimeters:", toCentimeters(km));
// }

// mainConvertDistance();


// Q9.

// function calculateOvertime(hoursWorked) {
//     const overtimeRate = 12;
//     const standardHours = 40;

//     if (hoursWorked > standardHours) {
//         var overtimeHours = Math.floor(hoursWorked - standardHours);
//         return overtimeHours * overtimeRate;
//     } else {
//         return 0;
//     }
// }

// var hours = parseFloat(prompt("Enter number of hours worked:"));
// var pay = calculateOvertime(hours);
// console.log("Overtime Pay is: Rs.", pay);


// Q10.

// function calculateNotes(amount) {
//     var hundreds = Math.floor(amount / 100);
//     amount %= 100;

//     var fifties = Math.floor(amount / 50);
//     amount %= 50;

//     var tens = Math.floor(amount / 10);
//     amount %= 10;

//     console.log(`You will have ${hundreds} hundred notes, ${fifties} fifty notes, ${tens} ten notes.`);
// }

// var withdrawAmount = parseInt(prompt("Enter amount to withdraw:"));
// calculateNotes(withdrawAmount);


// Chapter 43 To 48


// Q.



