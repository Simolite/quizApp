const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const { protect, authorizeTeacher } = require('../middleware/authMiddleware');

// Public (student) routes – get quizzes
router.get('/', protect, quizController.getQuizzes);
router.get('/:id', protect, quizController.getQuiz);

// Teacher routes – create, update, delete
router.post('/', protect, authorizeTeacher, quizController.createQuiz);
router.put('/:id', protect, authorizeTeacher, quizController.updateQuiz);
router.delete('/:id', protect, authorizeTeacher, quizController.deleteQuiz);

module.exports = router;