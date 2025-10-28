let showAlert = function () {
  let name = prompt("Your name?");
  alert("Hello, " + name + "!");
};

let city = "Bhopal";

function getName() {
  var a = "Harsh";
  let b = "Sheryians";
  const c = "School";

  a = "Esha";
  b = "Sheryianss";
  //   c = "Schooll"; // This will cause an error

  console.log(a, b, c);
}

// console.log(a); // This will cause an error
// console.log(b); // This will cause an error

let msg = "I love Sheryians";
let slicedMsg = msg.slice(2, 6);
console.log(slicedMsg);
let count = msg.split(" ").length;
console.log(count);
msg = msg.replace("love", "study at");
console.log(msg);

let obj1 = { name: "Harsh" };
let obj2 = obj1;
obj2.name = "Sheryians";
console.log(obj1.name);

let age = 25;
let name = "Harsh";
let isStudent = true;
let skills = ["JS", "HTML"];
let user = { city: "Bhopal" };
let x = null;
let y;
let z = Symbol("id");

function calculate() {
  let y = (5 + 10) * 2;
  console.log(y);
}
calculate();