import http from 'node:http'; 
import chalk from 'chalk';    

http.createServer((req, res) => {
    const now = new Date().toISOString(); 
    console.log(chalk.green(`[${req.method}] ${req.url} -> 200`));
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World');
})
.listen(3000, () => {
    console.log(chalk.blue('Server: http://localhost:3000'));
});
// дуже важлива зміна 