// js/dashboard.js

// ========== DASHBOARD SYSTEM ==========

class Dashboard {
    constructor() {
        this.userData = null;
        this.recentBattles = [];
        this.notifications = [];
    }

    // Initialize dashboard
    init() {
        this.loadUserData();
        this.loadStats();
        this.loadRecentBattles();
        this.loadNotifications();
        this.setupEventListeners();
    }

    // Load user data
    loadUserData() {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user) {
            this.userData = user;
            this.updateUserUI();
        }
    }

    // Update user info in UI
    updateUserUI() {
        const usernameEl = document.getElementById('usernameDisplay');
        const displayNameEl = document.getElementById('displayName');
        
        if (usernameEl && this.userData) {
            usernameEl.textContent = `@${this.userData.username}`;
        }
        if (displayNameEl && this.userData) {
            displayNameEl.textContent = this.userData.username;
        }
    }

    // Load dashboard stats
    loadStats() {
        // Simulate API call
        setTimeout(() => {
            this.updateStats({
                battlesWon: 47,
                memesCreated: 156,
                followers: 1234,
                coins: 5678
            });
        }, 500);
    }

    // Update stats in UI
    updateStats(stats) {
        const battlesEl = document.getElementById('battlesWon');
        const memesEl = document.getElementById('memesCreated');
        const followersEl = document.getElementById('followers');
        const coinsEl = document.getElementById('coins');

        if (battlesEl) battlesEl.textContent = stats.battlesWon;
        if (memesEl) memesEl.textContent = stats.memesCreated;
        if (followersEl) followersEl.textContent = stats.followers.toLocaleString();
        if (coinsEl) coinsEl.textContent = stats.coins.toLocaleString();
    }

    // Load recent battles
    loadRecentBattles() {
        // Simulate API call
        setTimeout(() => {
            this.recentBattles = [
                { topic: 'Monday Meltdown', result: 'win', votes: 1234, time: '2h ago' },
                { topic: 'Relationship Goals', result: 'loss', votes: 876, time: 'yesterday' },
                { topic: 'Work From Home', result: 'win', votes: 2345, time: '2 days ago' }
            ];
            this.displayRecentBattles();
        }, 700);
    }

    // Display recent battles
    displayRecentBattles() {
        const container = document.getElementById('recentBattles');
        if (!container) return;

        container.innerHTML = '';
        this.recentBattles.forEach(battle => {
            container.innerHTML += `
                <div class="battle-item">
                    <div class="battle-info">
                        <span class="battle-topic">#${battle.topic}</span>
                        <span class="battle-result ${battle.result}">${battle.result === 'win' ? '🏆 WON' : 'LOST'}</span>
                    </div>
                    <div class="battle-meta">
                        <span><i class="fas fa-calendar"></i> ${battle.time}</span>
                        <span><i class="fas fa-vote-yea"></i> ${battle.votes} votes</span>
                    </div>
                </div>
            `;
        });
    }

    // Load notifications
    loadNotifications() {
        // Simulate API call
        setTimeout(() => {
            this.notifications = [
                { type: 'like', user: '@memeKing', content: 'liked your meme', time: '5 min ago', unread: true },
                { type: 'battle', content: 'Your battle starts in 10 minutes', time: '15 min ago', unread: false },
                { type: 'reward', content: 'You won 500 LOL Coins!', time: '1 hour ago', unread: false },
                { type: 'follow', user: '@roastQueen', content: 'started following you', time: '3 hours ago', unread: false }
            ];
            this.displayNotifications();
        }, 1000);
    }

    // Display notifications
    displayNotifications() {
        const container = document.getElementById('notifications');
        if (!container) return;

        container.innerHTML = '';
        this.notifications.forEach(notif => {
            const unreadClass = notif.unread ? 'unread' : '';
            const icon = this.getNotificationIcon(notif.type);
            
            container.innerHTML += `
                <div class="notification-item ${unreadClass}">
                    <div class="notification-icon">${icon}</div>
                    <div class="notification-content">
                        <p>${notif.user ? `<strong>${notif.user}</strong> ` : ''}${notif.content}</p>
                        <span class="time">${notif.time}</span>
                    </div>
                </div>
            `;
        });
    }

    // Get notification icon
    getNotificationIcon(type) {
        const icons = {
            like: '❤️',
            battle: '⚔️',
            reward: '🎁',
            follow: '👥',
            comment: '💬',
            win: '🏆'
        };
        return icons[type] || '📌';
    }

    // Setup event listeners
    setupEventListeners() {
        // Refresh button
        const refreshBtn = document.getElementById('refreshDashboard');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.loadStats();
                this.loadRecentBattles();
                this.loadNotifications();
                this.showNotification('Dashboard refreshed!', 'success');
            });
        }
    }

    // Show notification
    showNotification(message, type) {
        if (typeof window.showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            alert(message);
        }
    }

    // Logout
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    }
}

// Initialize dashboard
const dashboard = new Dashboard();

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('dashboard.html')) {
        dashboard.init();
    }
});

// Global functions
function logout() {
    dashboard.logout();
}