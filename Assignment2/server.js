const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;
const usersFile = path.join(__dirname, "users.json");

// helper to read users from json file
function getUsers() {
  const data = fs.readFileSync(usersFile, "utf8");
  return JSON.parse(data);
}

// helper to save users to json file
function saveUsers(users) {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// helper to get body from request
function getBody(req, callback) {
  let body = "";
  req.on("data", function (chunk) {
    body += chunk;
  });
  req.on("end", function () {
    try {
      const data = JSON.parse(body);
      callback(null, data);
    } catch (err) {
      callback(err, null);
    }
  });
}

const server = http.createServer(function (req, res) {
  res.setHeader("Content-Type", "application/json");

  // 1) POST /user  => add new user
  if (req.method === "POST" && req.url === "/user") {
    getBody(req, function (err, body) {
      if (err) {
        res.statusCode = 400;
        res.end(JSON.stringify({ message: "Invalid JSON" }));
        return;
      }

      const users = getUsers();

      // check if email already exists
      const emailExists = users.find(function (user) {
        return user.email === body.email;
      });

      if (emailExists) {
        res.statusCode = 400;
        res.end(JSON.stringify({ message: "Email already exists" }));
        return;
      }

      const newUser = {
        id: users.length === 0 ? 1 : users[users.length - 1].id + 1,
        name: body.name,
        age: body.age,
        email: body.email,
      };

      users.push(newUser);
      saveUsers(users);

      res.statusCode = 201;
      res.end(JSON.stringify({ message: "User added", user: newUser }));
    });
    return;
  }

  // 2) PATCH /user/:id  => update user
  if (req.method === "PATCH" && req.url.startsWith("/user/")) {
    const id = Number(req.url.split("/")[2]);

    getBody(req, function (err, body) {
      if (err) {
        res.statusCode = 400;
        res.end(JSON.stringify({ message: "Invalid JSON" }));
        return;
      }

      const users = getUsers();
      const index = users.findIndex(function (user) {
        return user.id === id;
      });

      if (index === -1) {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "User not found" }));
        return;
      }

      // update only the fields that came in body
      if (body.name !== undefined) {
        users[index].name = body.name;
      }
      if (body.age !== undefined) {
        users[index].age = body.age;
      }
      if (body.email !== undefined) {
        users[index].email = body.email;
      }

      saveUsers(users);

      res.statusCode = 200;
      res.end(JSON.stringify({ message: "User updated", user: users[index] }));
    });
    return;
  }

  // 3) DELETE /user/:id  => delete user
  if (req.method === "DELETE" && req.url.startsWith("/user/")) {
    const id = Number(req.url.split("/")[2]);
    const users = getUsers();

    const index = users.findIndex(function (user) {
      return user.id === id;
    });

    if (index === -1) {
      res.statusCode = 404;
      res.end(JSON.stringify({ message: "User not found" }));
      return;
    }

    users.splice(index, 1);
    saveUsers(users);

    res.statusCode = 200;
    res.end(JSON.stringify({ message: "User deleted" }));
    return;
  }

  // 4) GET /user  => get all users
  if (req.method === "GET" && req.url === "/user") {
    const users = getUsers();
    res.statusCode = 200;
    res.end(JSON.stringify(users));
    return;
  }

  // 5) GET /user/:id  => get user by id
  if (req.method === "GET" && req.url.startsWith("/user/")) {
    const id = Number(req.url.split("/")[2]);
    const users = getUsers();

    const user = users.find(function (u) {
      return u.id === id;
    });

    if (!user) {
      res.statusCode = 404;
      res.end(JSON.stringify({ message: "User not found" }));
      return;
    }

    res.statusCode = 200;
    res.end(JSON.stringify(user));
    return;
  }

  // if route not found
  res.statusCode = 404;
  res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(PORT, function () {
  console.log("Server is running on port " + PORT);
});
