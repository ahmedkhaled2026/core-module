const http = require("http");
const fs = require("fs");

function readUsers() {
  const data = fs.readFileSync("users.json", "utf-8");
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const parts = req.url.split("/");
  const route = parts[1];
  const id = parts[2];

  if (route !== "user") {
    return sendJson(res, 404, { message: "Route not found." });
  }

  // POST /user
  if (req.method === "POST" && !id) {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const newUser = JSON.parse(body);
      const users = readUsers();

      for (let i = 0; i < users.length; i++) {
        if (users[i].email === newUser.email) {
          return sendJson(res, 409, { message: "Email already exists." });
        }
      }

      let newId = 1;
      if (users.length > 0) {
        newId = users[users.length - 1].id + 1;
      }

      users.push({
        id: newId,
        name: newUser.name,
        age: newUser.age,
        email: newUser.email,
      });
      saveUsers(users);
      sendJson(res, 201, { message: "User added successfully." });
    });
  }

  // PATCH /user/id
  else if (req.method === "PATCH" && id) {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      const newData = JSON.parse(body);
      const users = readUsers();
      const index = users.findIndex((u) => u.id === Number(id));

      if (index === -1) {
        return sendJson(res, 404, { message: "User ID not found." });
      }

      if (newData.name) users[index].name = newData.name;
      if (newData.age) users[index].age = newData.age;
      if (newData.email) users[index].email = newData.email;
      saveUsers(users);

      const keys = Object.keys(newData);
      if (keys.length === 1) {
        sendJson(res, 200, { message: "User " + keys[0] + " updated successfully." });
      } else {
        sendJson(res, 200, { message: "User updated successfully." });
      }
    });
  }

  // DELETE /user/id
  else if (req.method === "DELETE" && id) {
    const users = readUsers();
    const index = users.findIndex((u) => u.id === Number(id));

    if (index === -1) {
      return sendJson(res, 404, { message: "User ID not found." });
    }

    users.splice(index, 1);
    saveUsers(users);
    sendJson(res, 200, { message: "User deleted successfully." });
  }

  // GET /user
  else if (req.method === "GET" && !id) {
    const users = readUsers();
    sendJson(res, 200, users);
  }

  // GET /user/:id
  else if (req.method === "GET" && id) {
    const users = readUsers();
    const user = users.find((u) => u.id === Number(id));

    if (!user) {
      return sendJson(res, 404, { message: "User not found." });
    }

    sendJson(res, 200, user);
  }

  else {
    sendJson(res, 404, { message: "Route not found." });
  }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
