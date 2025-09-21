import {Router} from 'express';
import {isValidUserId,isValidUserData} from '../validation/validation.mjs';

export const userRouter = Router();

// Маршрути для users
userRouter.get('/', (req, res) => {res.status(200).send('Get users route');});

userRouter.post('/', (req, res) => {
  if (!isValidUserData(req.body)) {return res.status(400).send('Bad Request');}
  res.status(201).send('Post users route');
});

// Маршрути для users/:userId
userRouter.get('/:userId', (req, res) => {
  const {userId} = req.params;
  if (!isValidUserId(userId)) {return res.status(404).send('Not Found');}
  res.status(200).send(`Get user by Id route: ${userId}`);
});

userRouter.put('/:userId', (req, res) => {
  const {userId} = req.params;
  if (!isValidUserId(userId)) {return res.status(404).send('Not Found');}
  if (!isValidUserData(req.body)) {return res.status(400).send('Bad Request');}
  res.status(200).send(`Put user by Id route: ${userId}`);
});

userRouter.delete('/:userId', (req, res) => {
  const {userId} = req.params;
  if (!isValidUserId(userId)) {return res.status(404).send('Not Found');}
  res.status(204).send();
});

export {userRouter};