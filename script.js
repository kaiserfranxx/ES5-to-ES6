const appName = "ES5 to ES6 Conversion";

let counter = 0;
counter += 3;

const greeting = (name) => {
    return `Hello ${name}`;
};

const shortGreeting = name => `Hello ${name}`;

const workerName = "Karl";
const job = "Professional Bum";
const message = `Welcome ${workerName}, you are a ${job}.`;

const user = {
    id:100,
    username:"administrator_12",
    role:"developer"
};

const {username, role} = user;

const numbers = [15, 25, 40];
const [first, second] = numbers;

const arr1 = [2, 4, 6];
const arr2 = [...arr1, 8, 10];

const userProfile = {
    name: "Alice",
    age: "15"
};

const updatedProfile = {
    ...userProfile,
    bestsubject: "Reading and Literature"
};

const multiplication = (a, b = 2) => {
    return a * b;
};

const output = document.getElementById("output");

output.innerHTML = `
<p><b>App Name: </b>${appName}</p>
<p><b>Counter: </b>${counter}</p>
<p><b>Greeting: </b>${greeting("User!")}</p>
<p><b>Short Greeting: </b>${shortGreeting("Learner!")}</p>
<p><b>Message: </b>${message}</p>
<p><b>Destructuring: </b>${username} - ${role}</p>
<p><b>Array Values: </b>${first}, ${second}</p>
<p><b>Spread Array: </b>${arr2.join(", ")}</p>
<p><b>Spread Object Best Subject: </b>${updatedProfile.bestsubject}</p>
<p><b>Multiplication of Default Parameters: </b>${multiplication(5)}</p>
`