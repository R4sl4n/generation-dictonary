const router = require('express').Router();
const GenerationController = require('../controllers/generation.controller');

// Получить все поколения
router.get('/', GenerationController.getAllGenerations);

// Получить конкретное поколение
router.get('/:id', GenerationController.getGenerationById);

// Получить слова поколения
router.get('/:id/words', GenerationController.getGenerationWords);

module.exports = router;