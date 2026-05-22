var globalVar = "I am var";
let globalLet = "I am let";
const globalConst = "I am const";

console.log(globalVar);
console.log(globalLet);
console.log(globalConst);

function testScope() {
    var a = "var variable";
    let b = "let variable";
    const c = "const variable";

    console.log(a, b, c);
}

testScope();

if (true) {
    var x = "var inside block";
    let y = "let inside block";
    const z = "const inside block";
}

console.log(x);

console.log(myVar);
var myVar = 10;

let myLet = 20;

const myConst = 30;

var name = "Ali";
var name = "Ahmed";

let city = "Karachi";

const country = "Pakistan";

var age = 20;
age = 25;

let marks = 80;
marks = 90;

const pi = 3.14;

const firstName = "Arham";
const lastName = "Ahmed";

console.log(`Full Name: ${firstName} ${lastName}`);

const address = `
House 123
Block A
Karachi, Pakistan
`;

console.log(address);

const num1 = 10;
const num2 = 20;

console.log(`Sum = ${num1 + num2}`);

function multiply(a, b) {
    return a * b;
}

console.log(`Product = ${multiply(5, 4)}`);

function tag(strings, ...values) {
    console.log(strings);
    console.log(values);
}

tag`Hello ${"World"}`;

function upperTag(strings, value) {
    return `${strings[0]}${value.toUpperCase()}`;
}

console.log(upperTag`Hello ${"arham"}`);

const hour = 10;

console.log(`${hour < 12 ? "Good Morning" : "Good Afternoon"}`);

const shopping = ["Milk", "Bread", "Eggs"];

const htmlList = `
<ul>
${shopping.map(item => `<li>${item}</li>`).join("")}
</ul>
`;

console.log(htmlList);

console.log(`This is a backtick: \``);

const table = `
<table>
  ${[1, 2].map(row => `
    <tr>
      <td>Row ${row}</td>
    </tr>
  `).join("")}
</table>
`;

console.log(table);

const userAge = 20;
const canVote = userAge >= 18 ? "Yes" : "No";

console.log(canVote);

const number = 7;
const evenOrOdd = number % 2 === 0 ? "Even" : "Odd";

console.log(evenOrOdd);

const score = 85;

const grade =
    score >= 90 ? "A" :
        score >= 80 ? "B" :
            score >= 70 ? "C" :
                score >= 60 ? "D" : "F";

console.log(grade);

const isLoggedIn = true;

const statusMessage = isLoggedIn
    ? "Welcome back!"
    : "Please log in";

console.log(statusMessage);

const isMember = true;
const purchaseAmount = 200;

const discount =
    isMember && purchaseAmount > 100
        ? purchaseAmount * 0.1
        : 0;

console.log(discount);

function maxValue(a, b) {
    return a > b ? a : b;
}

console.log(maxValue(10, 20));

function greet(name = "") {
    return name ? `Hello, ${name}!` : "Hello, guest!";
}

console.log(greet("Arham"));
console.log(greet());

const nums = [1, 2, 3, 4, 5];

const mapped = nums.map(n => n % 2 === 0 ? n * 2 : n * 3);

console.log(mapped);

const words = ["hi", "apple", "cat", "banana"];

const filtered = words.filter(word => word.length > 3);

console.log(filtered);

const originalArray = [1, 2, 3];
const copiedArray = [...originalArray];

console.log(originalArray);
console.log(copiedArray);

const arr1 = [1, 2];
const arr2 = [3, 4];

const mergedArray = [...arr1, ...arr2];

console.log(mergedArray);

const numbers = [2, 3, 4];

const updatedNumbers = [1, ...numbers, 5];

console.log(updatedNumbers);

const originalObject = {
    name: "Arham",
    age: 24
};

const copiedObject = { ...originalObject };

console.log(copiedObject);

const object1 = { a: 1, b: 2 };
const object2 = { b: 3, c: 4 };

const mergedObject = { ...object1, ...object2 };

console.log(mergedObject);

const user = {
    name: "Ali",
    age: 22,
    email: "ali@gmail.com"
};

const updatedUser = {
    ...user,
    email: "new@gmail.com",
    address: "Karachi"
};

console.log(updatedUser);

function sum(a, b, c) {
    return a + b + c;
}

const values = [1, 2, 3];

console.log(sum(...values));

function combineArrays(...arrays) {
    return [].concat(...arrays);
}

console.log(combineArrays([1, 2], [3, 4], [5, 6]));

function multiplyAll(multiplier, ...nums) {
    return nums.map(n => n * multiplier);
}

console.log(multiplyAll(2, 1, 2, 3));

const nestedArray = [[1, 2], [3, 4]];

const shallowCopy = [...nestedArray];

shallowCopy[0][0] = 99;

console.log(nestedArray);
console.log(shallowCopy);

function totalSum(...nums) {
    return nums.reduce((acc, curr) => acc + curr, 0);
}

console.log(totalSum(1, 2, 3, 4));

function average(...nums) {
    return totalSum(...nums) / nums.length;
}

console.log(average(10, 20, 30));

const arrayNumbers = [1, 2, 3, 4, 5];

