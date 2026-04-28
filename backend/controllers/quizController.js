const Quiz = require('../models/Quiz');
const { protect, authorizeTeacher } = require('../middleware/authMiddleware');

// Get all quizzes (for students: active only, for teachers: all their quizzes)
exports.getQuizzes = async (req, res) => {
  try {
    let quizzes;
    if (req.user.role === 'teacher') {
      quizzes = await Quiz.find({ teacher: req.user._id });
    } else {
      quizzes = await Quiz.find({ isActive: true });
    }
    res.json(quizzes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single quiz by ID
exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate('teacher', 'name');
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new quiz (teachers only)
exports.createQuiz = async (req, res) => {
  try {
    const { title, description, questions, timeLimit, class: className } = req.body;

    const quiz = new Quiz({
      title,
      description,
      teacher: req.user._id,
      questions: questions || [],
      timeLimit: timeLimit || 30,
      class: className
    });

    await quiz.save();
    res.status(201).json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update a quiz (teachers only)
exports.updateQuiz = async (req, res) => {
  try {
    const { title, description, questions, timeLimit, isActive, class: className } = req.body;

    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Check if user is the teacher who created the quiz
    if (quiz.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this quiz' });
    }

    quiz.title = title || quiz.title;
    quiz.description = description !== undefined ? description : quiz.description;
    quiz.questions = questions || quiz.questions;
    quiz.timeLimit = timeLimit || quiz.timeLimit;
    quiz.isActive = isActive !== undefined ? isActive : quiz.isActive;
    quiz.class = className !== undefined ? className : quiz.class;

    await quiz.save();
    res.json(quiz);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete a quiz (teachers only)
exports.deleteQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Check if user is the teacher who created the quiz
    if (quiz.teacher.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this quiz' });
    }

    await quiz.deleteOne();
    res.json({ message: 'Quiz deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};