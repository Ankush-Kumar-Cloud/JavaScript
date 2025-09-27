// let a = 10;
// let b = 5;
// console.log(a++);
// console.log(a)
// console.log(++a);

// let age =12;
// if (age >= 18){
//     console.log("you can vote");
//     console.log("you can drive")
// }
// if (age <= 18){
//     console.log("you can't vote")
// }

// console.log("after my if statement")


// let name = "Arati";

// if (name == "Arati"){
//     console.log(`your name is ${name}`)
// } 


// let color = "red";

// if (color === "green"){
//     console.log("go! : light color is green");
// }
// if (color === "yellow"){
//     console.log("Slow down! : light color is yellow")
// }
// if (color === "red"){
//     console.log("Stop! : light color is red")
// }


// let marks = 80;

// if (marks >= 80){
//     console.log("A+");
// } else if(marks >=60 & marks <=80){
//     console.log("A")
// }


// let color = "green";

// if (color === "red"){
//     console.log("stop!");
// } else if (color === "green"){
//     console.log("you can go!");
// } else if (color === "yellow"){
//     console.log("sloq down!")
// } else{
//     console.log("trafic line is broken")
// }

// practice questions
// let popconSize = "xl";

// if (popconSize === "xl"){
//     console.log("Price is 250");
// }
// else if (popconSize === "L"){
//     console.log("price is 200");
// }
// else if (popconSize === "M"){
//     console.log("price is 100");
// }
// else {
//     console.log("Price is 50");
// }


// nested if

// let marks = 80;
// if (marks >= 45){
//     if (marks >=80 ){
//         console.log("o");
//     } else {
//         console.log("A")
//     }

// } else {
//     console.log("better luck next time")
// }


// Logical Operator

// let marks = 70;
// if (marks > 80 || marks == 80 ){
//     console.log("Topper")
// } else if (marks > 45 && marks < 80){
//     console.log("Division is 2nd")

// }

// Prcatice Questions
// A "Good Sstring" is a string starts with the letter 'a' & has a length >3. Write Program to find if a string is good or not

// let string = "Apple";

// if (((string[0]=="a") || string[0] == "A") && (string.length > 3)){
//     console.log("String is good")
// } else {
//     console.log("String is not Good")
// }

// let num = 12;

// if ((num%3 == 0) && ((num+1 ==15) || num-1 == 11)) {
//     console.log("safe");

// }else {
//     console.log("Unsafe")
// }



// truly & falsy

// let num = -10;

// if (num){
//     console.log("num is not 0");
// }else  {
//     console.log("num is zero");
// }

// switch statement

// let color = "black";
// switch (color){
//     case "red":
//         console.log("stop!");
//         break;
//     case "green":
//         console.log("go!");
//         break;

//     case "yelloq":
//         console.log("go! slow");
//         break;

//     default:
//         console.log("Light is broken")

// }

// practice Question

// let date = 5

// switch(date){
//     case 1:
//     console.log("Monday");
//     break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//     console.log("Wednesday");
//     break;
//     case 4:
//         console.log("Thruesday");
//     case 5:
//     console.log("Friday");
//     break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//     console.log("Sunday");
//     break;
//     default:
//         console.log("No date");
// }        

// Alert and Prompt

// Alert:- Alert displays an alert message on the page.

// alert("somthing is wrong");
// console.log("this is a simple log");
// console.error("this is an error msg");
// console.warn("this is warn");

//Prompt displays a dialog box that asks user for some input

// let roll = prompt("Please enter your roll no.");
// console.log(roll)

// let firstName = prompt("Enter your first name");
// let lastName = prompt("Enter your last name");
// let msg = "Welcome : "+ firstName + " "+lastName + ":";
// alert(msg);


// Practice Questions
//  Q1 Create a number variable num with some value
// Now, print "good" if the number is divisible by 10 and print "bad" if it is not.

// let num = 54;

// if (num%10==0){
//     console.log("Good");
// }
// else {
//     console.log("Bad")
// }



// Q2 Take the user's name & age as input using prompts.
// Then return back the following statement to the user an alert(by submitituting their name and age):
// name is age years old.

// let name = prompt("Enter your name :");
// let age = prompt("Enter your age :");
// console.log(name+" "+age+" years old")
// alert(name+age)

// Q3 Write a switch to print the months in a quarter.


// let Quarter = 7;

// switch(Quarter){
//     case  1:
//         console.log("January", "February", "March");
//         break;
//     case 2:
//         console.log("April", "May", "June");
//         break;
//     case 3:
//         console.log("july", "August", "September");

//     case 4:
//         console.log("October", "November", "December");
//         break;

//     default:
//         console.log("No months");

//}

// Q4
// let string = "Apples";

// if (((string[0] == "A") || (string[0]="a")) && (string.length > 5)){
//     console.log("golden string");
// } else {
//     console.log("string is note goldem")
// }

// write the program to find the largest numbers
// let a = 5;
// let b = 8;
// let c = 8;

