const express = require('express');
const app = express();
const PORT = 3000;
// Middleware สาํ หรบัอา่ นขอ้ มลู JSON จาก Request Body
app.use(express.json());
// ขอ้ มลูจําลองในหน่วยความจํา
let tasks = [
    { id: 1, title: 'Setup Git Repository', completed: true },
    { id: 2, title: 'Build Express REST API', completed: false }
];
// 1. Health Check Endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', student_id: '<ใส่รหสันสิติของตนเอง>' });
});
// 2. ดงึรายการงานทงหมด ัÊ (GET)
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});
// 3. เพิมรายการงานใหม่ É (POST)
app.post('/api/tasks', (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const newTask = {
        id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
        title,
        completed: false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});