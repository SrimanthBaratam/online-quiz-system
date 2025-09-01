document.addEventListener('DOMContentLoaded', () => {
    const highScoresList = document.getElementById('highScoresList');
    const topicSelect = document.getElementById('topicSelect');
    const noScores = document.getElementById('noScores');

    // Get all topics that have scores
    const topics = ['C', 'C++', 'Java', 'Python'].map(topic => ({
        id: topic.toLowerCase().replace(/\+/g, 'p'),
        name: topic
    }));

    // Populate topic selector
    topics.forEach(topic => {
        const option = document.createElement('option');
        option.value = topic.id;
        option.textContent = topic.name;
        topicSelect.appendChild(option);
    });

    // Function to format date
    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    // Function to get medal emoji based on rank
    function getMedalEmoji(rank) {
        switch(rank) {
            case 1: return '🥇';
            case 2: return '🥈';
            case 3: return '🥉';
            default: return `${rank}th`;
        }
    }

    // Function to get color class based on percentage
    function getScoreClass(percentage) {
        if (percentage >= 90) return 'score-excellent';
        if (percentage >= 70) return 'score-good';
        if (percentage >= 50) return 'score-average';
        return 'score-needs-improvement';
    }

    // Function to display high scores for selected topic
    function displayHighScores(topic) {
        const highScores = JSON.parse(localStorage.getItem(`highScores_${topic}`)) || [];
        highScoresList.innerHTML = '';

        if (highScores.length === 0) {
            noScores.style.display = 'flex';
            return;
        }

        noScores.style.display = 'none';
        
        highScores.forEach((score, index) => {
            const scoreRow = document.createElement('div');
            scoreRow.className = 'score-row';
            
            const rankClass = index < 3 ? 'top-rank' : '';
            const scoreClass = getScoreClass(score.percentage);
            
            scoreRow.innerHTML = `
                <div class="rank ${rankClass}">${getMedalEmoji(index + 1)}</div>
                <div class="player">
                    <i class="fas fa-user"></i>
                    ${score.name}
                </div>
                <div class="score ${scoreClass}">${score.score}</div>
                <div class="percentage ${scoreClass}">${Math.round(score.percentage)}%</div>
                <div class="date">${formatDate(score.date)}</div>
            `;
            
            highScoresList.appendChild(scoreRow);
        });
    }

    // Handle topic selection change
    topicSelect.addEventListener('change', (e) => {
        displayHighScores(e.target.value);
    });

    // Display initial scores
    displayHighScores(topicSelect.value);
});