// if (a>b && a>c){
//     console.log(`${a} is tje largest number`);

// } else if (b>a && b>c) {
//     console.log(`${b} is the largest number`);
// }else {
//     console.log(`${c} is the largest number`);
// }

// number is taken as

// let num1 = "342";
// let num2 = "34542";

// if (num1[num1.length - 1] == 2 && num2[num2.length - 1] == 2){
//     console.log("Both numbers are same");
// } else{
//     console.log("number don't have the same last digit");
// }


// let num1 = 342;
// let num2 = 342;

// if (num1%10 == 2 && num2%10 == 2){
//     console.log("Both numbers are same");
// } else{
//     console.log("number don't have the same last digit");
// }



// let password = prompt("set your password");
// let newPassword = password.trim();

// console.log(newPassword);


// toUpperCase & tolowerCase
// let name  = "Anpna college";
// console.log(name.toLowerCase());



// indexof
// let str = "ilovecoding";

// console.log(str.indexOf("love"));
// console.log(str.indexOf("o"));
// console.log(str.indexOf("j"))


// method chaining
// let name = "Ankush    ";

// let newName = name.trim().toUpperCase();

// console.log(newName);

//slice
// let msg = "helloAnkush";
// console.log(msg.slice(0,3));
// console.log(msg.slice(5));
// console.log(msg.slice(-3));


//replace

// let msg = "ankush";
// console.log(msg.replace("ush","it"))


//repeat

// let msg = "ankush";
// let newName = msg.repeat(5).replace("ankush", "ankit");  
// console.log(newName);


// practice

// Q1

// let msg = "help!";
// console.log(msg.trim().toLocaleUpperCase())

// Q2

// let str = "Apna College";
// console.log(str.slice(4,9));
// console.log(str.indexOf("na"));


// let newStr = str.indexOf(5);
// console.log(newStr.replace("l","t"));

// let student = ["Aarti","Anuska","Aditya","Ankush","Anjali","Arayan","Anshik"];
// console.log(student)


// Array

// let months = ["january", "Feburary", "March", "April"];
// months.push("May");

// console.log(months);

// months.pop();

// console.log(months);

// months.unshift("Start");

// console.log(months);

// let blocked = months.shift();

// console.log(months);

// console.log(blocked);

// practice 

//Q for the given start of an array, change it to final form using method.

// let array = ['january', 'July', 'March', 'August'];

// array.shift();

// array.shift()
// console.log(array);

// array.unshift("july");
// array.unshift("june")

// console.log(array);

// console.log(array.indexOf("August"));
// console.log(array.includes("March"))

// Concat

// let primary = ["red", "yellow", "blue"];
// let secondry = ['orange', 'green', 'black'];

// let newArray = primary.concat(secondry);

// console.log(newArray);

// console.log(primary.reverse());

// console.log(primary);

// Array slicing

// let cars = ["audi","xuv","maruti","scorpio"];
// console.log(cars.slice(2,4));
// console.log(cars.slice(-2));

//splice()
// let cars = ["audi","xuv","maruti","scorpio"];
// cars.splice(1,0,"fortunor")
// console.log(cars);

//sort()
// let cars = ["audi","xuv","maruti","scorpio"];
// cars.sort();
// console.log(cars);

//practice Q
// for the given start state of an array, change it to final form using SecurityPolicyViolationEvent;

// let months = ['january',"july",'march','august'];
// months.splice(0,1);
// months.splice(1,0,'june');
// console.log(months);

//return the index of the "javaScript" from the given array, if it was reverse;

// let language = ['c','c++','html','javaScript', 'python', 'java', 'c#', 'sql'];
// console.log(language.reverse().indexOf("javaScript"));

//Array References

// let arr = ['a','b'];
// let arrCopy = arr;
// console.log(arrCopy == arr);

// arrCopy.push("d");
// console.log(arrCopy);

// console.log(arrCopy == arr);

// let arr = [[1,2],[3,4],[5.6],[8,6]];

// console.log(arr[0][0]);

// practtice 

// let arr = [['x','null','o'],['null','x','null'],['o','null','x']];

// arr[2][1] = "Ankush";

// console.log(arr);


// Part 3
//Practice Questions

// Q1
// Write a javaScript program to get the first n elements of an array.[n can be any positive number].
// for example: for array[7,9,0,-2] and n = 3
// print[7,9,0]

// let arr = [7,9,0,-2];

// let n = 3;

// let ans = arr.slice(0,n);

// console.log(ans);



// Write a javaScript program to get the first n elements of an array.[n can be any positive number].
// for example: for array[7,9,0,-2] and n = 3
// print[9,0,-2]

// Q2

// let arr = [7,9,0,-2];

// let n = 3;

// let ans = arr.slice(arr.length - n);

// console.log(ans);

// Q3 

// Write a javaScript program to check whether a string is blank or not .

// let string = prompt("Enter your string");

// if (string.length== 0) {

