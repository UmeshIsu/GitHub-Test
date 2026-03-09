import express from 'express';
import tasksRouter from './routes/tasks.js';

const app = express();
const port = process.env.PORT || 3000;

// simple cors middleware for local testing
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    next();
});

app.use(express.json());

app.use('/tasks', tasksRouter);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
