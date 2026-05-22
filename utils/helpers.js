import fs from "fs";

export const readUsers = () => {
  return JSON.parse(fs.readFileSync("./data/users.json", "utf-8"));
};

export const writeUsers = (users) => {
  fs.writeFileSync("./data/users.json", JSON.stringify(users, null, 2));
};

export const sendResponse = (
  res,
  statusCode,
  success,
  message,
  data = null,
) => {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
  });

  res.end(
    JSON.stringify(
      {
        success,
        statusCode,
        message,
        data,
      },
      null,
      2,
    ),
  );
};