//     console.log("String is Empty")

// } 

// else{
//     console.log("String is not Empty");
// }


// Q4
// Write a javaScript program to test wheter the charecterr at the given(charecter) index is lower case.

// let str = "AnpnaCollegE";

// let idx = 3;

// if (str[idx] == str[idx].toLowerCase()){
//     console.log("Charracter is lowercase");
// } else{
//     console.log("character is not lowercase")
// }

// Q5

// Write a javaScript program to stim leading and traling spaces from a String;

// let str = prompt("Please enteer a string");
// console.log(`original string = ${str}`);

// console.log(`string without space = ${str.trim()}`);

// Q6
// Write a javaSscript program to check if an element exists in an array or not.

// let arr = ['ankush', 5, 9.70,"raman"];

// let element = "ankush";

// if (arr.indexOf[element] != -1){
//     console.log("Element is exist in array")
// } else {
//     console.log("element is not exist in array")
// }

// for loop

// for (let i = 1; i<=5; i++){
//     console.log(i);
// }

// for(let i = 10; i>=1; i--){
//     console.log(i);
// }

// for (let i = 1; i<=15; i = i+2){
//     console.log(i)
// }


// for(let i = 0; i<=10; i = i+2){
//     console.log(`${i}`)
// }

// for (let i = 10; i>=0; i =i-2){
//     console.log(i)
// }

// for (i = 5; i<=50; i = i+5){
//     console.log(i)
// }   

// let n = prompt("Enter your number");
// n = parseInt(n);
// for (i=n; i<=n*10; i = i+n){
//     console.log(i);
// }

// for (i = 1; i<=5; i = i+1){
//     console.log(`loop is run `)
//     for(j = 1; j<=5; j++){
//         console.log(j);
//     }
// }

// while loop

// let i = 5;
// while(i>=1){

//     console.log(i);
//     i--; 

// }


//While loop

// const favMovie = "avatar";

// let guess = prompt("Guess my favorite movie");

// while((guess != favMovie) && (guess != "quit")){
//     guess = prompt("wrong guess. Please try again");


// } if (guess == favMovie){
//     console.log("Cngrats");
// } else{
//     console.log("Quit")
// }


//break;

// const favMovie = "avatar";

// let guess = prompt("Guess my favorite movie");

// while(guess != favMovie){
//     if (guess = "Quit"){
//         console.log("Quit");
//         break;
//     }


//     guess = prompt("wrong guess. Please try again");


// } if (guess == favMovie){
//     console.log("Cngrats");
// }

// let i = 1;
// while(i<5){
//     if (i == 3)
//         break;
//     console.log(i);
//     i++;
// }


// loop with array


// let fruits = ["mango", "apple", "orange", "papaya"];
// fruits.push("pinapple")
// for (i = 0; i<=fruits.length; i++){
//     console.log(i,fruits[i]);
// }

// let fruits = ["mango", "apple", "orange", "papaya"];
// fruits.push("pinapple")
// for (i = fruits.length-1; i>=0; i--){
//     console.log(i,fruits[i]);
// }

// loop in nested array

// let heroes = [
//     ["sharukh","Pankaj","irfan"],
//     ["akshay","manoj","nawaz","Binod"]
// ];

// for(i=0; i<=heroes.length-1; i++){
//     console.log(i,heroes[i],heroes[i].length)
//     for(j = 0; j<=heroes[i].length-1; j++){
//         console.log(`j = ${j}, ${heroes[i][j]}`)
//     }
// }


// let student =  [ ["aman", 95],  ["sharma", 98],["Amrita",, 99]];
// for (let i = 0; i<student.length; i++){
//     console.log(`student information #${i+1}`)
//     for(j = 0; j<student[i].length; j++){
//       console.log(student[i][j]); 
//     }
// }



// let marks = [[98,88],90,[65,65,89,[78,67]]];

// for (let i = 0; i < marks.length; i++) {
//     if (marks[i].length !== undefined) {       
//         for (let j = 0; j < marks[i].length; j++) {
//             if (marks[i][j].length !== undefined) {   array
//                 for (let k = 0; k < marks[i][j].length; k++) {
//                     console.log(marks[i][j][k]);   
//                 }
//             } else {
//                 console.log(marks[i][j]);         
//             }
//         }
//     } else {
//         console.log(marks[i]);                  
//     }
// }


// let char = [[98,88],90,[65,65,89,[78,83,[34,67]]]];

// for (i = 0; i < char.length; i++){
//     if (char[i] !== undefined){

//         for(j = 0; j < char[i].length; j++){
//             if (char[i][j] !== undefined){

//                 for(k = 0; k < char[i][j].length; k++){
//                     if (char[i][j][k] !== undefined){

//                         for (l = 0; l < char[i][j][k].length; l++){
//                             console.log(char[i][j][k][l])
//                         }

//                     }else{
//                         console.log(char[i][j][k])
//                     }
//                 }

