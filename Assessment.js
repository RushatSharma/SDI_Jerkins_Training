const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());


let students = [
    { id: 1, name: "A", mobileno: 8978735498, address: "ABC", age: 20 },
    { id: 2, name: "B", mobileno: 7873547890, address: "BCD", age: 25 }
];

app.get('/students', (req, res) => {
    res.json(students);
});

app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id); 
    const student = students.find(s => s.id === id);

    if (student) {
        res.json(student);
    } else {
        res.status(404).send('Student not found');
    }
});

app.post('/students', (req, res) => {
    const newStudent = req.body; 
    students.push(newStudent);
    res.status(201).send({ message: "Student added successfully", student: newStudent });
});

app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index !== -1) {
        students[index] = { ...students[index], ...req.body };
        res.send({ message: "Student updated", student: students[index] });
    } else {
        res.status(404).send('Student not found');
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});