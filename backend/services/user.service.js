const db = require('../src/db/models');
const { User, Word, UserWord } = db;

class UserService {
    static async getAllUsersWithoutMeta() {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        });
        return users.map(user => user.get({ plain: true }));
    }

    static async getByEmail(email) { 
        const user = await User.findOne({ 
            where: { email },
            attributes: { exclude: ['password'] }
        });
        return user ? user.get({ plain: true }) : null;
    }

    static async getUserById(id) {
        const user = await User.findByPk(id, {
            attributes: { exclude: ['password'] }
        });
        return user ? user.get({ plain: true }) : null;
    }

    static async getUserWithPassword(email) {
        const user = await User.findOne({ where: { email } });
        return user ? user.get({ plain: true }) : null;
    }

    static async createUser({ name, email, password }) {
        const user = await User.create({ name, email, password });
        const userData = user.get({ plain: true });
        delete userData.password;
        return userData;
    }

    static async deleteUserById(id) {
        const user = await User.findByPk(id);
        if (!user) return null;
        
        await user.destroy();
        const userData = user.get({ plain: true });
        delete userData.password;
        return userData;
    }

    static async toggleWordLike(userId, wordId) {
        const existingLike = await UserWord.findOne({
            where: { userId, wordId }
        });

        if (existingLike) {
            await existingLike.destroy();
            await Word.decrement('likesCount', { where: { id: wordId } });
            return { liked: false };
        } 
        
        await UserWord.create({ userId, wordId, liked: true });
        await Word.increment('likesCount', { where: { id: wordId } });
        return { liked: true };
    }

    static async getUserLikedWords(userId) {
        const user = await User.findByPk(userId, {
            include: [{
                model: Word,
                as: 'likedWords',
                through: { attributes: [] },
                include: ['generation', 'author']
            }]
        });
        
        return user ? user.likedWords.map(word => word.get({ plain: true })) : [];
    }
}

module.exports = UserService;