//             }else{
//                 console.log(char[i][j])
//             }
//         }

//     }else{
//         console.log(char[i]);
//     }
// }


// for of loop

// let fruits =  ["mango", "apple", "banana", "orange", "litchi"];

// for (fruit of fruits){
//     console.log(fruit);

// }

// for (char of "Ankush"){

//     console.log(char)

// }

// let fruits =  [["mango", "apple"], ["banana", "orange"], ["litchi","pine apple"]];

// for (fruit of fruits){
//     for ( sub of fruit){
//         console.log(sub);
//     }

// }


// to do app

// let todo = [];
// let req = prompt("Please enter your request");

// while(true){
//     if (req == "quit"){
//         console.log("quitiing app");
//         break;

//     } else if (req == "list"){
//         console.log("___________")
//         for (i = 0; i<= todo.length-1; i++){
//             console.log(i,todo[i])
//         }
//         console.log("____________")

//     } else if (req == "add"){
//         let task = prompt("please enter the task you want to add");
//         todo.push(task);
//         console.log("task added");

//     } else if (req == "delete"){
//         let idx = prompt("please enter the task index");
//         todo.splice(idx, 1);
//         console.log("task deleted");

//     } else {
//         console.log("wrong request")
//     }

//      req = prompt("Please enter your request");
// }



// practice Questions

//Q1
// Write a JS program to delete all occurrences of element 'num' in a given array.
// Example: if arr = [1,2,3,4,5,6,2] & num = 2
// Reult should be arr=[1,2,3,4,5,6,3]

// let arr = [1,2,3,4,5,6,2];
// let num = 2;

// for (i = 0; i<=arr.length; i++){
//     if (arr[i] == num){
//         arr.splice(i, 1);
//     }

// }
// console.log(arr);

//Q2.
// write a JS program to find the no. of digits in a number.
// Exaple: if number = 287152, count = 6

// let num = 1123456;

// ;

// let copy = Number;

// while(copy > 0){
//     count++;
//     copy = Math.floor(copy/10)

// }
// console.log(count);



// function countDigits(number) {
//   // Convert the number to its absolute value and then to a string
//   let numStr = Math.abs(number).toString();

//   // Remove any decimal point if it's a float
//   numStr = numStr.replace('.', '');

//   // Return the length of the string (number of digits)
//   return numStr.length;
// }

// // Example usage:
// let number = 287152;
// let digitCount = countDigits(number);
// console.log(`Number of digits in ${number} is: ${digitCount}`);



// Objects Literals

// const student = {
//     name: "Ankush",
//     age: 21,
//     marks: 87,
//     city: "Motihari"

// }
// console.log(student);

// const post = {
//     username: "@ankushkumar",
//     content: "this is my #firstPost",
//     likes: 150,
//     repost: 10,
//     tags: ["@raijifacts", "@raijitech"]

// }

// const student = {
//     name: "ankush",
//     city: "motihari",
//     marks: 98,
//     surname: "yadav"
// }

// student.name = "mumbai";

// student["marks"] = "A"

// console.log(student);

// nested objects literals

// const classroom = {
//     Ankush: {
//         city: "mumbai",
//         grade: "A+"
//     },
//     Aditya: {
//         city: "Delhi",
//         grade: "A"
//     },
//     Aanjali:{
//         city: "bangloro",
//         grade: "B"
//     }
// }

// classroom.Ankush.city = "Bihar";

// delete classroom.Aanjali.city;
// console.log(classroom);

// array of objects

// const classroom = [
//     {
//         name: "ankush",
//         grade: "A+",
//         city: "bihar"
//     },
//     {
//         name: "ankush",
//         grade: "A+",
//         city: "bihar"
//     },
//     {
//         name: "ankush",
//         grade: "A+",
//         city: "bihar"
//     }
// ];

// classroom[0].name = "Yadav";

// console.log(classroom);


// let step1 = Math.random();

// let step2 = step1*10;

// let step3 = Math.floor(step2);

// console.log(step3);


// practice Q1

// create a random numner between 1 to 100

// let num =Math.floor(Math.random() * 100) + 1;

// console.log(num);

// Q2
// Create a random number between 1 to 5

// let num =Math.floor(Math.random() * 5) + 1;

// console.log(num);


// Part 5
// Practice Questions

// Q1

// Create a program tha generates a random number representing a dice roll

// let dice = Math.floor(Math.random() * 6) +1;

// console.log(dice);


// Q2

// Create an object representing a car that stores the following properties for the car: name, color, and print the car name

// let car = {
//     name: "BMW",
//     model: 2020,
//     color: "black"

// }

// console.log(car.name);

// Qs3. Create an object Person with their name, age and city.
// Edit their city’s original value to change it to “New York”.
// Add a new property country and set it to the United States.

// let Person = {
//     name: "Ankush",
//     age: 21,
//     city: "Bihar",

// }
// Person.country = "United State";
// Person.city = "New Yourk";

// console.log(Person);


