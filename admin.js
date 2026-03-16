// js/admin.js

// ========== ADMIN SYSTEM ==========

class AdminPanel {
    constructor() {
        this.stats = {};
        this.reports = [];
        this.users = [];
        this.battles = [];
    }

    // Check if user is admin
    checkAdmin() {
        const user = JSON.parse(localStorage.getItem('user'));
        if (!user || user.role !== 'admin') {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }

    // Initialize admin panel
    init() {
        if (!this.checkAdmin()) return;
        
        this.loadStats();
        this.loadRecentUsers();
        this.loadRecentReports();
        this.setupEventListeners();
    }

    // Load dashboard stats
    loadStats() {
        // Simulate API call
        setTimeout(() => {
            this.stats = {
                totalUsers: 15234,
                totalBattles: 3456,
                totalMemes: 45678,
                pendingReports: 23,
                activeUsers: 1234,
                serverLoad: 45
            };
            this.updateStats();
        }, 500);
    }

    // Update stats in UI
    updateStats() {
        const statsMap = {
            'totalUsers': 'totalUsers',
            'totalBattles': 'totalBattles',
            'totalMemes': 'totalMemes',
            'pendingReports': 'pendingReports',
            'activeUsers': 'activeUsers',
            'serverLoad': 'serverLoad'
        };

        for (const [id, value] of Object.entries(statsMap)) {
            const element = document.getElementById(id);
            if (element && this.stats[value] !== undefined) {
                element.textContent = this.stats[value].toLocaleString();
            }
        }
    }

    // Load recent users
    loadRecentUsers() {
        setTimeout(() => {
            this.users = [
                { username: '@memeKing', joined: '5 min ago' },
                { username: '@roastQueen', joined: '15 min ago' },
                { username: '@comicBaba', joined: '1 hour ago' }
            ];
            this.displayRecentUsers();
        }, 700);
    }

    // Display recent users
    displayRecentUsers() {
        const container = document.querySelector('.recent-list');
        if (!container) return;

        container.innerHTML = '';
        this.users.forEach(user => {
            container.innerHTML += `
                <div class="recent-item">
                    <div class="user-avatar">👤</div>
                    <div class="user-info">
                        <h4>${user.username}</h4>
                        <p>Joined ${user.joined}</p>
                    </div>
                    <button class="btn-small" onclick="admin.viewUser('${user.username}')">View</button>
                </div>
            `;
        });
    }

    // Load recent reports
    loadRecentReports() {
        setTimeout(() => {
            this.reports = [
                { id: 1, type: 'Hate Speech', reporter: '@user123', priority: 'high' },
                { id: 2, type: 'Spam', reporter: '@user456', priority: 'medium' },
                { id: 3, type: 'Copyright', reporter: '@user789', priority: 'low' }
            ];
            this.displayRecentReports();
        }, 900);
    }

    // Display recent reports
    displayRecentReports() {
        const container = document.querySelector('.reports-list');
        if (!container) return;

        container.innerHTML = '';
        this.reports.forEach(report => {
            const priorityClass = report.priority;
            const priorityIcon = report.priority === 'high' ? '🔴' : report.priority === 'medium' ? '🟡' : '🟢';
            
            container.innerHTML += `
                <div class="report-item">
                    <div class="report-priority ${priorityClass}">${priorityIcon}</div>
                    <div class="report-info">
                        <h4>${report.type}</h4>
                        <p>Reported by ${report.reporter}</p>
                    </div>
                    <button class="btn-small" onclick="admin.viewReport(${report.id})">Review</button>
                </div>
            `;
        });
    }

    // User management functions
    viewUser(username) {
        alert(`Viewing user: ${username}`);
        // window.location.href = `admin-users.html?user=${username}`;
    }

    warnUser(username) {
        if (confirm(`Send warning to ${username}?`)) {
            this.showNotification(`Warning sent to ${username}`, 'success');
        }
    }

    banUser(username) {
        if (confirm(`Are you sure you want to ban ${username}?`)) {
            this.showNotification(`${username} has been banned`, 'warning');
            
            // Update UI
            const row = event?.target?.closest('tr');
            if (row) {
                const statusBadge = row.querySelector('.status-badge');
                if (statusBadge) {
                    statusBadge.textContent = 'Banned';
                    statusBadge.className = 'status-badge banned';
                }
            }
        }
    }

    unbanUser(username) {
        if (confirm(`Unban ${username}?`)) {
            this.showNotification(`${username} has been unbanned`, 'success');
            
            const row = event?.target?.closest('tr');
            if (row) {
                const statusBadge = row.querySelector('.status-badge');
                if (statusBadge) {
                    statusBadge.textContent = 'Active';
                    statusBadge.className = 'status-badge active';
                }
            }
        }
    }

    // Battle management functions
    createBattle() {
        const modal = document.getElementById('createBattleModal');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    closeModal() {
        const modal = document.getElementById('createBattleModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    submitBattle(event) {
        event.preventDefault();
        this.showNotification('Battle created successfully!', 'success');
        this.closeModal();
    }

    endBattle(id) {
        if (confirm(`End battle #${id}?`)) {
            this.showNotification(`Battle #${id} ended`, 'info');
        }
    }

    deleteBattle(id) {
        if (confirm(`Are you sure you want to delete battle #${id}?`)) {
            this.showNotification(`Battle #${id} deleted`, 'warning');
            const row = event?.target?.closest('tr');
            if (row) row.remove();
        }
    }

    // Report management functions
    viewReport(id) {
        alert(`Viewing report #${id} details`);
    }

    approveReport(id) {
        if (confirm('Approve this report and take action?')) {
            this.showNotification(`Report #${id} approved - User warned`, 'success');
            
            const card = event?.target?.closest('.report-card');
            if (card) {
                card.classList.remove('pending');
                card.classList.add('resolved');
                const header = card.querySelector('.report-header .report-priority');
                if (header) {
                    header.innerHTML = '<i class="fas fa-check-circle"></i> Resolved';
                }
            }
        }
    }

    rejectReport(id) {
        if (confirm('Reject this report?')) {
            this.showNotification(`Report #${id} rejected`, 'info');
            const card = event?.target?.closest('.report-card');
            if (card) card.remove();
        }
    }

    // Filter functions
    filterUsers(filter) {
        this.updateActiveFilter(filter);
        console.log('Filtering users:', filter);
    }

    filterBattles(filter) {
        this.updateActiveFilter(filter);
        console.log('Filtering battles:', filter);
    }

    filterReports(filter) {
        this.updateActiveFilter(filter);
        console.log('Filtering reports:', filter);
    }

    updateActiveFilter(filter) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        if (event) {
            event.target.classList.add('active');
        }
    }

    // Search function
    search(query) {
        console.log('Searching:', query);
    }

    // Clear cache
    clearCache() {
        if (confirm('Clear system cache?')) {
            this.showNotification('Cache cleared successfully!', 'success');
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Search inputs
        const searchInputs = document.querySelectorAll('.search-box input');
        searchInputs.forEach(input => {
            input.addEventListener('keyup', (e) => {
                this.search(e.target.value);
            });
        });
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

// Initialize admin panel
const admin = new AdminPanel();

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('admin')) {
        admin.init();
    }
});

// Global functions for HTML onclick
function viewUser(username) { admin.viewUser(username); }
function warnUser(username) { admin.warnUser(username); }
function banUser(username) { admin.banUser(username); }
function unbanUser(username) { admin.unbanUser(username); }
function createBattle() { admin.createBattle(); }
function closeModal() { admin.closeModal(); }
function submitBattle(event) { admin.submitBattle(event); }
function endBattle(id) { admin.endBattle(id); }
function deleteBattle(id) { admin.deleteBattle(id); }
function viewReport(id) { admin.viewReport(id); }
function approveReport(id) { admin.approveReport(id); }
function rejectReport(id) { admin.rejectReport(id); }
function filterUsers(filter) { admin.filterUsers(filter); }
function filterBattles(filter) { admin.filterBattles(filter); }
function filterReports(filter) { admin.filterReports(filter); }
function searchUsers() { 
    const search = document.getElementById('searchInput')?.value;
    admin.search(search);
}
function clearCache() { admin.clearCache(); }
function logout() { admin.logout(); }