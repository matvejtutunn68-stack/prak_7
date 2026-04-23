import http from 'node:http'; // нативний HTTP-модуль
import chalk from 'chalk';    // бібліотека для кольорового виводу

// створюємо сервер і одразу обробник запитів
http.createServer((req, res) => {
    const now = new Date().toISOString(); // поточний час у форматі ISO

    // лог кожного запиту (зелений = успіх)
    console.log(chalk.green(`[${req.method}] ${req.url} -> 200`));

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World');
})
.listen(3000, () => {
    console.log(chalk.blue('Server: http://localhost:3000'));
});