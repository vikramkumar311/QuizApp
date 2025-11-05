/**
 * Timer State Management
 * Handles the 10-second countdown timer for each question
 */

let timerInterval = null;
let currentTime = 10;
let onTimeUp = null;
let onTick = null;

const timerState = {
    /**
     * Start the timer for a question
     * @param {Function} timeUpCallback - Called when timer reaches 0
     * @param {Function} tickCallback - Called every second with remaining time
     */
    start: (timeUpCallback, tickCallback) => {
        timerState.stop(); // Clear any existing timer
        
        currentTime = 10;
        onTimeUp = timeUpCallback;
        onTick = tickCallback;
        
        // Call tick immediately to show initial time
        if (onTick) onTick(currentTime);
        
        timerInterval = setInterval(() => {
            currentTime--;
            
            if (onTick) onTick(currentTime);
            
            if (currentTime <= 0) {
                timerState.stop();
                if (onTimeUp) onTimeUp();
            }
        }, 1000);
    },
    
    /**
     * Stop the current timer
     */
    stop: () => {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
        }
    },
    
    /**
     * Get the current remaining time
     * @returns {number} Seconds remaining
     */
    getCurrentTime: () => currentTime,
    
    /**
     * Check if timer is currently running
     * @returns {boolean} True if timer is active
     */
    isRunning: () => timerInterval !== null
};

export { timerState };
