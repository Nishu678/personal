//null data type is object always
// let a=3;
// console.log(typeof a);

// let b = "Nishu";
// let c = b + 1;
// console.log(c);

// const obj = {
//     name: "Nishu",
//     "Last name": "Mittal",
//     "emp-id": 23
// };

// console.log(obj);

// obj["emp-id"]=45;
// console.log(obj);

// obj.salary="56k";
// console.log(obj);

// let a = 12;
// if (a > 10 && a < 20) {
//   console.log("The age of the person lies between 10 and 20");
// } else {
//   console.log("Not");
// }

// let b = 27;
// if (b%2 ==0 && b%3==0) {
//   console.log("The number is Divisible by 2 and 3");
// } else {
//   console.log("Not");
// }

// let c = 27;
// if (c%2 ==0 || c%3==0) {
//   console.log("The number is Divisible by either 2 or 3");
// } else {
//   console.log("Not");
// }

// if (d>=18) {
//   console.log("You can drive");
// } else {
//   console.log("You cannot drive");
// }
// let d = 27;
// console.log(d >= 18 ? "You can drive" : "You cannot drive");

// let obj = {
//   harry: 98,
//   rohan: 70,
//   akash: 7,
// };

// //for-in
// for (const key in obj) {
//   {
//     const element = obj[key];
//     console.log(element);
//     console.log(key, element);
//   }
// }

// //for-of
// for (const c of "harry") {
//     console.log(c);
// }

// function MeanOfNo(a,b,c,d,e) {
//   let sum=(a+b+c+d+e)/5;
//   return sum;
// }

// const Result=MeanOfNo(2,34,2,4,5);
// console.log(Result);

//string
// let a = "Nishu";
// let b = "Abhishek";
// // console.log("My name is " + a + " and my friend name is " + b);
// // console.log(`My name is ${a} and my friend name is ${b}`); //template literal

// // console.log(a.indexOf("h"));

// console.log(`har/"`.length);

// console.log(b.startsWith("Ab"));
// console.log(b.endsWith("ek"));
// console.log(b.toLowerCase());

//Array
// let a = [5, 20, 40, 2];
// console.log(delete a[1]);
// console.log(a.splice(2,1,23,13));
// console.log(a.splice(2,2));

// console.log(a);

//for each
// a.forEach((value, index, arr) => {
//     console.log(value, index, arr)
// });

//map fun
// let newarr = a.map((value, index, arr)=>{
//      return value**2;
// })

//another way to do it
// let newarr=[];
// for (let index = 0; index < a.length; index++) {
//     const element = a[index];
//     newarr.push(element**2);

// }
// console.log(newarr);

//filter fun
// const greaterthan2 = (e) =>{
//     if (e>2) {
//         return true
//     }
//     return false
// }
// console.log(a.filter(greaterthan2));

//reduce fun
// const red=(a,b)=>{
//     return a*b
// }

// console.log(a.reduce(red));

// Array.from("Harry");

// create an array of numbers and take input from the user to add no. to this array
// let count = 3;
// let arr = [];
// for (let index = 0; index < count; index++) {
//   const element = prompt("Type the no.");
//   arr.push(Number(element));
// }
// console.log("Final array:", arr);

// Keep adding numbers to the array in until o is added to the array

// let arr = [];
// while (true) {
//   const element = prompt("Type the no. ");
//   a=Number(element);

//   if (a==0) {
//     break
//   }

//   arr.push(a);

// }
// console.log("Final array:", arr);
// alert("Final array: " + arr);

// filter for numbers divisible by 10 from a given array
// const divisibleBy2 = (e) =>{
//     if (e%10 == 0) {
//         return true
//     }
//     return false
// }
// console.log(a.filter(divisibleBy2));

// let boxes = document.getElementsByClassName('box')
// boxes[2].style.backgroundColor='red';
// boxes[3].matches('.box');  give true false
// boxes[3].closest('.box');  give the element
// document.querySelector('.container').contains(boxes[3]);  give true false
// a=document.querySelectorAll('.box').forEach(e=>{
//     e.style.backgroundColor='green'
// })

//factorail
// let a=5;
// function factorial(number) {
//     let arr = Array.from(Array(number+1).keys())
//     let c=arr.slice(1,).reduce((a,b)=>{
//         return a*b
//     })
//     return c
// }

// console.log(factorial(10));

