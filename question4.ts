import express from "express";

const app = express();
app.use(express.json());

app.get("/loginAdmin", (_req, res) => {
  res.cookie("role", "admin");
  res.json("Admin LoggedIn");
});

app.get("/loginClient", (_req, res) => {
  res.cookie("role", "client");
  res.json("Client LoggedIn");
});

app.get("/dashboard", (req, res) => {
  const cookieHeader = req.headers.cookie || "";
  const cookies = cookieHeader.split(";").map((item) => item.trim());
  const roleCookie = cookies.find((item) => item.startsWith("role="));
  const role = roleCookie ? roleCookie.split("=")[1] : "";

  if (role === "admin") {
    res.json("Welcome Admin");
    return;
  }

  if (role === "client") {
    res.json("Welcome Client");
    return;
  }

  res.status(401).json("Unauthorised");
});

app.get("/logout", (_req, res) => {
  res.clearCookie("role");
  res.json("Session Destroyed");
});

app.listen(3099, () => {
  console.log("Question 4 server running on http://localhost:3099");
});
