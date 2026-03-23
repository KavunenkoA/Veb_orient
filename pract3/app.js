import http from 'http';

let tasks = [
    { id: 1, title: "Вивчити основи Node.js" }
];

const server = http.createServer((req, res) => {
    const { method, url } = req;
    res.setHeader('Content-Type', 'application/json');

    // GET /tasks - Отримання всіх задач
    if (method === 'GET' && url === '/tasks') {
        res.writeHead(200);
        res.end(JSON.stringify(tasks));
    } 

    // GET /tasks/:id - Перегляд конкретної задачі
    else if (method === 'GET' && url.startsWith('/tasks/')) {
        const id = parseInt(url.split('/')[2]);
        const task = tasks.find(t => t.id === id);
        if (task) {
            res.end(JSON.stringify(task));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Task not found" }));
        }
    }

    // POST /tasks - Додавання задачі
    else if (method === 'POST' && url === '/tasks') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            const { title } = JSON.parse(body);
            const newTask = { id: tasks.length + 1, title };
            tasks.push(newTask);
            res.writeHead(201);
            res.end(JSON.stringify(newTask));
        });
    }

    // DELETE /tasks/:id - Видалення
    else if (method === 'DELETE' && url.startsWith('/tasks/')) {
        const id = parseInt(url.split('/')[2]);
        tasks = tasks.filter(t => t.id !== id);
        res.writeHead(204);
        res.end();
    }
    
    // PATCH /tasks/:id - Оновлення
    else if (method === 'PATCH' && url.startsWith('/tasks/')) {
        const id = parseInt(url.split('/')[2]);
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            const { title } = JSON.parse(body);
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.title = title;
                res.end(JSON.stringify(task));
            } else {
                res.writeHead(404);
                res.end(JSON.stringify({ message: "Not found" }));
            }
        });
    }

    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server.listen(3000, () => console.log('API Server running on http://localhost:3000'));