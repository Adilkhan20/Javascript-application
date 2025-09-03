/*console.log("hello i am javaScript");

 setTimeout(() => {
   console.log("2000");
 }, 2000);

 setTimeout(() => {
   console.log("i am running after 1 second");
 }, 1000);
 setTimeout(() => {
   console.log("i am running after 17 second");
 }, 17000);

 setTimeout(() => {
   console.log("i am running after 16 second");
 }, 16000);

 setTimeout(() => {
   console.log("i am running after 8 second");
 }, 8000);

 const name = "2";
 const Name = "2";
 const result = eval("name+Name");
 console.log(result);
 function foo() {
   var x = 1;
   function bar() {
     var y = 2;
     console.log(x);  1 (function `bar` closes over `x`)
     console.log(y);  2 (`y` is in scope)
   }
   bar();
   console.log(x);  1 (`x` is in scope)
   console.log(y);  ReferenceError, `y` is scoped to `bar`
 }

 foo();
 for (var a of [1, 2, 3]);
 console.log(a);  3
 const num = 4;
 num++;
 console.log(num);

 var a = 5;
 var a = 55;
 var a = 53;

 console.log(a);  undefined (Error nahi aata)

 const containerval = document.querySelector(".container");
 containerval.classList="container_New";

 console.log(containerval.classList)

 var x = 0;
 function f() {
   var x = y = 1;  Declares x locally; declares y globally.
 }
 f();

 console.log(x, y);  0 1

 In non-strict mode:
 x is the global one as expected;
 y is leaked outside of the function, though!

 let arr = [10, 20, 30];
 let a=arr[0];
 let b=arr[1];
 let c=arr[2];
 let [ a, b, c ] = arr;
 console.log(a, b, c);

 let person = { name: "Ali", age: 25 };
 let { name, age } = person;

 console.log(name);

 let heading = document.querySelector(".heading");
 function clickme() {
   heading.innerHTML = `<button>this is the new button has been sett</button>`;
 }

 function Myfun() {
   const y = 5;
   console.log(y);
 }
 Myfun();

 let x = null;
 console.log(x);
 console.log(parseInt("12.133"));

 let arr = ["adil", , , , "rehan", , , , ,];
 console.log(arr.length);
 console.log(arr);
 const car = { myCar: "Saturn", getCar: "Honda", special: "sales" };
 let { myCar } = car;
 console.log(myCar);
 {
   car = "Honda";
   console.log(car);
 }
 console.log(car);

 const arr = [1, 2, 3, 5];
 arr.push(4);
 arr[1] = 3;
 console.log(arr);

 let x = 3;
 console.log(x ** 4);
 console.log(Math.pow(x, 5));

 let x = 5;
 x -= 5; x=x-5;
 x += 5; x=x+5
 console.log(x);

 let y = 10;
 const z = x < y;
 console.log(z);

 let const y = "Hello";

 const y -= " lo";

 console.log(const y);

 let x = 10;
 x %= 3;
 console.log(x);

 let x = 4.22;
 let y = true;
  x = x && (x += y);
  x ??= y;
 console.log(Number(y));
 console.log(typeof x);
 let z;
 console.log(typeof z);

 function add(a, b) {
   return a + b;
 }

 console.log(add(5, 2));
 function toCelsius(fahrenheit) {
   return (5 / 9) * (fahrenheit - 32);
 }

 let value = toCelsius(75);
 console.log(parseInt(value));

 let myFunction = (a) => a * a;
 let const y = "this is the function " + myFunction(5) + " best in the world";
 console.log(const y);

 let car = {
   name: "fiat",
   model: 500,
   weight: 850,
   color: "white",
   drive: () => console.log("car has been drived"),
   ake: () => console.log("car has been aked"),
   stop: () => console.log("car has been stop"),
 };
 let start = () => {
   console.log("car has been started", car);
  
 };

 start();

 car.drive();
   car.ake();
   car.stop();
    car.engine = () => {
    console.log("this is the best engine in the world");
  };
 car.engine = function() {
   console.log("this is the best engine in the world");
 }

let car = {};
car.name = "honda";
car.color = "white";
car.weight = 250;
console.log(car);
*/

