const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Quiz = require('./models/Quiz');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/quizapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Quiz.deleteMany({});

    console.log('Cleared existing data');

    // Create teacher user (password will be hashed by pre-save hook)
    const teacher = new User({
      name: 'John Teacher',
      email: 'teacher@example.com',
      password: 'Teacher123',
      role: 'teacher'
    });
    await teacher.save();
    console.log('Created teacher user: teacher@example.com / Teacher123');

    // Create student user (password will be hashed by pre-save hook)
    const student = new User({
      name: 'Jane Student',
      email: 'student@example.com',
      password: 'Student123',
      role: 'student'
    });
    await student.save();
    console.log('Created student user: student@example.com / Student123');

    // Create dummy quizzes
    const quizzes = [
      {
        title: 'JavaScript Basics',
        description: 'Test your knowledge of JavaScript fundamentals',
        teacher: teacher._id,
        timeLimit: 15,
        class: 'Web Development 101',
        questions: [
          {
            questionText: 'What is the correct way to declare a variable in JavaScript?',
            questionType: 'single',
            options: [
              { text: 'variable x = 5;', isCorrect: false },
              { text: 'var x = 5;', isCorrect: true },
              { text: 'declare x = 5;', isCorrect: false },
              { text: 'int x = 5;', isCorrect: false }
            ],
            complexity: 1,
            explanation: 'In JavaScript, variables can be declared using var, let, or const.'
          },
          {
            questionText: 'Which of the following are JavaScript data types?',
            questionType: 'multi',
            options: [
              { text: 'String', isCorrect: true },
              { text: 'Number', isCorrect: true },
              { text: 'Character', isCorrect: false },
              { text: 'Boolean', isCorrect: true }
            ],
            complexity: 2,
            explanation: 'JavaScript has data types like String, Number, Boolean, Object, etc. Character is not a separate type in JS.'
          },
          {
            questionText: 'The "===" operator checks for both value and type equality.',
            questionType: 'single',
            options: [
              { text: 'True', isCorrect: true },
              { text: 'False', isCorrect: false }
            ],
            complexity: 2,
            explanation: 'The strict equality operator (===) checks both value and type without type coercion.'
          }
        ]
      },
      {
        title: 'React Fundamentals',
        description: 'Quiz on React concepts and hooks',
        teacher: teacher._id,
        timeLimit: 20,
        class: 'Web Development 101',
        questions: [
          {
            questionText: 'What is JSX?',
            questionType: 'single',
            options: [
              { text: 'A JavaScript library', isCorrect: false },
              { text: 'A syntax extension for JavaScript', isCorrect: true },
              { text: 'A database query language', isCorrect: false },
              { text: 'A CSS framework', isCorrect: false }
            ],
            complexity: 1,
            explanation: 'JSX is a syntax extension for JavaScript that looks similar to HTML and is used with React.'
          },
          {
            questionText: 'Which hook is used to manage state in functional components?',
            questionType: 'single',
            options: [
              { text: 'useEffect', isCorrect: false },
              { text: 'useContext', isCorrect: false },
              { text: 'useState', isCorrect: true },
              { text: 'useMemo', isCorrect: false }
            ],
            complexity: 2,
            explanation: 'useState is the React hook used to add and manage state in functional components.'
          }
        ]
      },
      {
        title: 'General Knowledge',
        description: 'A fun quiz about various topics',
        teacher: teacher._id,
        timeLimit: 10,
        class: 'General',
        questions: [
          {
            questionText: 'What is the capital of France?',
            questionType: 'fill-blank',
            correctAnswer: 'Paris',
            complexity: 1,
            explanation: 'Paris is the capital and most populous city of France.'
          },
          {
            questionText: 'Which planet is known as the Red Planet?',
            questionType: 'single',
            options: [
              { text: 'Venus', isCorrect: false },
              { text: 'Mars', isCorrect: true },
              { text: 'Jupiter', isCorrect: false },
              { text: 'Saturn', isCorrect: false }
            ],
            complexity: 1,
            explanation: 'Mars is called the Red Planet due to its reddish appearance caused by iron oxide on its surface.'
          }
        ]
      }
    ];

    for (const quizData of quizzes) {
      const quiz = new Quiz(quizData);
      await quiz.save();
      console.log(`Created quiz: ${quiz.title}`);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\nTest credentials:');
    console.log('Teacher: teacher@example.com / Teacher123');
    console.log('Student: student@example.com / Student123');
    console.log('\nYou can now log in and see the quizzes.');

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedData();