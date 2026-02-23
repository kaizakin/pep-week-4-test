import express from "express";

type Student = {
  id: number;
  name: string;
  age: number;
  course: string;
};

let students: Student[] = [
  { id: 1, name: "Alice", age: 21, course: "Math" },
  { id: 2, name: "Bob", age: 22, course: "Physics" }
];

const app = express();
app.use(express.json());

app.post("/students", (req, res) => {
  const id = students.length ? students[students.length - 1]!.id + 1 : 1;
  const student: Student = {
    id: id,
    name: req.body.name,
    age: req.body.age,
    course: req.body.course
  };
  students.push(student);
  res.status(201).json(student);
});

app.get("/students", (_req, res) => {
  res.json(students);
});

app.get("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);
  if (!student) {
    res.status(404).json({ message: "Student not found" });
    return;
  }
  res.json(student);
});

app.put("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    res.status(404).json({ message: "Student not found" });
    return;
  }

  students[index] = {
    id: id,
    name: req.body.name,
    age: req.body.age,
    course: req.body.course
  };
  res.json(students[index]);
});

app.delete("/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    res.status(404).json({ message: "Student not found" });
    return;
  }

  const deleted = students[index];
  students.splice(index, 1);
  res.json(deleted);
});

app.listen(3000, () => {
  console.log("Question 1 server running on http://localhost:3000");
});