// const person = {
//   firstName: "John",
//   lastName: "Doe",
//   id: 5566,
//   fullName: function () {
//     return this.firstName + " id  " + this.id + " is " + this.lastName;
//   },
// };
// console.log(Date());
// const date = document.querySelector(".heading");

// setInterval(() => {
//   return (date.innerHTML = Date());
// }, 1000);

// const person = {
//   name: "John",
//   age: 30,
//   city: "New York",
// };

// let info = prompt("enter your name");
// const heading = document.querySelector(".display");
// heading.innerHTML = `<h1>name is :${person.name}</h1><h1>age is :${person.age}</h1>
// <h1>city  is :${person.city}</h1>
// <h1>name of  writer is   is :${info}</h1>`;

// const person = {
//   name: "John",
//   age: 30,
//   city: "New York",
// };
// let newArr = Object.values(person);
// console.log(newArr);

// for (let x in person) {
//   console.log(person[x]);
// }

// let arr = ["car", "bus", "van", "truck"];
// for (const x of arr) {
//   console.log(x);
// }

// const btn = document.querySelector(".btn");
// btn.addEventListener("click", () => {
//   console.log("button was clicked");
// });
// const heading = document.querySelector(".heading");
// console.log(heading.classList.value);
// let str2 = "adilkhan";
// let str = `my name is :${str2}`;
// console.log(str.length);
// let const y =
// `The quick
// own fox
// jumps over
// the lazy dog`;
// const heading = document.querySelector(".display");
// heading.innerHTML = `<h1>${const y}</h1>`;

// let header = "Template Strings";
// let tags = ["template strings", "javascript", "es6"];
// const display = document.querySelector(".display");
// console.log(display);
// let html = `<h1>${header}</h1><ul>`;
// for (const x of tags) {
//   html = html + `<li>${x}</li>`;
// }
// html+=`</ul>`

// display.innerHTML = html;

// const cars = [4, 2,9,1,7,5];
// console.log(cars.toString());
// console.log(cars.sort());

// console.log(this);
// let year = 2022;
// let month = 3;
// const d = new Date();
// console.log(d.toUTCString());

// console.log(Math.sqrt(64));

// console.log(Math.floor(Math.random() * 10));
// let arr = "adil";

// console.log(Boolean("adil" == arr));

// let age = 18;

// let newvar = age > 10 ? "age is greater than 10" : "age is less than 10 ";
// console.log(newvar);

// let number = null;
// let obj = number ?? "object is defined as a javascript";

// console.log(obj);

// const person = { name: "Ali", age: 25, city: "Lahore" };
// for (let x in person) {
//   console.log(person[x]);
// }
// const arr = [10, 20, 30];
// for (let i of arr) {
//   console.log(i);
// }
// const str = "Adilkhan";

// for (let x of str) {
//   console.log(x);
// }

// const cars = ["BMW", "Volvo", "Saab", "Ford"];
// list: {
//   const y = cars[0];
//   console.log(y);

// let arr = [1, 2, 4, 5, 3, 2, 1, 3, 5, 6, 8];
// // const firstFIve = arr.find((x) => x == 5);
// // console.log(firstFIve)
// const newarr = arr.reduce((acc, curr) => {
//   return acc + curr;
// });

// console.log(newarr);

// const positive = arr.every((x) => {
//   return x > 0;
// });
// console.log(positive);
// const positivesome = arr.some((x) => {
//   return x >= 8;
// });
// console.log(positivesome);

// const each = arr.forEach((item) => {
//   console.log(item);
// });
// let str = "adil";

// console.log(typeof str);
// let person = {
//   firstname: "John",
//   lastname: "Doe",
// };
// console.log(person.toString());
// try {
//   console.log("aidla");
//   throw "Something went wrong";
// } catch (err) {
//   console.log(err);
// }
// function divide(a, b) {
//   if (b === 0) {
//     throw new Error("Division by zero not allowed");
//   }
//   return a / b;
// }

