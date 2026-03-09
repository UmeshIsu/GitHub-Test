import type { Request, Response } from 'express';

const tasks = [
    { id: 1, title: 'Learn React Native', status: 'pending' },
    { id: 2, title: 'Build Task Manager', status: 'in-progress' },
    { id: 3, title: 'Simulate Merge Conflict', status: 'pending' },
];

export const getTasks = (req: Request, res: Response) => {
    res.json(tasks);
};