// let d=document.querySelector('.list')
// d.style.color='red'

// let parent = document.getElementsByClassName("nav")[0];

// // Change color of the first child
// parent.firstElementChild.style.color = "green";

// // Change color of the last child
// parent.lastElementChild.style.color = "green";

// document.querySelector('.list').innerHTML
// document.querySelector('.nav').outerHTML
// document.querySelector('.nav').tagName
// document.querySelector('.nav').nodeName
// document.querySelector('.nav').textContent
// document.querySelector('.nav').hidden
// document.querySelector('.nav').hidden=true
// document.querySelector('.container').hasAttribute('style')
// document.designMode="on"
// document.querySelector('.box').dataset

// let div=document.createElement("div")
// div.innerHTML="i dsbfnsdfndjgn jfnhnd"
// div.setAttribute("class","created")
// document.querySelector('.container').append(div)

// let cot=document.querySelector('.container')
// cot.insertAdjacentHTML('afterend','dfvxdfdfder')
// document.querySelector('.container').classList
// document.querySelector('.container').classList.add('nishu')
// document.querySelector('.container').className

// let boxes = document.getElementsByClassName("box");
// function getRandomColor() {
//     let val1=Math.ceil(0+Math.random()*255);
//     let val2=Math.ceil(0+Math.random()*255);
//     let val3=Math.ceil(0+Math.random()*255);
//     return `rgb(${val1},${val2},${val3})`
// }
// Array.from(boxes).forEach((e) => {
//     e.style.backgroundColor=getRandomColor();
//     e.style.color=getRandomColor();
// });

// let boxes = document.getElementsByClassName("box");

// function getRandomColor() {
//     let val1=Math.ceil(0+Math.random()*255);
//     let val2=Math.ceil(0+Math.random()*255);
//     let val3=Math.ceil(0+Math.random()*255);
//     return `rgb(${val1},${val2},${val3})`
// }

// let a=setInterval(() => {
//     Array.from(boxes).forEach((e) => {
//     e.style.backgroundColor=getRandomColor();
//     e.style.color=getRandomColor();
// });
// }, 3000);

// let button = document.getElementsByClassName("btn")[0];
// button.addEventListener("click", () => {
//   document.querySelector(".box").innerHTML = "Hey nishu, mittal";
// });

// document.addEventListener("keydown", (e)=>{
//     console.log(e, e.key, e.keyCode)
// })

// eventbubbling
// It fires first on the actual target element (where the event occurred).
// Then it bubbles up (propagates) to its parent.
//to stop this behaviour we use event.Propagation();

//callback
// function doTask(taskName, callback) {
//     console.log(`starting ${taskName}...`)
//     setTimeout(() => {
//         console.log(`${taskName} completed.`)
//         callback();
//     }, 1000);
// }

// function onComplete() {
//     console.log('All tasks done!')
// }

// doTask('Course', onComplete)

//promises
// let promise=new Promise(function(resolve, reject){
//     alert("Hello")
//     resolve(56)
// })

// console.log("Hello one")
// setTimeout(function() {
//     console.log("Hello second")
// },2000);

// console.log(promise);

// let p1 = new Promise((resolve, reject) => {
//   console.log("Promise is pending");
//   setTimeout(() => {
//     resolve(true);
//   }, 5000);
// });

// let p2 = new Promise((resolve, reject) => {
//   console.log("Promise is pending");
//   setTimeout(() => {
//     reject(new Error("I am an error"));
//   }, 5000);
// })
// p1.then((value) => {
//     console.log(value)
// })

// p2.catch((error) => {
//     console.log("some error occured in p2")
// })

// p1.then((value) => {
//     console.log(value)
// },(error)=>{
//     console.log(error)
// })

// let p1 = new Promise((resolve, reject) => {
//         setTimeout(() => {
//                 console.log("Resolved after 2 seconds")
//                 resolve(56)
//         }, 2000)
// })

// p1.then((value) => {
//         console.log(value)
//         return new Promise((resolve, reject) => {
//                 setTimeout(() => { resolve("Promise 2") }, 2000)
//         })
// }).then((value) => {
//         console.log("We are done")
//         return 2
// }).then((value)=>{
//         console.log("Now we are pakka done")
// })

// let p1 = new Promise((resolve, reject) => {
//         // alert("Hey I am not resolved")
//         setTimeout(() => {
//                 resolve(1);
//         }, 2000)
// })

