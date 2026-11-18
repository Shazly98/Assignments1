// Assignment 1 - Part 1

// 1) convert string to number and add 7
let str = "123";
let num = Number(str);
console.log(num + 7); // 130

// 2) check if falsy
let value = 0;
if (!value) {
  console.log("Invalid");
}

// 3) print 1 to 10 but skip even numbers
let result = [];
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  result.push(i);
}
console.log(result.join(", ")); // 1, 3, 5, 7, 9

// 4) filter even numbers
let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter(function (n) {
  return n % 2 === 0;
});
console.log(evenNumbers); // [2, 4]

// 5) merge two arrays with spread
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged); // [1, 2, 3, 4, 5, 6]

// 6) day of the week with switch
function getDay(dayNumber) {
  switch (dayNumber) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day";
  }
}
console.log(getDay(2)); // Monday

// 7) map string lengths
let words = ["a", "ab", "abc"];
let lengths = words.map(function (word) {
  return word.length;
});
console.log(lengths); // [1, 2, 3]

// 8) check divisible by 3 and 5
function checkDivisible(n) {
  if (n % 3 === 0 && n % 5 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}
console.log(checkDivisible(15));

// 9) arrow function square
const square = (n) => {
  return n * n;
};
console.log(square(5)); // 25

// 10) destructuring object
function formatPerson(person) {
  const { name, age } = person;
  return name + " is " + age + " years old";
}
const person = { name: "John", age: 25 };
console.log(formatPerson(person));

// 11) sum of multiple parameters
function sum(...nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total = total + nums[i];
  }
  return total;
}
console.log(sum(1, 2, 3, 4, 5)); // 15

// 12) promise that resolves after 3 seconds
function successAfter3Seconds() {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve("Success");
    }, 3000);
  });
}

successAfter3Seconds().then(function (msg) {
  console.log(msg);
});

// 13) find largest number in array
function findLargest(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(findLargest([1, 3, 7, 2, 4])); // 7

// 14) return object keys
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 })); // ["name", "age"]

// 15) split string into words
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox"));
