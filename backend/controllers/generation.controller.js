const GenerationService = require('../services/generation.service');
const formatResponse = require('../utils/formatResponse');
const { Word } = require('../src/db/models');


class GenerationController {
  // Получить все поколения
  static async getAllGenerations(req, res) {
    try {
      const generations = await GenerationService.getAllGenerations();
      res.json(formatResponse(200, 'Все поколения', generations));
    } catch (error) {
      res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
    }
  }

  // Получить одно поколение
  // eslint-disable-next-line consistent-return
  static async getGenerationById(req, res) {
    try {
      const { id } = req.params;
      const generation = await GenerationService.getGenerationById(id);

      if (!generation) {
        return res.status(404).json(formatResponse(404, 'Поколение не найдено'));
      }

      res.json(formatResponse(200, 'Поколение', generation));
    } catch (error) {
      res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
    }
  }

  static async getGenerationWords(req, res) {
    try {
      const { id } = req.params;
      const { sort } = req.query;

      const words = await GenerationService.getGenerationWords(id, { sort });
      res.json(formatResponse(200, 'Слова поколения', words));
    } catch (error) {
      res.status(400).json(formatResponse(400, 'Ошибка', null, error.message));
    }
  }
}

module.exports = GenerationController;
