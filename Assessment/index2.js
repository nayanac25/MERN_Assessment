//JavaScript

//2.
const arr = [1, 5, 7, 9, 11];

const secondLargest = arr
  .sort((a, b) => b - a)[1];

console.log(secondLargest); //11

//1.
function reverseString(str) {
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  return reversed;
}

console.log(reverseString("Welcome"));
  

//4.
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}


//6.
// == []converted to string and string converted to 0,automatic conversion performs there so
// answer is true 
// === checks both datatype and value strictly , so it returns false

//7.
function removeDuplicates(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}

console.log(removeDuplicates([1, 2, 2, 3]))


//8.
//Shallow copy copies only the first level and shares nested references
const obj1 = {
  name: "Nayana",
  address: { city: "Pune" }
};

const obj2 = { ...obj1 };

obj2.address.city = "Mumbai";

console.log(obj1.address.city)

//Deep copy creates a completely independent copy of all levels and copies everything
const obj1 = {
  name: "Nayana",
  address: { city: "Pune" }
};

const obj2 = JSON.parse(JSON.stringify(obj1))

obj2.address.city = "Mumbai";

console.log(obj1.address.city)

//9.
// 3 3 3 - loop ends first then all callbacks run and print 3
