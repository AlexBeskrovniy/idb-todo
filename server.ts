import express from 'express';
import path from 'path';

const server = express();

const PORT = process.env.PORT || 4003;
const STATIC_DIR = path.join(__dirname, 'static');

server.use(express.static(STATIC_DIR));

server.get('/', (_, res) => {
    res.sendFile(path.join(STATIC_DIR, 'index.html'));
});

server.get('/about', (_, res) => {
    res.sendFile(path.join(STATIC_DIR, 'about.html'));
});

server.listen(PORT, () => {
    console.log(`Server started on \x1b[34mhttp://localhost:${PORT}\x1b[0m`);
});