// p1.then(() => {
//         console.log("Hurray")
//         return new Promise((resolve, reject) => {
//                 setTimeout(() => {
//                         resolve(4)
//                 }, 6000)
//         })
// }).then((value) => { console.log(value) })

// p1.then(() => {
//         console.log("Congratulations this promise is now resolved")
// })

// let p1 = new Promise((resolve, reject) => {
//         setTimeout(() => {
//                 resolve("Value 1");
//         }, 1000);
// });
// let p2 = new Promise((resolve, reject) => {
//         setTimeout(() => {
//                 // resolve("Value 2");
//                 reject(new Error("Error"));
//         }, 2000);
// });
// let p3 = new Promise((resolve, reject) => {
//         setTimeout(() => {
//                 resolve("Value 3");
//         }, 3000);
// });
// // let promise_all = Promise.all([p1, p2, p3])
// // let promise_all = Promise.allSettled([p1, p2, p3])
// // let promise_all = Promise.race([p1, p2, p3])
// let promise_all = Promise.any([p1, p2, p3])
// // let promise_all = Promise.resolve(6)
// // let promise_all = Promise.reject(new Error("Hey"))
// promise_all.then((value) => {
//         console.log(value)
// })

// async function nishu() {
//   let delhiWeather = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("27 Deg");
//     }, 7000);
//   });

//   let ChdWeather = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("40 Deg");
//     }, 5000);
//   });
//   // delhiWeather.then(value);
//   // ChdWeather.then(value);

//   console.log("Featching delhi weather please w8...");
//   let delhiW = await delhiWeather;
//   console.log("Featched delhi weather " + delhiW);
//   console.log("Featching chd weather please w8...");
//   let ChdW = await ChdWeather;
//   console.log("Featched chd weather " + ChdW);
//   return [delhiW, ChdW];
// }

// const cherry = async () => {
//         console.log("Hey I am cherry and I am waiting ")
// }

// const main1 = async () => {
//         console.log("Welcome to weather control room")
//         let a = await nishu()
//         let b = await cherry()

// }
// main1()

// setTimeout(()=>{
// console.log("Hacking wifi.... Please wait..." )
// }, 1000)

// try{
//         setTimeout(()=>{
//                 console.log(rahul)
//         }, 100)
//         // console.log(rahul)
// }
// catch(err){
//         console.log("Balle balle")
// }

// //if error occured the next settimeout fun not worked at all so we used try catch
// setTimeout(()=>{
//         console.log("Fetching username and password.... Please wait..." )
// }, 2000)

// setTimeout(()=>{
// console.log("Hacking Rahul's facebook id.... Please wait..." )
// }, 3000)

// setTimeout(()=>{
// console.log("Username and password of Rahul (+919356700001) fetched.... Please wait..." )
// }, 4000)

// try {
//         let age = prompt("Enter your age")
//         age = Number.parseInt(age)
//         if(age>150){
//         throw new ReferenceError("This is probably not true")
//         }
// } catch (error) {
//         // console.log(error.name)54646
//         console.log(error.message)
//         // console.log(error.stack)
// }

// console.log("The script is still running")

// const f = () => {
//         try {
//                 let a = 0;
//                 console.log(program)
//                 console.log("Program ran successfully")
//                 return
//         }
//         catch (err) {
//                 console.log("This is an error")
//                 console.log(p)
//         }
//         // finally {
//                 console.log("I am a good boy")  //second it will be executed
//                 // Close the file
//                 // Exit the Loop
//                 // Write to the log file
//         // }
// }

// f()  //first it will be executed
// console.log("End")

// console.log(a1);
// (async function main(){
//     let a = await sleep()
//     console.log(a)
//     let b = await sleep()
//     console.log(b);

//destructor
// let [x, y, rest] = [1, 5, 7, 8, 9, 10]
// console.log(x, y, rest)

// let obj = {
//     a: 1,
//     b: 2,
//     c: 3
// }

// let {a, b} = obj
// console.log(a, b)

// let arr = [1, 4, 6]
// console.log(sum(arr[0], arr[1], arr[2]))
// console.log(sum(...arr))

// })()

// var a1 = 6;

// const sleep = async ()=>{
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//             resolve(45)
//         }, 1000);
//     })
// }

// const sum = async (a, b, c)=>{
//     return a+b+c
// }

// const a='the',b='no'
// const c={a,b}
// console.log(c)
