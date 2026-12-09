
// Part1: Node Internals (3 Grades):
// 1. What is the Node.js Event Loop? (0.5 Grade)
// The Event Loop allows Node.js to perform asynchronous operations without blocking the main thread. It manages callbacks and executes them when they are ready and the call stack is empty.

// 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)

// Libuv is a C library that provides the Event Loop, Thread Pool, and asynchronous I/O operations in Node.js.

// 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)

// Node.js uses Libuv to handle asynchronous operations through the operating system or the Thread Pool. When an operation is completed, its callback becomes ready for execution.

// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)

// - Call Stack: Executes JavaScript functions.
// - Event Queue: Stores callbacks waiting to be executed.
// - Event Loop: Manages the execution of callbacks when the Call Stack is empty.

// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)

// The Thread Pool is a group of background threads used by Libuv to handle operations such as file system and cryptography operations.

// The default size is 4 threads. It can be changed using the UV_THREADPOOL_SIZE environment variable.

// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution? (0.5 Grade)

// Blocking: Stops the execution of other JavaScript code until the current operation finishes.

// Non-Blocking: Allows other code to continue executing while an asynchronous operation is being processed.


// Part2: Simple CRUD Operations Using Express.js:

// ı.For all the following tasks, you must use the fs module to read and write data from a JSON file (e.g., users.json). Do not store or manage data using arrays. (1 Grades)
// 1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1Grades)
// o URL: POST /user

const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const app = express();

app.use(express.json());

const filePath = path.join(__dirname, "users.json");

app.post("/user", (req, res) => {
  const { name, age, email } = req.body;

  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const existingUser = users.find((user) => user.email === email);

  if (existingUser) {
    return res.status(409).json({
      message: "Email already exists",
    });
  }

  users.push({
    id: Date.now(),
    name,
    age,
    email,
  });

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return res.status(201).json({
    message: "User added successfully",
  });
});


// 2. Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)
// Note:Remember to update the corresponding values in the JSON file
// o URL: PATCH /user/:id

// 2. Create an API that updates an existing user's name, age, or email by their ID.
// The user ID should be retrieved from the params. (1 Grade)
// Note: Remember to update the corresponding values in the JSON file
// o URL: PATCH /user/:id

app.patch("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, age, email } = req.body;

  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  if (email !== undefined) user.email = email;

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return res.status(200).json({
    message: "User updated successfully",
  });
});

// 3. Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file
// o URL: DELETE /user{/:id}

// 3. Create an API that deletes a User by ID.
// The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file
// o URL: DELETE /user{/:id}

app.delete("/user{/:id}", (req, res) => {
  const id = Number(req.params.id ?? req.body?.id);

  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  users.splice(index, 1);

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return res.status(200).json({
    message: "User deleted successfully",
  });
});

// 4. Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
// o URL: GET /user/getByName


app.get("/user/getByName", (req, res) => {
  const { name } = req.query;

  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const user = users.find((user) => user.name === name);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json(user);
});

// 5. Create an API that gets all users from the JSON file. (0.5 Grade)
// o URL: GET /user


app.get("/user", (req, res) => {
  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  return res.status(200).json(users);
});

// 6. Create an API that filters users by minimum age. (1 Grade)
// o URL: GET /user/filter

app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.minAge);

  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const filteredUsers = users.filter((user) => user.age >= minAge);

  if (filteredUsers.length === 0) {
    return res.status(404).json({
      message: "No users found",
    });
  }

  return res.status(200).json(filteredUsers);
});

// 7. Create an API that gets User by ID. (0.5 Grade)
// o URL: GET /user/:id
// o Output :

app.get("/user/:id", (req, res) => {
  const id = Number(req.params.id);

  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  return res.status(200).json(user);
});


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});