// Реалізація EXPRESS сервера відповідно до завдання, описаного у файлі ASSIGNMENT.md

// Імпортуємо необхідні модулі
import express from 'express';
import {userRouter} from './routes/users.mjs';
import {articleRouter} from './routes/articles.mjs';
import {rootRouter} from './routes/root.mjs';

// Створюємо EXPRESS сервер
const PORT = 3000;
const app = express();

// Middleware для парсингу JSON
app.use(express.json());

app.use('/', rootRouter);
app.use('/users', userRouter);
app.use('/articles', articleRouter);

// Глобальні обробники помилок
// Обробка неіснуючих маршрутів (404)
app.use((req, res) =>res.status(404).send('Not Found'));

// Глобальна обробка помилок (500)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal Server Error');
});

// Запуск сервера
const server = app.listen(PORT,() => {console.log(`Сервер запущено на порту ${PORT}`);});

// Експорт для тестів
export {server, app};
