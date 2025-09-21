import {Router} from 'express';

const rootRouter = Router();

// Маршрут для root
rootRouter.get('/', (req, res) => {res.status(200).send('Get root route');});

export {rootRouter};