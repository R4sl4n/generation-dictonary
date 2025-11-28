const db = require('../src/db/models');
const { Word, Generation, User, UserWord } = db;
const { Op } = require('sequelize');


class WordService {
    static async getAllWords(options = {}) {
        const where = { status: 'approved' };
        
        if (options.search) {
            where.word = { [Op.iLike]: `%${options.search}%` };
        }

        let order = [['createdAt', 'DESC']];
        if (options.sort === 'likes') {
            order = [['likesCount', 'DESC']];
        } else if (options.sort === 'alphabet') {
            order = [['word', 'ASC']];
        }

        const words = await Word.findAll({
            where,
            order,
            include: [
                { model: Generation, as: 'generation' },
                { model: User, as: 'author', attributes: ['id', 'name'] }
            ],
            limit: options.limit
        });

        return words.map(word => word.get({ plain: true }));
    }

    static async getWordById(id) {
        const word = await Word.findByPk(id, {
            include: [
                { model: Generation, as: 'generation' },
                { model: User, as: 'author', attributes: ['id', 'name'] }
            ]
        });
        return word ? word.get({ plain: true }) : null;
    }

    static async createWord(wordData) {
        const word = await Word.create(wordData);
        const fullWord = await Word.findByPk(word.id, {
            include: [
                { model: Generation, as: 'generation' },
                { model: User, as: 'author', attributes: ['id', 'name'] }
            ]
        });
        return fullWord.get({ plain: true });
    }

    static async updateWordStatus(id, status) {
        const word = await Word.findByPk(id);
        if (!word) throw new Error('Слово не найдено');

        word.status = status;
        await word.save();

        const updatedWord = await Word.findByPk(id, {
            include: [
                { model: Generation, as: 'generation' },
                { model: User, as: 'author', attributes: ['id', 'name'] }
            ]
        });

        return updatedWord.get({ plain: true });
    }

    static async getPopularWords(limit = 10) {
        const words = await Word.findAll({
            where: { status: 'approved' },
            order: [['likesCount', 'DESC']],
            limit,
            include: [
                { model: Generation, as: 'generation' },
                { model: User, as: 'author', attributes: ['id', 'name'] }
            ]
        });

        return words.map(word => word.get({ plain: true }));
    }

    static async getPendingWords() {
        const words = await Word.findAll({
            where: { status: 'pending' },
            include: [
                { model: Generation, as: 'generation' },
                { model: User, as: 'author', attributes: ['id', 'name'] }
            ]
        });

        return words.map(word => word.get({ plain: true }));
    }

    static async checkUserLikedWord(userId, wordId) {
        const userWord = await UserWord.findOne({
            where: { userId, wordId }
        });
        return !!userWord;
    }
}

module.exports = WordService;