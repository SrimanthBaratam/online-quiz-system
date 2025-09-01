document.addEventListener('DOMContentLoaded', () => {
    const username = document.getElementById('username');
    const saveScoreBtn = document.getElementById('saveScoreBtn');
    const finalScore = document.getElementById('finalScore');
    const scoreMessage = document.getElementById('scoreMessage');
    const saveScoreForm = document.getElementById('saveScoreForm');
    
    // Get the score and topic from localStorage
    const mostRecentScore = localStorage.getItem('mostRecentScore') || 0;
    const currentTopic = localStorage.getItem('currentTopic') || 'Quiz';
    const maxPossibleScore = localStorage.getItem('maxPossibleScore') || 100;
    
    // Load or initialize high scores for the current topic
    const highScores = JSON.parse(localStorage.getItem(`highScores_${currentTopic}`)) || [];
    const MAX_HIGH_SCORES = 10;
    
    // Display the score
    finalScore.innerText = `${mostRecentScore}/${maxPossibleScore}`;
    
    // Calculate percentage and show appropriate message
    const scorePercentage = (mostRecentScore / maxPossibleScore) * 100;
    let message = '';
    let messageClass = '';
    
    if (scorePercentage === 100) {
        message = 'Perfect Score! Outstanding! 🏆';
        messageClass = 'perfect';
    } else if (scorePercentage >= 80) {
        message = 'Excellent Work! 🌟';
        messageClass = 'excellent';
    } else if (scorePercentage >= 60) {
        message = 'Good Job! 👍';
        messageClass = 'good';
    } else if (scorePercentage >= 40) {
        message = 'Keep Practicing! 📚';
        messageClass = 'average';
    } else {
        message = 'Time to Study More! 💪';
        messageClass = 'needs-improvement';
    }
    
    scoreMessage.textContent = message;
    scoreMessage.className = `score-message ${messageClass}`;
    
    // Enable/disable save button based on username input
    username.addEventListener('input', () => {
        saveScoreBtn.disabled = !username.value.trim();
    });
    
    // Handle score saving
    saveScoreForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const currentUser = localStorage.getItem('currentUser');
        const playerName = username.value.trim() || currentUser || 'Anonymous';
        
        const score = {
            score: parseInt(mostRecentScore),
            name: playerName,
            topic: currentTopic,
            date: new Date().toISOString(),
            percentage: scorePercentage
        };
        
        // Add score and sort
        highScores.push(score);
        highScores.sort((a, b) => b.score - a.score);
        
        // Keep only top scores
        highScores.splice(MAX_HIGH_SCORES);
        
        // Save to localStorage
        localStorage.setItem(`highScores_${currentTopic}`, JSON.stringify(highScores));
        
        // Show success message
        saveScoreBtn.innerHTML = '<i class="fas fa-check"></i> Score Saved!';
        saveScoreBtn.disabled = true;
        
        // Redirect to high scores after a brief delay
        setTimeout(() => {
            window.location.href = 'highscore.html';
        }, 1500);
    });
});

function displayHighScores(topic) {
    // Get scores from localStorage
    const highScores = JSON.parse(localStorage.getItem(`highScores_${topic}`)) || [];
    highScoresList.innerHTML = '';

    // Display each score in the list
    highScores.forEach((score, index) => {
        const scoreRow = document.createElement('div');
        scoreRow.className = 'score-row';
        
        scoreRow.innerHTML = `
            <div class="rank">${getMedalEmoji(index + 1)}</div>
            <div class="player">
                <i class="fas fa-user"></i>
                ${score.name}
            </div>
            <div class="score">${score.score}</div>
            <div class="percentage">${Math.round(score.percentage)}%</div>
            <div class="date">${formatDate(score.date)}</div>
        `;
        
        highScoresList.appendChild(scoreRow);
    });
}