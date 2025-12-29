// ===== GAME UTILITY FUNCTIONS =====

// Save game progress
function saveGameProgress(chapter, data) {
    const progress = JSON.parse(localStorage.getItem('ihmGameProgress')) || {};
    progress[chapter] = data;
    localStorage.setItem('ihmGameProgress', JSON.stringify(progress));
}

// Load game progress
function loadGameProgress(chapter) {
    const progress = JSON.parse(localStorage.getItem('ihmGameProgress')) || {};
    return progress[chapter] || null;
}

// Calculate percentage
function calculatePercentage(correct, total) {
    return total > 0 ? Math.round((correct / total) * 100) : 0;
}

// Format time (seconds to MM:SS)
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Get accuracy level text
function getAccuracyLevel(percentage) {
    if (percentage >= 90) return { level: 'excellent', text: 'ممتاز 👑', color: '#28a745' };
    if (percentage >= 75) return { level: 'very-good', text: 'جيد جداً 👍', color: '#20c997' };
    if (percentage >= 60) return { level: 'good', text: 'جيد 💪', color: '#17a2b8' };
    if (percentage >= 50) return { level: 'average', text: 'متوسط 📚', color: '#ffc107' };
    return { level: 'needs-work', text: 'يحتاج تحسين 🔧', color: '#dc3545' };
}

// Play sound effect
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch(type) {
            case 'correct':
                oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime); // C5
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                break;
            case 'wrong':
                oscillator.frequency.setValueAtTime(174.61, audioContext.currentTime); // F3
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                break;
            case 'click':
                oscillator.frequency.setValueAtTime(392.00, audioContext.currentTime); // G4
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                break;
        }
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Vibrate device (for mobile)
function vibrate(pattern) {
    if (navigator.vibrate) {
        navigator.vibrate(pattern);
    }
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type} animate__animated animate__fadeInDown`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('animate__fadeInDown');
        notification.classList.add('animate__fadeOutUp');
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Confetti celebration
function launchConfetti() {
    const confettiCount = 200;
    const colors = ['#6a11cb', '#2575fc', '#00d2ff', '#28a745', '#ffc107'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            top: -20px;
            left: ${Math.random() * 100}vw;
            z-index: 1000;
            opacity: ${0.7 + Math.random() * 0.3};
        `;
        
        document.body.appendChild(confetti);
        
        const animation = confetti.animate([
            { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate(${Math.random() * 200 - 100}px, 100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: 3000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        animation.onfinish = () => confetti.remove();
    }
}

// Progress animation
function animateProgressBar(element, targetPercentage, duration = 1000) {
    const startPercentage = parseFloat(element.style.width) || 0;
    const startTime = performance.now();
    
    function updateProgress(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const currentPercentage = startPercentage + (targetPercentage - startPercentage) * progress;
        element.style.width = `${currentPercentage}%`;
        
        if (progress < 1) {
            requestAnimationFrame(updateProgress);
        }
    }
    
    requestAnimationFrame(updateProgress);
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        saveGameProgress,
        loadGameProgress,
        calculatePercentage,
        formatTime,
        getAccuracyLevel,
        playSound,
        vibrate,
        showNotification,
        launchConfetti,
        animateProgressBar,
        shuffleArray,
        debounce,
        throttle
    };
}