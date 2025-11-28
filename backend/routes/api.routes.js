const router = require('express').Router();

// Импортируем все роуты
const authRouter = require('./auth.routes');
const userRouter = require('./users.routes');
const generationRouter = require('./generations.routes');
const wordRouter = require('./words.routes');

// Подключаем роуты
router.use('/auth', authRouter);
router.use('/users', userRouter);
router.use('/generations', generationRouter);
router.use('/words', wordRouter);

module.exports = router;