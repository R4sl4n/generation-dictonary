const WordService = require('../services/word.service');
const formatResponse = require('../utils/formatResponse');

class WordController {
    // Получить все слова
    static async getAllWords(req, res) {
        try {
            const { search, sort, limit } = req.query;
            const words = await WordService.getAllWords({ search, sort, limit });
            res.json(formatResponse(200, 'Все слова', words));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Получить одно слово
    static async getWordById(req, res) {
        try {
            const { id } = req.params;
            const word = await WordService.getWordById(id);
            
            if (!word) {
                return res.status(404).json(formatResponse(404, 'Слово не найдено'));
            }

            res.json(formatResponse(200, 'Слово', word));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Создать новое слово
    static async createWord(req, res) {
        try {
            const userId = res.locals.user.id;
            const { word, definition, example, generationId } = req.body;

            if (!word || !definition || !generationId) {
                return res.status(400).json(formatResponse(400, 'Заполните обязательные поля'));
            }

            const wordData = {
                word,
                definition,
                example,
                generationId,
                authorId: userId,
                status: 'pending'
            };

            const newWord = await WordService.createWord(wordData);
            res.status(201).json(formatResponse(201, 'Слово отправлено на модерацию', newWord));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Получить популярные слова
    static async getPopularWords(req, res) {
        try {
            const { limit = 10 } = req.query;
            const words = await WordService.getPopularWords(parseInt(limit));
            res.json(formatResponse(200, 'Популярные слова', words));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Проверить лайкнул ли пользователь слово
    static async checkWordLike(req, res) {
        try {
            const userId = res.locals.user.id;
            const { id } = req.params;

            const isLiked = await WordService.checkUserLikedWord(userId, id);
            res.json(formatResponse(200, 'Статус лайка', { liked: isLiked }));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // === АДМИНСКИЕ МЕТОДЫ ===

    // Получить слова на модерации
    static async getPendingWords(req, res) {
        try {
            const words = await WordService.getPendingWords();
            res.json(formatResponse(200, 'Слова на модерации', words));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Одобрить слово
    static async approveWord(req, res) {
        try {
            const { id } = req.params;
            const word = await WordService.updateWordStatus(id, 'approved');
            res.json(formatResponse(200, 'Слово одобрено', word));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }

    // Отклонить слово
    static async rejectWord(req, res) {
        try {
            const { id } = req.params;
            const word = await WordService.updateWordStatus(id, 'rejected');
            res.json(formatResponse(200, 'Слово отклонено', word));
        } catch (error) {
            res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
        }
    }
}

module.exports = WordController;