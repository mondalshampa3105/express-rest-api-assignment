const express = require("express");

const app = express();

app.use(express.json());

const PORT = 4001;
app.use((err, req, res, next) => {

    console.error(err);

    res.status(500).json({
        message: "Something went wrong"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
let students = [
    {
        id: 1,
        name: "Shampa"
    },
    {
        id: 2,
        name: "Sweta"
    }
];
app.get("/students", (req, res) => {
    res.json(students);
});
app.post("/students", (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});
app.put("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(
        s => s.id === id
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;

    res.json(student);
});
app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(
        student => student.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted"
    });
});