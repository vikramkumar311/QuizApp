/**
 * UI Management Module
 * Handles all DOM manipulation and rendering
 */

const elements = {
    questionCounter: null,
    timer: null,
    questionText: null,
    answersContainer: null,
    questionSection: null,
    resultSection: null,
    finalScore: null,
    highScoreBadge: null,
    bestScore: null,
    tryAgainBtn: null
};

const ui = {
    /**
     * Initialize UI elements
     */
    init: () => {
        elements.questionCounter = document.getElementById('question-counter');
        elements.timer = document.getElementById('timer');
        elements.questionText = document.getElementById('question-text');
        elements.answersContainer = document.getElementById('answers-container');
        elements.questionSection = document.getElementById('question-section');
        elements.resultSection = document.getElementById('result-section');
        elements.finalScore = document.getElementById('final-score');
        elements.highScoreBadge = document.getElementById('high-score-badge');
        elements.bestScore = document.getElementById('best-score');
        elements.tryAgainBtn = document.getElementById('try-again-btn');
    },
    
    /**
     * Render a question and its answers
     * @param {Object} question - Question object
     * @param {string} questionCounter - Question counter text
     * @param {Function} onAnswerClick - Callback for answer selection
     */
    renderQuestion: (question, questionCounter, onAnswerClick) => {
        elements.questionCounter.textContent = questionCounter;
        elements.questionText.textContent = question.question;
        
        // Clear previous answers
        elements.answersContainer.innerHTML = '';
        
        // Create answer buttons
        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.innerHTML = `
                <span class="key-hint">${index + 1}</span>
                ${answer}
            `;
            button.addEventListener('click', () => onAnswerClick(index));
            elements.answersContainer.appendChild(button);
        });
        
        // Show question section, hide results
        elements.questionSection.classList.remove('hidden');
        elements.resultSection.classList.add('hidden');
    },
    
    /**
     * Update timer display
     * @param {number} seconds - Seconds remaining
     */
    updateTimer: (seconds) => {
        elements.timer.textContent = `${seconds}s`;
        
        // Add warning class when time is low
        if (seconds <= 3) {
            elements.timer.classList.add('warning');
        } else {
            elements.timer.classList.remove('warning');
        }
    },
    
    /**
     * Show answer feedback (correct/incorrect)
     * @param {number} selectedIndex - Index of selected answer
     * @param {number} correctIndex - Index of correct answer
     */
    showAnswerFeedback: (selectedIndex, correctIndex) => {
        const answerButtons = elements.answersContainer.querySelectorAll('.answer-btn');
        
        answerButtons.forEach((button, index) => {
            if (index === correctIndex) {
                button.classList.add('correct');
            } else if (index === selectedIndex && selectedIndex !== correctIndex) {
                button.classList.add('incorrect');
            }
            
            // Disable all buttons
            button.disabled = true;
            button.style.cursor = 'not-allowed';
        });
    },
    
    /**
     * Show timeout feedback (highlight correct answer)
     * @param {number} correctIndex - Index of correct answer
     */
    showTimeoutFeedback: (correctIndex) => {
        const answerButtons = elements.answersContainer.querySelectorAll('.answer-btn');
        
        answerButtons.forEach((button, index) => {
            if (index === correctIndex) {
                button.classList.add('correct');
            }
            
            // Disable all buttons
            button.disabled = true;
            button.style.cursor = 'not-allowed';
        });
    },
    
    /**
     * Show quiz results
     * @param {number} score - Final score
     * @param {number} total - Total questions
     * @param {boolean} isNewHighScore - Whether this is a new high score
     * @param {number} bestScore - Best score ever achieved
     * @param {Function} onTryAgain - Callback for try again button
     */
    showResults: (score, total, isNewHighScore, bestScore, onTryAgain) => {
        elements.finalScore.textContent = `${score} / ${total}`;
        elements.bestScore.textContent = `Best: ${bestScore} / ${total}`;
        
        // Show/hide high score badge
        if (isNewHighScore) {
            elements.highScoreBadge.classList.remove('hidden');
        } else {
            elements.highScoreBadge.classList.add('hidden');
        }
        
        // Set up try again button
        elements.tryAgainBtn.onclick = onTryAgain;
        
        // Hide question section, show results
        elements.questionSection.classList.add('hidden');
        elements.resultSection.classList.remove('hidden');
    },
    
    /**
     * Get answer buttons for keyboard navigation
     * @returns {NodeList} Answer button elements
     */
    getAnswerButtons: () => {
        return elements.answersContainer.querySelectorAll('.answer-btn:not([disabled])');
    },
    
    /**
     * Simulate button click
     * @param {number} index - Button index to click
     */
    clickAnswerButton: (index) => {
        const buttons = ui.getAnswerButtons();
        if (buttons[index]) {
            buttons[index].click();
        }
    },
    
    /**
     * Click try again button
     */
    clickTryAgainButton: () => {
        if (elements.tryAgainBtn && !elements.resultSection.classList.contains('hidden')) {
            elements.tryAgainBtn.click();
        }
    }
};

export { ui };