const [first, ...rest] = arrayNumbers;

console.log(first);
console.log(rest);

const colors = ["red", "green", "blue", "yellow", "black"];

const [, , ...remainingColors] = colors;

console.log(remainingColors);

const person = {
    name: "Arham",
    age: 24,
    email: "arham@gmail.com",
    address: "Karachi"
};

const { name: personName, email, ...others } = person;

console.log(personName, email, others);

const student = {
    id: 1,
    name: "Ali",
    grades: "A",
    info: {
        age: 20,
        major: "CS"
    }
};

const {
    id,
    info: { major },
    ...restData
} = student;

console.log(id, major, restData);

const book = {
    title: "JS",
    author: "John",
    year: 2025
};

console.log(Object.keys(book));

const movie = {
    title: "Avengers",
    director: "Marvel",
    year: 2020
};

console.log(Object.values(movie));

console.log(Object.entries(movie));

function filterAndMap(arr, filterFn, mapFn) {
    return arr.filter(filterFn).map(mapFn);
}

console.log(
    filterAndMap(
        [1, 2, 3, 4, 5],
        n => n % 2 !== 0,
        n => n * n
    )
);

function greetUser(name, callback) {
    callback(`Hello ${name}`);
}

function printGreeting(message) {
    console.log(message);
}

greetUser("Arham", printGreeting);

function fetchData(callback) {
    setTimeout(() => {
        callback("Data fetched");
    }, 2000);
}

fetchData(console.log);

const add = (a, b) => a + b;

console.log(add(3, 5));

const squared = [1, 2, 3, 4, 5].map(n => n * n);

console.log(squared);

function outer() {
    let x = 10;

    function inner() {
        console.log(x);
    }

    inner();
}

outer();

function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter1 = createCounter();
const counter2 = createCounter();

counter1();
counter1();

counter2();

function greetPerson(name, greeting = "Hello") {
    console.log(`${greeting}, ${name}`);
}

greetPerson("Arham");
greetPerson("Arham", "Hi");

function calculateArea(width = 10, height = 5) {
    return width * height;
}

console.log(calculateArea());
console.log(calculateArea(20, 10));

console.log(
    [1, 2, 3, 4, 5].map(n => n * n)
);

console.log(
    ["apple", "banana", "cherry"].map(w => w.toUpperCase())
);

console.log(
    [1, 2, 3, 4, 5, 6].filter(n => n % 2 === 0)
);

console.log(
    ["apple", "banana", "date"].filter(w => w.length > 5)
);

[1, 2, 3, 4, 5].forEach(n => console.log(n));

["apple", "banana"].forEach(word =>
    console.log(word.length)
);

const total = [1, 2, 3, 4, 5].reduce(
    (acc, curr) => acc + curr,
    0
);

console.log(total);

const sentence = ["Hello", "world", "JavaScript"]
    .reduce((acc, curr) => acc + " " + curr);

console.log(sentence);

console.log(
    [1, 3, 5, 7, 8].some(n => n % 2 === 0)
);

console.log(
    ["apple", "banana", "date"]
        .some(w => w.length > 5)
);

console.log(
    [2, 4, 6, 8].every(n => n % 2 === 0)
);

console.log(
    ["elephant", "giraffe"]
        .every(w => w.length > 5)
);

console.log(
    [1, 3, 5, 7, 8].find(n => n % 2 === 0)
);

console.log(
    ["apple", "banana", "date"]
        .find(w => w.length > 5)
);

console.log(
    [1, 3, 5, 7, 8].findIndex(n => n % 2 === 0)
);

function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

delay(2000).then(() => {
    console.log("Hello, world!");
});

function fetchDataPromise() {
    return Promise.resolve({
        name: "Arham",
        age: 24
    });
}

fetchDataPromise()
    .then(data => console.log(data));

function fetchUserData() {
    return new Promise((resolve, reject) => {
        const user = { name: "Ali" };

        if (user.age) {
            resolve(user);
        } else {
            reject("Age property missing");
        }
    });
}

fetchUserData()
    .catch(err => console.log(err));

async function sayHello() {
    await delay(2000);
    console.log("Hello, world!");
}

sayHello();

async function getUserData() {
    try {
        const data = await fetchUserData();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

getUserData();

function fetchUser() {
    return Promise.resolve({
        id: 1,
        name: "Arham"
    });
}

function fetchPosts(userId) {
    return Promise.resolve([
        "Post 1",
        "Post 2"
    ]);
}

async function getUserAndPosts() {
    const user = await fetchUser();
    const posts = await fetchPosts(user.id);

    console.log(user);
    console.log(posts);
}

getUserAndPosts();

function apiCall() {
    return new Promise((resolve, reject) => {
        const delay = Math.random() * 2000;

        setTimeout(() => {
            resolve("API Data");
        }, delay);
    });
}

async function getData() {
    try {
        const data1 = await apiCall();
        console.log(data1);

        const data2 = await apiCall();
        console.log(data2);

        const data3 = await apiCall();
        console.log(data3);

    } catch (error) {
        console.log(error);
    }
}

getData();