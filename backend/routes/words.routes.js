const router = require('express').Router();
const WordController = require('../controllers/word.controller'); // убери s если файл word.controller.js
const verifyAccessToken = require('../middleware/verifyAccessToken');
const { isAdmin } = require('../middleware/checkRole');

// Публичные роуты
router.get('/', WordController.getAllWords);
router.get('/popular', WordController.getPopularWords);
router.get('/:id', WordController.getWordById);

// Роуты для авторизованных пользователей
router.post('/', verifyAccessToken, WordController.createWord);
router.get('/:id/like-status', verifyAccessToken, WordController.checkWordLike);

// Админские роуты (модерация)
router.get('/admin/pending', verifyAccessToken, isAdmin, WordController.getPendingWords);
router.patch('/admin/:id/approve', verifyAccessToken, isAdmin, WordController.approveWord);
router.patch('/admin/:id/reject', verifyAccessToken, isAdmin, WordController.rejectWord);

module.exports = router;