// Function: function is a block of code

// function printName (){
//     console.log("Ankush")

// }

// printName();
// printName();
// printName();
// printName();


// function isOdd(){
//     let n = 8;
//     if (n%2 != 0){
//         console.log(`${n} is odd number`)
//     }
//     else{
//         console.log("this is Event number")
//     }
// }

// isOdd();

// Practice

// Create a function to roll a dice & always display the value of the dice(1 to 6)

// function rollDice(){
//     let rand = Math.floor(Math.random() * 6) +1;
//     console.log(rand);

// }
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();
// rollDice();

// Function with an argument

// function printInfo(Name, Age){
//     console.log(`${Name}'s age is ${Age}`);
// }

// printInfo("shradha", 27);



// function sum(a,b){
//     console.log(a+b);  
// }

// sum(1,5);
// sum(5,7);
// sum(8,9);

// practice Q
// function avg(num1,num2,num3){
//     let Aver = (num1+num2+num3)/3;
//     console.log(Aver);
// }

// avg(5,6,6);

// Practice q

// function calTable(n){
//     for(i=1; i<=10; i++){
//         console.log(`${n}*${i}=${i*n}`);
//     }
// }

// calTable(5);

// other method 

// function calTable(n){
//     for (i = n; i<=n*10; i+=n){
//         console.log(i);

//     }
// }

// calTable(6);


// function sUm(a,b){
//     return a+b;
// }

// console.log(sUm(sUm(5,7),9));

// Practice Q 

// Create a Function that returns the sum of numbers from 1 to navigator. 

// function calSum(n){
//     let sum = 0;

//     for (i = 0; i<= n; i++){
//         sum = sum + i;
//     }
//     return sum;
// }

// Practice Q 

// create a function to concatinate the string 

// let str = ["Hi", "My", "Name", "is", "Ankush", "!"];

// function concat(str){
//     let result = "";
//     for (let i = 0; i < str.length; i++){
//         result += str[i];
//     }

//     console.log(result);
// }


// Scope 

// let sum = 54; // global Scope

// function calSum(a,b) {
//     let sum = a+b; //Functionn Scope
//     console.log(sum);
// }

// calSum(1,4);
// console.log(sum);

// let age = 21;

// if (age >= 18){  

//     let str = "Adult";
//     console.log(str);
// }

// function outerFunc(){
//     let x = 5;
//     let y = 6;

//     function innerFunc(){

//         let a = 10;
//         console.log(x);
//         console.log(y)
//     }
//     innerFunc();
// 

// Practice Q 

// let greet = "hello";

// function changeGreet(){
//     let greet = "namste";
//     console.log(greet);

//     function innerGreet(){
//         console.log(greet);
//     }
//     innerGreet();
// }

// console.log(greet);
// changeGreet();

// let name = "Ankush";

// let sum = function(a,b){
//     return a+b;
// }


// Higher order function

// function multipleGreet(func, count){
//     for(i = 1; i<=count; i++){
//         func();
//     }
// }

// let greet = function(){
//     console.log("hello");
// }

// multipleGreet(greet, 10000); 





// function oddEvenFactory(request) {
//     if(request == "odd"){
//         let odd = function(n){
//             console.log(!(n%2 == 0));




//         } 

//         return odd;

//     }

//     else if (request == "even"){

//         let even = function(n){
//             console.log(n%2==0);


//         }
//         return even;

//     }

//     else{
//         console.log("wrong request")
//     }
// }

// let request = "odd"; //even


// Method 

// const calculator = {
//     add: function(a,b){
//         return a+b;

//     },
//     sub: function(a,b){
//         return a-b;

//     },
//     mul: function(a,b){
//         return a * b;
//     }


// };

// const calculator = {
//     add(a,b){
//         return a+b;

//     },
//     sub(a,b){
//         return a-b;

//     },
//     mul: function(a,b){
//         return a * b;
//     }

// };


// Part 6

// Practice Questions
// Qs1. Write a JavaScript function that returns array elements larger than a number

// let arr = [4,5,6,7,5,4,8,97,6];

// let num = 5;

// function getElement(arr,num){
//     for (i = 0; i<=arr.length; i++){
//         if (arr[i]>num){
//             console.log(arr[i]);
//         }
//     }


// }

// getElement(arr,num);

// Qs2. Write a JavaScript function to extract unique characters from a string.
// Example: str = “abcdabcdefgggh” ans = “abcdefgh”


// let str = "abcdcvscd";

// function getUnique(str) {

//     let ans = ""; 

//     for (i = 0; i < str.length; i++) {
//         if (ans.indexOf(str[i]) === -1) {
//             ans += str[i];

//             console.log(str[i])
//         }


//     }

//     return ans;
// }

// let result = getUnique(str);

// console.log(result);


// Qs4. Write a JavaScript function to count the number of vowels in a String
// argument.


// let str = "ankuusuouiush";

// function countVowels(str){

//     let count = 0;

