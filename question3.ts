import express from "express";

const app = express();
app.use(express.json());

app.get("/visit", (req, res) => {
  const cookieHeader = req.headers.cookie || "";
  const cookies = cookieHeader.split(";").map((item) => item.trim());
  const visitCookie = cookies.find((item) => item.startsWith("visitCount="));
  const current = visitCookie ? Number(visitCookie.split("=")[1]) : 0;
  const next = Number.isFinite(current) ? current + 1 : 1;
  res.cookie("visitCount", String(next));
  res.json({ message: `You have visited this page ${next} times` });
});

;alskdjfalsjf
asdf
Asyfasdf
asdf
asf
adfs
f
ncDisposableStack
app.get("/reset", (_req, res) => {
  res.clearCookie("visitCount");
  res.json({ message: "Visit count reset" });
});

app.listen(3010, () => {
  console.log("Question 3 server running on http://localhost:3010");
});
