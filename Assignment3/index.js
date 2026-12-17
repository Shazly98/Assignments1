const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const usersFile = path.join(__dirname, "users.json");

app.use(express.json());

// read users from json file
function getUsers() {
  const data = fs.readFileSync(usersFile, "utf8");
  return JSON.parse(data);
}

// save users to json file
function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// 1) POST /user  => add user
app.post("/user", function (req, res) {
  const users = getUsers();
  const { name, age, email } = req.body;

  const emailExists = users.find(function (user) {
    return user.email === email;
  });

  if (emailExists) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const newUser = {
    id: users.length === 0 ? 1 : users[users.length - 1].id + 1,
    name: name,
    age: age,
    email: email,
  };

  users.push(newUser);
  saveUsers(users);

  res.status(201).json({ message: "User added", user: newUser });
});

// 5) GET /user  => get all users
app.get("/user", function (req, res) {
  const users = getUsers();
  res.status(200).json(users);
});

// 4) GET /user/getByName?name=John
// this route must be before /user/:id because getByName is not an id
app.get("/user/getByName", function (req, res) {
  const name = req.query.name;
  const users = getUsers();

  const user = users.find(function (u) {
    return u.name === name;
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

// 6) GET /user/filter?minAge=20
app.get("/user/filter", function (req, res) {
  const minAge = Number(req.query.minAge);
  const users = getUsers();

  const filtered = users.filter(function (user) {
    return user.age >= minAge;
  });

  res.status(200).json(filtered);
});

// 7) GET /user/:id  => get user by id
app.get("/user/:id", function (req, res) {
  const id = Number(req.params.id);
  const users = getUsers();

  const user = users.find(function (u) {
    return u.id === id;
  });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

// 2) PATCH /user/:id  => update user
app.patch("/user/:id", function (req, res) {
  const id = Number(req.params.id);
  const users = getUsers();

  const index = users.findIndex(function (user) {
    return user.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  if (req.body.name !== undefined) {
    users[index].name = req.body.name;
  }
  if (req.body.age !== undefined) {
    users[index].age = req.body.age;
  }
  if (req.body.email !== undefined) {
    users[index].email = req.body.email;
  }

  saveUsers(users);
  res.status(200).json({ message: "User updated", user: users[index] });
});

// 3) DELETE /user/:id  or  DELETE /user with id in body
app.delete("/user/:id?", function (req, res) {
  // id can come from params or from body
  const id = Number(req.params.id || req.body.id);
  const users = getUsers();

  const index = users.findIndex(function (user) {
    return user.id === id;
  });

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);
  saveUsers(users);

  res.status(200).json({ message: "User deleted" });
});

app.listen(PORT, function () {
  console.log("Server is running on port " + PORT);
});