//     for(i = 0; i < str.length; i++){
//         if (
//             str.charAt(i) == "a" ||
//             str.charAt(i) == "e" ||
//             str.charAt(i) == "i" ||
//             str.charAt(i) == "o" ||
//             str.charAt(i) == "u" 
//         )
            
            
//             {

//             count++;
//         }
//     }

//     return count;
// }


// This keyword 

// const student = {
//     name: "Ankush",
//     math: 87,
//     science: 83,
//     ss: 90,
//     getAvg(){
//         console.log(this);
//         console.log((this.math+this.science+this.ss)/3);
//     }

// }


// function getAvg(){
//     console.log(this);
// }


// Try and Catch 

// console.log("Ankush");
// console.log("marks 48");

// try{
// console.log(a)
// } catch(err){
//     console.log(err)
// }

// console.log("ankushkumary77@gamil.com");



// Arrow Function

// const sum = (a, b) =>{
//     console.log(a + b);
// };

// const cube = (n) => {
//     console.group(n*n*n);

// }

// const pow = (a,b) => {
//     console.log(a**b);

// }

// const Hello = () =>{
//     console.log("hello ankush")
// }


// implicit return 

// const add = (x,y) =>(
//     x+y
// );


// const add = (x,y) => x+y;


// set time out

// console.log("Hi There!");

// setTimeout( () => {
//     console.log("Apna college")
// }, 5000);

// console.log("welcome to");


// setInterval

// let id = setInterval(() => {
//     console.log("Hii")
// },2000);

// console.log(id);

// let id2 = setInterval(() => {
//     console.log("Raiji Facts")
// },3000);



// Array method // forEach

// let arr = [1,2,3,4,5];

// let print = function(el){
//     console.log(el)
// }

// arr.forEach(print);


// let arr = [1,2,3,4,5,6];

// arr.forEach(function(el) {

//     console.log(el)
    
// });



// arr.forEach((el) => {

//     console.log(el);
    
// });

// let arr = [
//     {
//         name: "Ankush",
//         marks: 89
//     },{
//         name: "Aaditya",
//         marks: 90,
//     },{
//         name: "Arti",
//         marks: 92
//     }
// ];

// arr.forEach((student) => {
//     console.log(student)
// });



//Map function

// let num = [1,2,3,4];

// let double = num.map((el)=> {
//     return el*2;
// });



// let arr = [
//     {
//         name: "Ankush",
//         marks: 89
//     },{
//         name: "Aaditya",
//         marks: 90,
//     },{
//         name: "Arti",
//         marks: 92
//     }
// ];

// let gpa =  arr.map((student) => {
//     return student.marks/10;
// });


// Filter Function

// let num =  [4,2,3,4,5,6,7,8,9,10];

// let ans = num.filter((el) => {
//     return num % 2 == 0;
// });


// let arr = [2,4,6,8];

// console.log(arr.every((el) => el%2 == 0));



// Maximum in array
// let arr = [1,2,3,4,5,6,7];

// let max = -1;

// for (i = 0; i<arr.length; i++){
//     if(max < arr[i]){

//         max = arr[i];

//     }

// }

// console.log(max);


// let arr = [1,2,3,4,5,6,4,7,9];

// let max = arr.reduce((max, el) =>{
//     if(max < el){
//         return el;
//     }else {
//         return max;
//     }
// });

// console.log(max);

// let num = [1,2,3,4,5,6,7,8];

// let finalValue = num.reduce((res, el) => {
//     console.log(res);
//     return res+el});

// console.log(finalValue);


// practice

// check if all numbers in our array are multioples of 10 or not 

// let arr = [10, 20, 30, 40, 50, 60];

// let ans = arr.every((el) => {
//     return el % 10 === 0; // must return a boolean
// });

// console.log(ans); // true


// let ar = [10, 20, 30, 40, 50, 60];

// let res = arr.every((el)=> el%10 == 0);

// console.log(ans);




// function getMin(ar){

//     let min = ar.reduce((min, el)=>{
//         if (min<el){
//             return min;
            
//         }else{
//             return el;
//         }

//     });

// console.log(min);

// }

// defuilt parameter

// function sum(a, b=4){
//     return a+b;
// }



// spread
// Expends an iteration into multiple values

// let arr = [1,2,3,4,5,6,7,8,8]
// console.log(Math.min(...arr));

// Spread ArrayLitterals

// let arr = [1,2,3,4,5,6,7,8,9];
// let newAray = [...arr];

// console.log(newAray);

// let char = [..."Hello"];

// console.log(char);

// let arr1 = [1,3,5,7];

// let arr2 = [0,2,4,6];

// let newArr = [...arr1, ...arr2];

// console.log(newArr);



// spread with objeect literals

// const data = {
//     email: "ankushkumay77@gmail.com",
//     password: "abcd",

// }

// const datacopy = {...data, id: 123};



// let arr = [1,2,3,4,5,6,7];

