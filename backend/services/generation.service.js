const db = require('../src/db/models');
const { Generation, Word, User } = db;

class GenerationService {
  // Получить все поколения со словами
  static async getAllGenerations() {
    const generations = await Generation.findAll({
      include: [
        {
          model: Word,
          as: 'words',
          where: { status: 'approved' },
          required: false,
          include: [
            {
              model: User,
              as: 'author',
              attributes: ['id', 'name'],
            },
          ],
        },
      ],
    });
    return generations.map((gen) => gen.get({ plain: true }));
  }

  // Получить одно поколение по ID
  static async getGenerationById(id) {
    const generation = await Generation.findByPk(id, {
      include: [
        {
          model: Word,
          as: 'words',
          where: { status: 'approved' },
          required: false,
          include: [
            {
              model: User,
              as: 'author',
              attributes: ['id', 'name'],
            },
          ],
        },
      ],
    });
    return generation ? generation.get({ plain: true }) : null;
  }

  // Получить слова конкретного поколения с сортировкой
  static async getGenerationWords(generationId, options = {}) {
    const where = { generationId, status: 'approved' };

    // Выбираем сортировку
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
        {
          model: User,
          as: 'author',
          attributes: ['id', 'name'],
        },
        {
          model: Generation,
          as: 'generation',
        },
      ],
    });

    return words.map((word) => word.get({ plain: true }));
  }
}

module.exports = GenerationService;
