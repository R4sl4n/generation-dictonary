const UserService = require('../services/user.service');
const formatResponse = require('../utils/formatResponse');
const generateJWTTokens = require('../utils/generateJWTTokens');
const cookieConfig = require('../config/cookieConfig');
const bcrypt = require('bcrypt');

class UserController {
    // Регистрация
    static async signUp(req, res) {
        const { email, name, password } = req.body;

        // Простая валидация
        if (!email || !name || !password) {
            return res.status(400).json(formatResponse(400, 'Заполните все поля'));
        }

        if (password.length < 6) {
            return res.status(400).json(formatResponse(400, 'Пароль должен быть минимум 6 символов'));
        }

        try {
            const userFound = await UserService.getByEmail(email.toLowerCase());
            if (userFound) {
                return res.status(400).json(formatResponse(400, 'Пользователь с таким email уже существует'));
            }

            const newUser = await UserService.createUser({ 
                email: email.toLowerCase(), 
                name, 
                password 
            });
            
            const { accessToken, refreshToken } = generateJWTTokens({ user: newUser });

            return res
                .status(201)
                .cookie('refreshToken', refreshToken, cookieConfig)
                .json(formatResponse(201, 'Регистрация успешна', { user: newUser, accessToken }));
        } catch (error) {
            return res.status(500).json(formatResponse(500, 'Ошибка сервера', null, error.message));
        }
    }

    // Вход
    static async signIn(req, res) {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json(formatResponse(400, 'Введите email и пароль'));
        }

        try {
            const userWithPassword = await UserService.getUserWithPassword(email.toLowerCase());
            if (!userWithPassword) {
                return res.status(400).json(formatResponse(400, 'Неверный email или пароль'));
            }

            const isPasswordValid = await bcrypt.compare(password, userWithPassword.password);
            if (!isPasswordValid) {
                return res.status(400).json(formatResponse(400, 'Неверный email или пароль'));
            }

            const user = { ...userWithPassword };
            delete user.password;

            const { accessToken, refreshToken } = generateJWTTokens({ user });

            return res
                .status(200)
                .cookie('refreshToken', refreshToken, cookieConfig)
                .json(formatResponse(200, 'Вход выполнен', { user, accessToken }));
        } catch (error) {
            return res.status(500).json(formatResponse(500, 'Ошибка сервера', null, error.message));
        }
    }


    static signOut(req, res) {
        res.clearCookie('refreshToken').json(formatResponse(200, 'Выход выполнен'));
    }

    // eslint-disable-next-line consistent-return
    static async refreshTokens(req, res) {
        try {
            const {user} = res.locals;
            const userExists = await UserService.getUserById(user.id);
            
            if (!userExists) {
                return res.status(401)
                    .clearCookie('refreshToken')
                    .json(formatResponse(401, 'Пользователь не найден'));
            }

            const { accessToken: newAccessToken, refreshToken: newRefreshToken } = 
                generateJWTTokens({ user: userExists });

            return res
                .status(200)
                .cookie('refreshToken', newRefreshToken, cookieConfig)
                .json(formatResponse(200, 'Токены обновлены', { 
                    user: userExists, 
                    accessToken: newAccessToken 
                }));
        } catch (error) {
            res.status(401)
                .clearCookie('refreshToken')
                .json(formatResponse(401, 'Ошибка обновления токенов', null, error.message));
        }
    }

    // Переключить лайк на слове
    static async toggleLikeWord(req, res) {
        try {
            const userId = res.locals.user.id;
            const { wordId } = req.params;

            const result = await UserService.toggleWordLike(userId, wordId);
            res.json(formatResponse(200, 'Лайк обновлен', result));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Получить лайкнутые слова
    static async getLikedWords(req, res) {
        try {
            const userId = res.locals.user.id;
            const likedWords = await UserService.getUserLikedWords(userId);
            res.json(formatResponse(200, 'Понравившиеся слова', likedWords));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Получить профиль текущего пользователя
    static async getProfile(req, res) {
        try {
            const userId = res.locals.user.id;
            const user = await UserService.getUserById(userId);
            res.json(formatResponse(200, 'Профиль', user));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }
}

module.exports = UserController;