// const obj1 = {...arr};

// console.log(obj1);


// const str = "AnkushYadav";
// const newStr = {...str};

// console.log(newStr);





// Destructring

// let names = ["tony", "bruce", "peter", "steve", "abc", "xyz"];

// let winner = names[0];

// let runnerup = names[1];

// let secondRunnerup = names[2];

// let [winner, runnerup, secondRunnerup, ...other] =  names;


// Destructring with object literals

// const student = {
//     name: "Ankush",
//     age: 21,
//     city: "Pune",
//     marks: 78,
//     class: 10,
//     subject: ["Hindi","English","Math","Science"],
//     Username: "Ankush@345",
//     password: "abcd"
// };

// let {Username: user, password: pass, city: place = "Mumbai"} = student;



// Rest 
// function sum(...args){
//     for(let i = 0; i<args.length; i++){
//         console.log("You give us: ", args[i]);
//     }
// }

// function min(a,b,c,d){
//     console.log(argument.length);
// }


// function sum(...args){
//     return args.reduce((sum, el) => sum+el);
// }


// function min(msg, ...args){
//     console.log(msg);
//     return args.reduce((min, el) => {
//         if(min > el){
//             return el;
//         }else{
//             return min;
//         }
//     })
// }


// Part 8

// Practice Questions

// Qs1. Square and sum the array elements using the arrow function and then find the
// average of the array.

// let arr = [1,2,3,4,5,6,7,8];

// const Square = arr.map((arr) => arr  * arr);

// console.log(Square);


// let sum = Square.reduce((acc, cur) => acc + cur, 0);
// let avg = sum/arr.length;
// console.log(avg);


// Qs2. Create a new array using the map function whose each element is equal to the
// original element plus 5.

// let arr = [1,2,3,4,5];

// const newArr = arr.map((arr => arr+5));

// console.log(newArr);

// Qs3. Create a new array whose elements are in uppercase of words present in the
// original array.

// let str = ["Ankush", "Aditya", "Arayan", "Manish"];

// let newStr = str.map((str) => str.toUpperCase());

// console.log(newStr);

// Qs4. Write a function called doubleAndReturnArgs which accepts an array and a
// variable number of arguments. The function should return a new array with the original
// array values and all of the additional arguments doubled.

// function doubleAndReturnArgs(arr, ...args) {
//   const doubledArgs = args.map(arg => arg * 2);
//   return [...arr, ...doubledArgs];
// }

// console.log(doubleAndReturnArgs([1, 2, 3], 4, 5)); 
// // Output: [1, 2, 3, 8, 10]


// Visualizing the Call stack

// function One(){
//     return 1;
// }
// function Two(){
//     return One() + One();

// }

// function Three(){
//     return Two() + One();
// }

// Three();


// JS Single Thread 

// setTimeout(function(){
//     console.log("Hello.....");
// },2000);

// setTimeout(function(){
//     console.log("Apna College");
// },2000);

// console.log("Raiji Tech");


// Callback hell 

// let body = document.querySelector("body");


//     function changeColor(color, delay){
//         return new Promise((resolve, reject) =>{

//             setTimeout(() =>{
//                 body.style.color = color;
//                 resolve("color changed!");
//             }, delay); 
//         });
        

//     }

// changeColor("red",1000)
//     .then(()=> {
//         console.log("red color was completed")
//         return changeColor("green", 1000)
//     })
//     .then(()=> {
//         console.log("Green color was completed")
//         return changeColor("black", 2000)
//     })
//     .then(()=>{
//         console.log("Black color was completed")
//     })
    
    


// Promises

// function savetoDb(data, success, failure){
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;

//     if(internetSpeed > 4){
//         success();

//     }else{
//         failure();
//     }

// }

// savetoDb("Apna college",
//     () => {
//         console.log("Success : Your data was saved");    
    
//         savetoDb("Hello Ankush :",
//             ()=>{
//                 console.log("Success2 : ")
//                 savetoDb("How are you :", 
//                     () => {
//                         console.log("Success3")
//                     },
//                     () => {
//                         console.log("Failure3 :")
//                     }

//                 );
//             },
//             () =>{
//                 console.log("Failure2 :")
//             }
//         );
//     },

//     () => {
//         console.log("Failure : week connection, data was not saved");

//     }
// );



// Promises Then() and catch()

// function savetoDb(data, success, failure){

//     return new Promise((resolve, reject) => {
        
//         let internetSpeed = Math.floor(Math.random() * 10) + 1;

//         if(internetSpeed > 4){
//             resolve("Success : data was saved");

//         }else{
//             reject("Failure : week connection");
//         }

//     });

// }

// savetoDb("Ankush")
//     .then((result)=>{
//         console.log("Data1: Saved");
//         console.log("Result of promise", result);
//         return savetoDb("Hello! Ankush");
//     })
//     .then((result)=>{
//         console.log("Data2 : Saved");
//         console.log("Result of promise", result)
//         return savetoDb(()=>{            
//     })
//     .then((result)=>{
//         console.log("Data3 : Saved");
//         console.log("Result of promises", result)
//     })
//     })
//     .catch((error) => {
//         console.log("Promise was rejected");
//         console.log("Error of promises : ", error)
//     });



