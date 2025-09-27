// document.body.childNodes[1].innerText = "abcd";




// let heading = document.getElementById("heading");
// console.dir(heading);

// let heading = document.getElementsByClassName("heading");

// console.dir(heading);

// let parahs = document.getElementsByTagName("p");
// console.dir(parahs);

// Queries selecter
// return first elements

// let elements = document.querySelector("p");
// console.dir(elements);


// querySelectorAll
// returns a NodeList
 
// let elements = document.querySelectorAll("p");

// console.dir(elements);

// on the bases of class 
// let firstEl = document.querySelectorAll(".heading");
// console.dir(firstEl);

// on the bases of id 

// let firstEl = document.querySelector("p");
// console.dir(firstEl);

// let children = document.querySelector("div").children;
// console.dir(children);


// let div = document.querySelector("div");

// console.dir(div);

// let heading = document.querySelector("h1");
// console.dir(heading);

// let heading = document.querySelector("h2");
// console.log(heading);

// let div = document.querySelectorAll(".div");
// console.dir(div);


// idx = 1
// for(div of div){
//     console.log(div.innerText = `inner box ${idx}`);
//     idx++;
// }


// let div = document.querySelector("div");
// console.log(div);

// let atr = div.getAttribute("id");
// console.log(atr);

// let name = div.getAttribute("name");
// console.log(name);


// let para = document.querySelector("p");
// console.log(para);

// console.log(para.getAttribute("class"));

// console.log(para.setAttribute("class", "newClass"))


// let div = document.querySelector("div")

// div.style.backgroundColor = "green";

// div.style.fontSize = "26px";

// div.style.textAlign = "center";

// div.innerText = "Yadav";


// let newBtn = document.createElement("button");

// console.log(newBtn);

// newBtn.innerText = "Click me";




// let div = document.querySelector("div");

// div.style.height = "250px";

// div.after(newBtn);

// let head = document.createElement("h1");

// head.innerHTML = "<i>Hi, I am heading<i/>";

// div.after(head);

// let para = document.querySelector("p");

// console.log(para);

// para.remove();


// Practice q 


// let newBtn = document.createElement("button");

// newBtn.innerText = "Click me!";

// newBtn.style.backgroundColor = "red";

// newBtn.style.color = "white";

// console.log(newBtn);

// let body = document.querySelector("body");

// body.prepend(newBtn);


// practice q 

// let para = document.querySelector("h1");


// console.log(para.getAttribute("class"));

// // para.setAttribute("class", "Myclass");

// // but this is wrong becouse its overlap

// para.classList.add("Myclass");


// Dom Events 

// let btn = document.querySelector("button");

// console.dir(btn);

// // btn.onclick = function(){
// //     alert("Button was clicked");
// // }

// // or 

// function clickMe(){
//     alert("button was clicked");
// };

// clickMe.onclick;


// onclick & onmouseentr 

// let btns = document.querySelectorAll("button");

// for(btn of btns){
//     btn.onclick = sayHello;
    
//     btn.onmouseenter = function(){
//         console.log("you entered a button");
//     }
// }

// function sayHello(){
//     alert("button was clicked")
// }

// function sayName(){
//     alert("Apna College");
// }

// let btns = document.querySelectorAll("button");

// for(btn of btns){

//     btn.addEventListener("click", sayHello);
//     btn.addEventListener("click", sayName);
//     btn.addEventListener("dblclick",saySomething);
// }

    
// function sayHello(){
//     alert("button was clicked")
// }

// function sayName(){
//     alert("Apna College");
// }

// function saySomething(){
//     let name = prompt("Enter yyour name");
//     console.log(name);
// }


// 


// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//     let h1 = document.querySelector("h1");
//     let randomColor = getRandomColor();
//     h1.innerText = randomColor;
//     console.log("Color generated")


//     let div = document.querySelector("div");
//     div.style.backgroundColor = randomColor;

//     let butto = document.querySelector("button");
// });

// function getRandomColor(){
//     let red = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);

//     let color = `rgb(${red}, ${green}, ${blue})`;
//     return color;
// }


// this 

// let btn = document.querySelector("button");
// btn.addEventListener("click", changeColor);

// let h1 = document.querySelector("h1");
// h1.addEventListener("click", changeColor);

// let h3 = document.querySelector("h3");
// h3.addEventListener("click", changeColor);

// let para = document.querySelector("p")
// para.addEventListener("click", changeColor)
    


// function changeColor(){
//     console.log(this);
//     this.style.backgroundColor  = "red";
// }


// let form = document.querySelector("form");

// form.addEventListener("submit", function submit(ev){
//     ev.preventDefault();
//     alert("form is submited")

// });


// let btn = document.querySelector("button");
// btn.addEventListener("click", function(event){
//     console.log(event)
//     console.log("button clicked")
// })


// kebord event 

// let input = document.querySelector("input");
// input.addEventListener("keydown", function (event){
//     console.log(event.code); // ArroUp(U), ArroDn(D), Arroleft(L), ArroRight(R)
//     if(event.code == "KeyU"){
//         console.log("Character moves forward")
//     }else if(event.code == "KeyD"){
//         console.log("Character moves backward")
//     }else if(event.code == "KeyL"){
//         console.log("Character moves lef")
//     }else if(event.code == "KeyR"){
//         console.log("Character moves right")
//     }
    
// });


// let input = document.querySelector("input");

// input.addEventListener("keyup", function  (){
//     console.log("key relesed");
// });

let form = document.querySelector("form");

form.addEventListener("submit", function(event){
    event.preventDefault();

    let user = document.querySelector("#user");
    let pass = document.querySelector("#pass");

    console.log(user.value);
    console.log(pass.value);

    alert(`Hi ${user.value} your Password is set to '${pass.value}'`)
});










