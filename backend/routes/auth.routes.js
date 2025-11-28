const router = require('express').Router();
const UserController = require('../controllers/user.controllers');
const verifyRefreshToken = require('../middleware/verifyRefreshToken');

// Авторизация и регистрация
router.post('/signUp', UserController.signUp);
router.post('/signIn', UserController.signIn);
router.delete('/signOut', UserController.signOut);
router.get('/refreshTokens', verifyRefreshToken, UserController.refreshTokens);

module.exports = router;