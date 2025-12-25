// callback -- Handles Asynchronous operations,
function HtmlLearn(callback) {
  console.log("Learn Html");
  callback();
}
function cssLearn(callback) {
  console.log("Learn CSS");
  callback();
}
function JSLearn() {
  console.log("Learn JS");
}
HtmlLearn(() => cssLearn(JSLearn));

// Promises -- to handle asyncronous operations | leads to promise chaining

function HtmlLearn() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Html Learn");
    }, 3000);
  });
}

function cssLearn() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("CSS Learn");
    }, 2000);
  });
}
function JSLearn() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("JS Learn");
    }, 1000);
  });
}

HtmlLearn()
  .then((res) => {
    console.log(res);
    return cssLearn();
  })
  .then((res) => {
    console.log(res);
    return JSLearn();
  })
  .then((res) => console.log(res))
  .catch((err) => console.log(err));

//   Promise.all --> resolves in the form of array, rejevts for first rejection

function HtmlLearn() {
  return new Promise((resolve) => setTimeout(() => resolve("HTML Done"), 3000));
}

function CssLearn() {
  return new Promise((resolve) => setTimeout(() => resolve("CSS Done"), 2000));
}

function JsLearn() {
  return new Promise((resolve) => setTimeout(() => resolve("JS Done"), 1000));
}

Promise.all([HtmlLearn(), CssLearn(), JsLearn()])
  .then((results) => {
    console.log(results);
  })
  .catch((err) => console.error(err));

//   promise.race() --> resolve for first settle promise

function HtmlLearn() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("HTML Learned"), 3000);
  });
}

function CssLearn() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("CSS Learned"), 2000);
  });
}

function JsLearn() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("JS Learned"), 1000);
  });
}

Promise.race([HtmlLearn(), CssLearn(), JsLearn()])
  .then((result) => {
    console.log("Winner:", result);
  })
  .catch((err) => {
    console.log("Error:", err);
  });

// async & await  async write a promise & await wait for a promise

async function getUsers(params) {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await response.json();
  console.log(data);
}
getUsers();
