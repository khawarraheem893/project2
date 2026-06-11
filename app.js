// //  async function greeting() {
// //     throw "some random error";
// //     return "hello world";
// // }
// // greeting()
// // .then((result) => {
// //     console.log("greeting is done");
// //     console.log("result", result);
// // })
// // .catch((err) => {
// //     console.log("error is ", err);
// // })
// // let demo = async () => {
// //     return "demo function";
// // }
// // demo();
// // function getNumber() {
// //   return new Promise((resolve, reject) => {
// //     setTimeout(() => {
// //          let num =  Math.floor(Math.random() * 10+1);
// //          console.log("num", num);
// //          resolve(num);
// //     }, 1000);
     
// //     });

// // }
// //  async function demo() {
// // await getNumber();
// //     await getNumber();
// //     await getNumber();
// //     await getNumber();
// // }
// // async function changeColor() {
// //     let h1 = document.querySelector("h1");
// //     h1.style.color = "red";

// // }
// let h1 = document.querySelector("h1");

// function changeColor(color, delay) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() * 10 + 1);
//                 if (num > 5) {
//                     reject("some error");
//                 }

//             h1.style.color = color;
//             console.log(`${color} is changed`);
//             resolve(color + " is changed");
//         }, delay);
//     });
// }
// async function demo() {
//     try {
//     await changeColor("red", 1000);
//     await changeColor("green", 2000);
//     await changeColor("blue", 3000);}
//     catch(err) {
//         console.log("error is ", err);
//     }

//     let a=5;
//     console.log("a", a);
//     console.log("new number", a + 10);}
// let jsonRes = `{"fact":"A cat\u2019s heart beats nearly twice as fast as a human heart, at 110 to 140 beats a minute.","length":88}`;
// let validRes= JSON.parse(jsonRes);
// console.log(validRes.fact);
let url = "https://catfact.ninja/fact";
async function getCatFact() {
    let res = await fetch(url);
    let data = await res.json();
    console.log("res", data);
}
