import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

const server = http.createServer((req, res) => {
    let filePath = '';

    // Маршрутизація (Routing)
    if (req.url === '/' || req.url === '/home') {
        filePath = path.join(__dirname, 'pages', 'home.html');
    } else if (req.url === '/contact') {
        filePath = path.join(__dirname, 'pages', 'contact.html');
    } else {
        // Обробка 404 помилки
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Сторінку не знайдено');
        return;
    }

    // Читання файлу та відправка клієнту
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Сервер працює на http://localhost:${PORT}`);
});