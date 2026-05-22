import http from "http";

import { readUsers, writeUsers, sendResponse } from "./utils/helpers.js";

const PORT = 3000;

const server = http.createServer((req, res) => {
  const method = req.method;

  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);

  const pathname = parsedUrl.pathname;

  if (method === "GET" && pathname === "/users") {
    const users = readUsers();

    return sendResponse(res, 200, true, "Users fetched successfully", users);
  }

  if (method === "GET" && pathname.startsWith("/users/")) {
    const id = Number(pathname.split("/")[2]);

    const users = readUsers();

    const user = users.find((user) => user.id === id);

    if (!user) {
      return sendResponse(res, 404, false, "User not found");
    }

    return sendResponse(res, 200, true, "User fetched successfully", user);
  }

  if (method === "POST" && pathname === "/users") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const newUser = JSON.parse(body);

        if (!newUser.name || !newUser.email) {
          return sendResponse(res, 400, false, "Name and email are required");
        }

        const users = readUsers();

        const emailExists = users.find((user) => user.email === newUser.email);

        if (emailExists) {
          return sendResponse(res, 409, false, "Email already exists");
        }

        const user = {
          id: users.length ? users[users.length - 1].id + 1 : 1,

          name: newUser.name,

          email: newUser.email,
        };

        users.push(user);

        writeUsers(users);

        return sendResponse(res, 201, true, "User created successfully", user);
      } catch {
        return sendResponse(res, 500, false, "Invalid JSON data");
      }
    });

    return;
  }

  if (method === "PUT" && pathname.startsWith("/users/")) {
    const id = Number(pathname.split("/")[2]);

    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const updatedData = JSON.parse(body);

        const users = readUsers();

        const userIndex = users.findIndex((user) => user.id === id);

        if (userIndex === -1) {
          return sendResponse(res, 404, false, "User not found");
        }

        if (updatedData.email) {
          const emailExists = users.find(
            (user) => user.email === updatedData.email && user.id !== id,
          );

          if (emailExists) {
            return sendResponse(res, 409, false, "Email already exists");
          }
        }

        users[userIndex] = {
          ...users[userIndex],
          ...updatedData,
        };

        writeUsers(users);

        return sendResponse(
          res,
          200,
          true,
          "User updated successfully",
          users[userIndex],
        );
      } catch {
        return sendResponse(res, 500, false, "Invalid JSON data");
      }
    });

    return;
  }

  if (method === "DELETE" && pathname.startsWith("/users/")) {
    const id = Number(pathname.split("/")[2]);

    const users = readUsers();

    const userExists = users.find((user) => user.id === id);

    if (!userExists) {
      return sendResponse(res, 404, false, "User not found");
    }

    const filteredUsers = users.filter((user) => user.id !== id);

    writeUsers(filteredUsers);

    return sendResponse(res, 200, true, "User deleted successfully");
  }

  if (
    pathname.startsWith("/users") &&
    !["GET", "POST", "PUT", "DELETE"].includes(method)
  ) {
    return sendResponse(res, 405, false, "Method not allowed");
  }

  return sendResponse(res, 404, false, "Route not found");
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
