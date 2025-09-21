import {Router} from 'express';
import {isValidArticleId, isValidArticleData} from '../validation/validation.mjs';

export const articleRouter = Router();

// Маршрути для articles
articleRouter.get('/', (req, res) => {res.status(200).send('Get articles route');});

articleRouter.post('/', (req, res) => {
  if (!isValidArticleData(req.body)) {return res.status(400).send('Bad Request');}
  res.status(201).send('Post articles route');
});

// Маршрути для articles/:articleId
articleRouter.get('/:articleId', (req, res) => {
  const {articleId} = req.params;
  if (!isValidArticleId(articleId)) {return res.status(404).send('Not Found');}
  res.status(200).send(`Get article by Id route: ${articleId}`);
});

articleRouter.put('/:articleId', (req, res) => {
  const {articleId} = req.params;
  if (!isValidArticleId(articleId)) {return res.status(404).send('Not Found');}
  if (!isValidArticleData(req.body)) {return res.status(400).send('Bad Request');}
  res.status(200).send(`Put article by Id route: ${articleId}`);
});

articleRouter.delete('/:articleId', (req, res) => {
  const {articleId} = req.params;
  if (!isValidArticleId(articleId)) {return res.status(404).send('Not Found');}
  res.status(204).send();
});

export {articleRouter};