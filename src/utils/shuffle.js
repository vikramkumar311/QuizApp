/**
 * Fisher-Yates shuffle algorithm
 * Shuffles array elements in place and returns the shuffled array
 * @param {Array} arr - The array to shuffle
 * @returns {Array} The shuffled array
 */
const shuffle = (arr) => {
    const shuffled = [...arr]; // Create a copy to avoid mutating original
    
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    return shuffled;
};

export { shuffle };