// Event Bubblinng


// let div = document.querySelector("div");

// let ul = document.querySelector("ul");

// let lis = document.querySelectorAll("li");

// div.addEventListener("click", function(){
//     console.log("Div was clicked");
// })

// ul.addEventListener("click", function(event){
//     event.stopPropagation();
//     console.log("ul was clicked");
// })

// for(li of lis){
//     li.addEventListener("click", function(event){
//         event.stopPropagation();
//         console.log("li was clicked");
//     });
    
// }



// let btn = document.querySelector("button");

// let ul = document.querySelector("ul");

// let inp = document.querySelector("input");


// btn.addEventListener("click", function(){

//     let item = document.createElement("li");
//     item.innerText = inp.value;
//     let delbtn = document.createElement("button");
//     delbtn.innerText = "delete";
//     delbtn.classList.add("delete");
//     item.appendChild(delbtn);
//     ul.appendChild(item);
//     inp.value = "";
// });


// ul.addEventListener("click", function(event){
//     if (event.target.nodeName == "BUTTON"){
//         let listItem = event.target.parentElement;
//         listItem.remove();
//         console.log("deleted");
//     }
// });



//Async function : return promises


// async function greate(){
//     throw "404 page not found"
//     return "hello!";
// }

// greate()
// .then((result)=>{
//     console.log("promise was resolved");
//     console.log("result was : ", result)
// })

// .catch((err) =>{
//     console.log("Promise was rejected with error", err)
// })

// let demo = async () =>{
//     return 5;
// };


// function getNum(){
//     return new Promise((resolve, reject) =>{
//         setTimeout(()=>{
//             let num = Math.floor(Math.random() * 10) +1;
//             console.log(num);
//             resolve();
//         }, 1000);
//     });
// }

// async function demo(){
//     await getNum();
//     await getNum();
//     await getNum();

// }



// let jsonRes= '{"fact":"Despite imagery of cats happily drinking milk from saucers, studies indicate that cats are actually lactose intolerant and should avoid it entirely.","length":148}'

// let validRes= JSON.parse(jsonRes);

// console.log(validRes);

// let student = {
//     name : "shradha",
//     marks : 90,
// };

// let jsondata = JSON.stringify(student) 

// console.log(jsondata);


// let url = "https://catfact.ninja/fact";

// fetch(url)
// .then((res) =>{
//     return res.json();
// })
// .then((data) =>{
//     console.log("data1 : ",data.fact)
//     return fetch(url);
// })

// .then((res) =>{
//     return res.json();
// })

// .then((data2) =>{
//     console.log("data2 : ",data2.fact)
// })

// .catch((err) =>{
//     console.log("Error", err)
// })

  

// let url = "https://catfact.ninja/fact";



// async function getFact() {
//     try{
//         let res = await fetch(url);
//         let data = await res.json();
//         console.log(data.fact) 
//     }catch(e){
//         console.log("error", e)
//     }
// }
 


// prototype

// const Student = {
//     name: "Ankush",
//     printMarks(){
//         console.log("Marks is 87%")
//     }
// }

// const College1 = {
//     Fees: 10000
// }

// const College2 = {
//     Fees: 9000
// }

// const College3 = {
//     Fees: 8000
// }

// const College = {
//     Fees: 7000
// }


// College.__proto__ = Student;

// College1.__proto__ = Student;
// College2.__proto__ = Student;
// College3.__proto__ = Student;



// Classes & Objects

// class ToyotaCar{
//     start() {
//         console.log("start");
        
//     }

//     stop(){
//         console.log("stop");
//     }

//     setBrand(brand){
//         this.brandName = brand;
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.setBrand("Maruti");
// let lenux = new ToyotaCar();
// lenux.setBrand("lenux");



// Constructor 


class College {
    constructor(fees, floor){
        this.fees = fees;
        this.floor = floor;
    }
    Student(){
        console.log("Ankush")
    }

    Teacher(){
        console.log("Manoj Gupta Sir");
    }

    Dean(){
        console.log("Manoj Kapil Sir")
    }
}

const Subharti = new College(450000, 5);
console.log(Subharti);


// Inheritance

// class Parent {
//     hello(){
//         console.log("hello");
//     }


// }

// class Child extends Parent{
//     Relesion(){
//         console.log("Hindu");
//     }
// }

// let obj = new Child();



class Person {

    constructor(){
        console.log("Human");

    }
    eat(){
        console.log("Eat")
    }

    sleep(){
        console.log("Sleep")
    }

    work(){
        console.log("Do nothing")
    }
}

class Engineer extends Person {
    work(){
        console.log("Engineers can do anything")
    }
}
const Ankush = new Engineer();

