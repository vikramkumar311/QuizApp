/**
 * Quiz State Management
 * Handles the main quiz logic, state, and flow
 */

import { shuffle } from '../utils/shuffle.js';
import { quizData } from '../data/questions.js';

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let isQuizComplete = false;

const quizState = {
    /**
     * Initialize/reset the quiz state
     * Shuffles questions and resets all counters
     */
    reset: () => {
        questions = shuffle([...quizData]).slice(0, 5); // Take 5 random questions
        currentQuestionIndex = 0;
        score = 0;
        userAnswers = [];
        isQuizComplete = false;
    },
    
    /**
     * Get the current question
     * @returns {Object|null} Current question object or null if quiz complete
     */
    getCurrentQuestion: () => {
        if (currentQuestionIndex >= questions.length) {
            return null;
        }
        return questions[currentQuestionIndex];
    },
    
    /**
     * Get current question index (0-based)
     * @returns {number} Current question index
     */
    getCurrentQuestionIndex: () => currentQuestionIndex,
    
    /**
     * Get total number of questions
     * @returns {number} Total questions count
     */
    getTotalQuestions: () => questions.length,
    
    /**
     * Submit an answer for the current question
     * @param {number} answerIndex - Index of the selected answer
     * @returns {boolean} True if answer is correct
     */
    submitAnswer: (answerIndex) => {
        const currentQuestion = quizState.getCurrentQuestion();
        if (!currentQuestion) return false;
        
        const isCorrect = answerIndex === currentQuestion.correctAnswer;
        
        userAnswers[currentQuestionIndex] = {
            questionIndex: currentQuestionIndex,
            selectedAnswer: answerIndex,
            correctAnswer: currentQuestion.correctAnswer,
            isCorrect
        };
        
        if (isCorrect) {
            score++;
        }
        
        return isCorrect;
    },
    
    /**
     * Move to the next question
     * @returns {boolean} True if there are more questions, false if quiz complete
     */
    nextQuestion: () => {
        currentQuestionIndex++;
        
        if (currentQuestionIndex >= questions.length) {
            isQuizComplete = true;
            return false;
        }
        
        return true;
    },
    
    /**
     * Handle timeout for current question (counts as wrong answer)
     */
    handleTimeout: () => {
        const currentQuestion = quizState.getCurrentQuestion();
        if (!currentQuestion) return;
        
        // Record as incorrect answer
        userAnswers[currentQuestionIndex] = {
            questionIndex: currentQuestionIndex,
            selectedAnswer: -1, // -1 indicates timeout
            correctAnswer: currentQuestion.correctAnswer,
            isCorrect: false
        };
        
        // Don't increment score for timeout
    },
    
    /**
     * Get the current score
     * @returns {number} Current score
     */
    getScore: () => score,
    
    /**
     * Check if quiz is complete
     * @returns {boolean} True if quiz is finished
     */
    isComplete: () => isQuizComplete,
    
    /**
     * Get all user answers
     * @returns {Array} Array of answer objects
     */
    getUserAnswers: () => [...userAnswers],
    
    /**
     * Get formatted question counter text
     * @returns {string} Question counter (e.g., "Question 1 of 5")
     */
    getQuestionCounter: () => {
        return `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    }
};

export { quizState };
