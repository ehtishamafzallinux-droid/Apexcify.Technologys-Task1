// js/battles.js

// ========== BATTLE SYSTEM ==========

class BattleSystem {
    constructor() {
        this.currentBattle = null;
        this.hasVoted = false;
        this.timer = null;
        this.votes = { meme1: 0, meme2: 0 };
    }

    // Load battle by ID
    loadBattle(battleId) {
        console.log(`Loading battle #${battleId}`);
        this.currentBattle = battleId;
        
        // Simulate API call
        setTimeout(() => {
            this.updateBattleUI();
        }, 500);
    }

    // Update UI with battle data
    updateBattleUI() {
        // Update battle topic
        const topicElement = document.getElementById('battleTopic');
        if (topicElement) {
            topicElement.textContent = 'Monday Meltdown';
        }

        // Update vote counts
        this.updateVotes(1234, 876);
    }

    // Cast vote
    vote(memeNumber) {
        if (!this.checkAuth()) return;
        
        if (this.hasVoted) {
            this.showNotification('You have already voted!', 'error');
            return;
        }

        // Update votes
        if (memeNumber === 1) {
            this.updateVotes(1235, 876);
        } else {
            this.updateVotes(1234, 877);
        }

        this.hasVoted = true;
        
        // Disable vote buttons
        const voteBtn1 = document.getElementById('voteBtn1');
        const voteBtn2 = document.getElementById('voteBtn2');
        
        if (voteBtn1 && voteBtn2) {
            voteBtn1.disabled = true;
            voteBtn2.disabled = true;
            voteBtn1.style.opacity = '0.5';
            voteBtn2.style.opacity = '0.5';
        }

        this.showNotification('Vote cast successfully!', 'success');
        
        // Send vote to server
        this.sendVote(memeNumber);
    }

    // Update vote counts and progress bars
    updateVotes(votes1, votes2) {
        const total = votes1 + votes2;
        const percent1 = (votes1 / total) * 100;
        const percent2 = (votes2 / total) * 100;

        // Update vote counts
        const votes1El = document.getElementById('votes1');
        const votes2El = document.getElementById('votes2');
        const voterCountEl = document.getElementById('voterCount');

        if (votes1El) votes1El.textContent = votes1.toLocaleString() + ' votes';
        if (votes2El) votes2El.textContent = votes2.toLocaleString() + ' votes';
        if (voterCountEl) voterCountEl.textContent = total.toLocaleString();

        // Update progress bars
        const progress1 = document.getElementById('progress1');
        const progress2 = document.getElementById('progress2');

        if (progress1) progress1.style.width = percent1 + '%';
        if (progress2) progress2.style.width = percent2 + '%';
    }

    // Start battle timer
    startTimer(seconds) {
        const timerElement = document.getElementById('timer');
        if (!timerElement) return;

        this.timer = setInterval(() => {
            seconds--;
            
            if (seconds <= 0) {
                this.endBattle();
                return;
            }

            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            timerElement.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }, 1000);
    }

    // End battle
    endBattle() {
        clearInterval(this.timer);
        this.showNotification('Battle ended! Redirecting to results...', 'info');
        
        setTimeout(() => {
            window.location.href = `battle-results.html?id=${this.currentBattle}`;
        }, 2000);
    }

    // Add comment
    addComment(comment) {
        if (!this.checkAuth()) return;
        if (!comment.trim()) return;

        const commentsList = document.getElementById('commentsList');
        const commentCount = document.getElementById('commentCount');
        
        if (!commentsList) return;

        const commentElement = document.createElement('div');
        commentElement.className = 'comment-item';
        commentElement.innerHTML = `
            <img src="assets/images/default-avatar.png" alt="You" onerror="this.src='https://via.placeholder.com/40?text=👤'">
            <div class="comment-content">
                <strong>@you</strong>
                <p>${comment}</p>
                <span class="comment-time">just now</span>
            </div>
        `;

        commentsList.insertBefore(commentElement, commentsList.firstChild);
        
        // Update comment count
        if (commentCount) {
            commentCount.textContent = parseInt(commentCount.textContent) + 1;
        }
    }

    // Send vote to server
    sendVote(memeNumber) {
        // In real app, send to backend
        console.log(`Vote sent for meme ${memeNumber}`);
    }

    // Check authentication
    checkAuth() {
        const token = localStorage.getItem('token');
        if (!token) {
            this.showNotification('Please login to continue', 'warning');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
            return false;
        }
        return true;
    }

    // Show notification
    showNotification(message, type) {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            alert(message);
        }
    }
}

// Initialize battle system
const battleSystem = new BattleSystem();

// Global functions for HTML onclick
function vote(memeNumber) {
    battleSystem.vote(memeNumber);
}

function addComment() {
    const input = document.getElementById('commentInput');
    if (input) {
        battleSystem.addComment(input.value);
        input.value = '';
    }
}

function handleCommentKey(event) {
    if (event.key === 'Enter') {
        addComment();
    }
}