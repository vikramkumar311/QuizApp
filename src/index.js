/**
 * Main Application Entry Point
 * Coordinates all modules and handles keyboard controls
 */

import { quizState } from './state/quiz.js';
import { timerState } from './state/timer.js';
import { highScoreState } from './state/highScore.js';
import { ui } from './ui/render.js';

let isAnswerSubmitted = false;

/**
 * Initialize the application
 */
const init = () => {
    ui.init();
    setupKeyboardControls();
    startQuiz();
};

/**
 * Setup keyboard event listeners
 */
const setupKeyboardControls = () => {
    document.addEventListener('keydown', (event) => {
        const key = event.key.toLowerCase();
        
        // Keys 1-5 for answer selection (only during questions)
        if (key >= '1' && key <= '5' && !quizState.isComplete() && !isAnswerSubmitted) {
            event.preventDefault();
            const answerIndex = parseInt(key) - 1;
            ui.clickAnswerButton(answerIndex);
        }
        
        // Key R for restart (only on result screen)
        if (key === 'r' && quizState.isComplete()) {
            event.preventDefault();
            ui.clickTryAgainButton();
        }
    });
};

/**
 * Start a new quiz
 */
const startQuiz = () => {
    quizState.reset();
    showCurrentQuestion();
};

/**
 * Display the current question and start timer
 */
const showCurrentQuestion = () => {
    const question = quizState.getCurrentQuestion();
    
    if (!question) {
        showResults();
        return;
    }
    
    isAnswerSubmitted = false;
    
    ui.renderQuestion(
        question,
        quizState.getQuestionCounter(),
        handleAnswerClick
    );
    
    // Start timer
    timerState.start(
        handleTimeout,
        ui.updateTimer
    );
};

/**
 * Handle answer button clicks
 * @param {number} answerIndex - Index of selected answer
 */
const handleAnswerClick = (answerIndex) => {
    if (isAnswerSubmitted) return;
    
    isAnswerSubmitted = true;
    timerState.stop();
    
    const isCorrect = quizState.submitAnswer(answerIndex);
    const currentQuestion = quizState.getCurrentQuestion();
    
    ui.showAnswerFeedback(answerIndex, currentQuestion.correctAnswer);
    
    // Move to next question after delay
    setTimeout(() => {
        if (quizState.nextQuestion()) {
            showCurrentQuestion();
        } else {
            showResults();
        }
    }, 2000);
};

/**
 * Handle timer timeout
 */
const handleTimeout = () => {
    if (isAnswerSubmitted) return;
    
    isAnswerSubmitted = true;
    const currentQuestion = quizState.getCurrentQuestion();
    
    quizState.handleTimeout();
    ui.showTimeoutFeedback(currentQuestion.correctAnswer);
    
    // Move to next question after delay
    setTimeout(() => {
        if (quizState.nextQuestion()) {
            showCurrentQuestion();
        } else {
            showResults();
        }
    }, 2000);
};

/**
 * Show quiz results
 */
const showResults = () => {
    const score = quizState.getScore();
    const total = quizState.getTotalQuestions();
    const isNewHighScore = highScoreState.checkAndUpdateHighScore(score, total);
    const bestScore = highScoreState.getBestScore();
    
    ui.showResults(
        score,
        total,
        isNewHighScore,
        bestScore,
        startQuiz
    );
};

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
