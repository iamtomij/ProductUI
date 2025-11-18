function printHelloTesla() {
  return new Promise((resolve, reject) => {
    resolve("Hello, Tesla!");
  });
}

async function main() {
  console.log("Start of main function");
  let hello = await printHelloTesla()
  console.log("End of main function");
}
main();











// function rule1() {
//   return new Promise((resolve, reject) => {
//     resolve("Rule 1 executed successfully.");
//   });
// }
// function rule2() {
//   return new Promise((resolve, reject) => {
//     resolve("Rule 2 executed successfully.");
//   }); 
// }
// rule1()
//   .then((data) => {
//     console.log(data);
//   })
//   rule2().then((data1) => {
//     console.log(data1);
//   });






// new Promise(function(resolve, reject) {
//   let result = false;
//   if (result) {
//     resolve("Promise resolved successfully.");
//   } else {
//     reject("Promise rejected.");
//   }
// })
//   .then(function(message) {
//     console.log(message);
//   })
//   .catch(function(error) {
//     console.error(error);
//   });