// try {
//   console.log(divide(4, 0));
// } catch (err) {
//   console.error(err.name, ":", err.message);
// }
// try {
//   console.log("aidla");
//   throw "Something went wrong";
// } catch (err) {
//   console.log(err);
// }
// let a = 6;
// function add() {
//   console.log("adding is defined");
//   let b = 5;
// }
// add();
// let str = 2;
// let str2 = 2;
// console.log(eval("str + str2"));

// const inputbox = document.querySelector(".inputbox");
// let container = document.querySelector(".container");

// myFunction = () => {
//   console.log(inputbox.value);
//   container.innerHTML += inputbox.value;
// };

// let text1 = "      Hello World!      ";
// let text2 = text1.trim();
// let result = text2.repeat(6);
// console.log(result);
//

// let str = "Apple Banana Kiwi";
// console.log(str.split("|"));

// let text = "Please locate where 'locate'";
// console.log(text.indexOf("where"));
// let text = "The rain in SPAIN stays mainly in the plain";

// let count = text.match("in");
// // console.log(count);
// let date=new Date();
// console.log("time is :",date.toLocaleTimeString())

// console.log(fruits.toString());
// console.log(fruits.at(2));
// console.log(fruits.join("*"));
// // console.log(fruits.pop());
// // console.log(fruits.shift());
// // console.log(fruits);
// fruits.splice(1, 1,);
// console.log(fruits);
// fruits.forEach((x, key,arr) => {
//   console.log(key, x,arr);
// });

// let hello = (...numbers) => {
//   console.log(numbers);
// };

// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// hello(fruits);
// let hello = (val) => {
//   return "hello" + val;
// };
// console.log(hello(" adil"));
// function show(val) {
//   this.name = val;
//   return this.name

// }
// console.log(show("adilkhan"));

// function showName() {
//   console.log(this.name);
// }

// const user = { name: "Dil" };
// showName.call(user);

// let hello = (x) => {
//   console.log(arguments.length);
// };

// hello(2, 4);
// let hello = function (...x) {
//   console.log(arguments.length);
// };

// hello(2, 5, 3, 4, 5, 6, 7, 8, 24); // Output: 2
// console.log(typeof this);
// const person = {
//   fullName: function (city, country) {
//     return this.firstName + " " + this.lastName + "," + city + "," + country;
//   },
// };
// const person1 = {
//   firstName: "John",
//   lastName: "Doe",
// };
// let newvar = person.fullName.call(person1, "dehli", "india");
// // console.log(newvar);
// const container = document.getElementById("divbox");
// document.write(Date());
// document.write("adilkhan sumbal khan ");
// console.log(container.getAttribute);
// para[1].innerHTML += " also salam from adil khan";
// console.log(para[1].localName);

// const container = document.querySelector(".container");
// let element = document.getElementById("myPara");
// let btn = document.querySelector(".button");
// element.innerHTML = "adilkhan";
// element.style.backgroundColor = "black";
// element.style.color = "white";
// console.log(btn);
// btn.addEventListener("click", () => {
//   btn.style.backgroundColor = "black";
//   btn.style.color = "white";
//   btn.style.padding = "20px";
//   btn.style.margin = "10px";
// });
// let btn = document.querySelector(".button");
// btn.addEventListener("mouseover", () => {
//   console.log("button was click");
// });
// let btn = document.querySelector(".button");
// let newfun = () => {
//   console.log("mouse is over the button");
// };
// btn.addEventListener("onmouseout", newfun);

// let containerbuilt = document.getElementById("container");
// let count = 0;

// let Myfunction=() => {
//   count++;
//   count == 1
//     ? (containerbuilt.innerHTML = "thank you to hover in this bar")
//     : (containerbuilt.innerHTML = "this is the best");
// }

