const router = require('express').Router();
const UserController = require('../controllers/user.controllers'); // добавь s
const verifyAccessToken = require('../middleware/verifyAccessToken');

// Профиль пользователя
router.get('/profile/me', verifyAccessToken, UserController.getProfile);

// Лайкнутые слова
router.get('/words/liked', verifyAccessToken, UserController.getLikedWords);
router.post('/words/:wordId/like', verifyAccessToken, UserController.toggleLikeWord);

module.exports = router;