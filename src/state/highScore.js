/**
 * High Score State Management
 * Handles persistence and comparison of high scores using localStorage
 */

const HIGH_SCORE_KEY = 'bestScore';

const highScoreState = {
    /**
     * Get the current best score from localStorage
     * @returns {number} The best score, or 0 if none exists
     */
    getBestScore: () => {
        const stored = localStorage.getItem(HIGH_SCORE_KEY);
        return stored ? parseInt(stored, 10) : 0;
    },
    
    /**
     * Check if a score is a new high score and update if so
     * @param {number} currentScore - The score to check
     * @param {number} totalQuestions - Total number of questions
     * @returns {boolean} True if this is a new high score
     */
    checkAndUpdateHighScore: (currentScore, totalQuestions) => {
        const bestScore = highScoreState.getBestScore();
        const isNewHighScore = currentScore > bestScore;
        
        if (isNewHighScore) {
            localStorage.setItem(HIGH_SCORE_KEY, currentScore.toString());
        }
        
        return isNewHighScore;
    },
    
    /**
     * Format score display text
     * @param {number} score - The score to format
     * @param {number} total - Total possible score
     * @returns {string} Formatted score string
     */
    formatScore: (score, total) => `${score} / ${total}`,
    
    /**
     * Reset the high score (useful for testing)
     */
    reset: () => {
        localStorage.removeItem(HIGH_SCORE_KEY);
    }
};

export { highScoreState };