// let containerbuilt = document.getElementById("container");
// let count = 0;
// let name = prompt("enter a name in the list");
// let Myfunction = (name) => {
//   containerbuilt.innerHTML = `thank you to hover in this bar${name} `;
// };
// containerbuilt.addEventListener("click", () => Myfunction(name));
// const clickadd = () => {
//   let ul = document.getElementById("todoList");
//   let li = document.createElement("li");
//   ul.appendChild(li);
//   li.textContent = "hello form adil";
//   console.log(li);
// };
// btn.addEventListener("input", clickadd);

// const container = document.querySelector("#todoApp");
// const inputbox = document.querySelector("#todoInput");
// const btn = document.querySelector("#addBtn");
// let btnDel = document.createElement("button");
// let ul = document.getElementById("todoList");
// let li = document.createElement("li");
// let add = () => {
//   let li = `<li>${inputbox.value}<button>Delete</button>  </li>
//   `;
//   ul.innerHTML += li;

//   let btnDelete = () => {
//     li.remove();
//   };

//   inputbox.value = "";
// };

// btn.addEventListener("click", add);
// btnDel.addEventListener("click", btnDelete);
// btn.addEventListener("click", () => {
//   let value = inputbox.value.trim();
//   if (value === "") return alert("Please enter a task!");

//   // 1. New li create har click pe
//   let li = document.createElement("li");
//   li.textContent = value;

//   // 2. New delete button create har li ke liye
//   let btnDel = document.createElement("button");
//   btnDel.textContent = "Delete";

//   // 3. Delete function
//   btnDel.addEventListener("click", () => {
//     li.remove();
//   });

//   li.appendChild(btnDel); // delete button li ke andar
//   ul.appendChild(li); // li ko ul me add

//   inputbox.value = ""; // input clear
// });

// container.append(...arr);
// let div = document.createElement("div");
// div.append("Hello", " ", "World"); // Text directly add ho gaya
// document.body.append(div);

// const para = document.createElement("p");
// para.append("this is the dom paragraph");
// const container = document.querySelector(".container");
// const heading = document.createElement("h1");

// heading.append("hello for js");
// const btn = document.createElement("button");
// btn.textContent = "sumbit button";
// const heading2 = document.createElement("h1");
// heading2.prepend("this is the after heading of the container");
// const arr = [para, heading, btn, heading2];
// container.append(heading);
// container.prepend(heading2);

// console.log(inputbox.attributes);
// console.log(inputbox.hasAttribute("placeholder"));
// inputbox.setAttribute("placeholder", "enter the name of lord");
// console.log(inputbox.getAttribute("placeholder"));

// const inputbox = document.querySelector(".input");
// inputbox.id = "green";
// console.log(inputbox.id);

// const li = document.createElement("li");

// const unorder = document.querySelector(".unorder");
// const li = document.createElement("li");
// li.textContent = "potato";
// let reference = unorder.children[1];
// unorder.insertBefore(li, reference);
// const container = document.querySelector(".container");
// const button = document.createElement("button");
// console.log(button);

// const unorder = document.querySelector(".unorder");
// const list = document.getElementsByTagName("li");
// const li = document.createElement("li");
// li.innerText = "vegetable";
// const oldfruit = unorder.children[1];
// oldfruit.remove();
// console.log(list.length);

// const sum = (a, b) => {
//   console.log(a + b);
// };

// const adding = (sum) => {
//   let a = 5;
//   let b = 5;
//   setTimeout(() => {
//     sum(a, b);

//   }, 2000);
// };

// adding(sum);

// const add = () => {
//   container.append(heading);
//   console.log("hello js")
// };

// setInterval(add, 2000);

// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     try {
//
//       resolve("success");
//     } catch (error) {
//       reject("rejected" error.message);
//     }
//   }, 3000);
// })
//   .then((value) => {
//     console.log(value);
//   })
//   .catch((error) => {
//     console.log(error);
//   });
// async function myDisplay() {
//   let myPromise = new Promise(function (resolve, reject) {
//     setTimeout(() => {
//       container.append(heading);
//       resolve("I love You !!");
//     }, 2000);
//   });
//    await myPromise;
// }

// const heading = document.createElement("h1");
// const container = document.querySelector(".container");
// container.innerHTML = document.anchors.length;
// container.append(heading);
