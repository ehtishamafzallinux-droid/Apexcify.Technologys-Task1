// ========== API HANDLER ==========

const API = {
    // Base URL - Change this when backend is ready
    baseURL: 'http://localhost:5000/api',
    // baseURL: 'http://localhost:8000/api', // For Django
    
    headers: {
        'Content-Type': 'application/json',
    },
    
    // Helper to add auth token
    getHeaders() {
        const headers = { ...this.headers };
        const token = localStorage.getItem('token');
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        return headers;
    },
    
    // ========== AUTH ENDPOINTS ==========
    
    // Login
    async login(email, password) {
        try {
            const response = await fetch(`${this.baseURL}/auth/login`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({ email, password })
            });
            return await response.json();
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Signup
    async signup(userData) {
        try {
            const response = await fetch(`${this.baseURL}/auth/signup`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(userData)
            });
            return await response.json();
        } catch (error) {
            console.error('Signup error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Logout
    async logout() {
        try {
            const response = await fetch(`${this.baseURL}/auth/logout`, {
                method: 'POST',
                headers: this.getHeaders()
            });
            return await response.json();
        } catch (error) {
            console.error('Logout error:', error);
            return { success: false };
        }
    },
    
    // Forgot Password
    async forgotPassword(email) {
        try {
            const response = await fetch(`${this.baseURL}/auth/forgot-password`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({ email })
            });
            return await response.json();
        } catch (error) {
            console.error('Forgot password error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Reset Password
    async resetPassword(token, newPassword) {
        try {
            const response = await fetch(`${this.baseURL}/auth/reset-password`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({ token, newPassword })
            });
            return await response.json();
        } catch (error) {
            console.error('Reset password error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Verify Email
    async verifyEmail(token) {
        try {
            const response = await fetch(`${this.baseURL}/auth/verify-email/${token}`);
            return await response.json();
        } catch (error) {
            console.error('Verify email error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // ========== USER ENDPOINTS ==========
    
    // Get current user
    async getCurrentUser() {
        try {
            const response = await fetch(`${this.baseURL}/users/me`, {
                headers: this.getHeaders()
            });
            return await response.json();
        } catch (error) {
            console.error('Get user error:', error);
            return null;
        }
    },
    
    // Update profile
    async updateProfile(userData) {
        try {
            const response = await fetch(`${this.baseURL}/users/profile`, {
                method: 'PUT',
                headers: this.getHeaders(),
                body: JSON.stringify(userData)
            });
            return await response.json();
        } catch (error) {
            console.error('Update profile error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Upload avatar
    async uploadAvatar(formData) {
        try {
            const response = await fetch(`${this.baseURL}/users/avatar`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: formData
            });
            return await response.json();
        } catch (error) {
            console.error('Upload avatar error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Get user by username
    async getUserByUsername(username) {
        try {
            const response = await fetch(`${this.baseURL}/users/${username}`);
            return await response.json();
        } catch (error) {
            console.error('Get user error:', error);
            return null;
        }
    },
    
    // ========== BATTLE ENDPOINTS ==========
    
    // Get live battles
    async getLiveBattles() {
        try {
            const response = await fetch(`${this.baseURL}/battles/live`);
            return await response.json();
        } catch (error) {
            console.error('Get battles error:', error);
            return [];
        }
    },
    
    // Get battle by ID
    async getBattleById(battleId) {
        try {
            const response = await fetch(`${this.baseURL}/battles/${battleId}`);
            return await response.json();
        } catch (error) {
            console.error('Get battle error:', error);
            return null;
        }
    },
    
    // Create battle
    async createBattle(battleData) {
        try {
            const response = await fetch(`${this.baseURL}/battles`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify(battleData)
            });
            return await response.json();
        } catch (error) {
            console.error('Create battle error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Vote in battle
    async vote(battleId, memeId) {
        try {
            const response = await fetch(`${this.baseURL}/battles/${battleId}/vote`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({ memeId })
            });
            return await response.json();
        } catch (error) {
            console.error('Vote error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // ========== MEME ENDPOINTS ==========
    
    // Upload meme
    async uploadMeme(formData) {
        try {
            const response = await fetch(`${this.baseURL}/memes`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: formData
            });
            return await response.json();
        } catch (error) {
            console.error('Upload meme error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Get memes by user
    async getUserMemes(userId) {
        try {
            const response = await fetch(`${this.baseURL}/memes/user/${userId}`);
            return await response.json();
        } catch (error) {
            console.error('Get memes error:', error);
            return [];
        }
    },
    
    // Like meme
    async likeMeme(memeId) {
        try {
            const response = await fetch(`${this.baseURL}/memes/${memeId}/like`, {
                method: 'POST',
                headers: this.getHeaders()
            });
            return await response.json();
        } catch (error) {
            console.error('Like error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // Comment on meme
    async commentMeme(memeId, comment) {
        try {
            const response = await fetch(`${this.baseURL}/memes/${memeId}/comment`, {
                method: 'POST',
                headers: this.getHeaders(),
                body: JSON.stringify({ comment })
            });
            return await response.json();
        } catch (error) {
            console.error('Comment error:', error);
            return { success: false, message: 'Network error' };
        }
    },
    
    // ========== LEADERBOARD ==========
    
    // Get leaderboard
    async getLeaderboard(timeframe = 'all') {
        try {
            const response = await fetch(`${this.baseURL}/leaderboard?timeframe=${timeframe}`);
            return await response.json();
        } catch (error) {
            console.error('Get leaderboard error:', error);
            return [];
        }
    },
    
    // ========== NOTIFICATIONS ==========
    
    // Get notifications
    async getNotifications() {
        try {
            const response = await fetch(`${this.baseURL}/notifications`, {
                headers: this.getHeaders()
            });
            return await response.json();
        } catch (error) {
            console.error('Get notifications error:', error);
            return [];
        }
    },
    
    // Mark notification as read
    async markNotificationRead(notificationId) {
        try {
            const response = await fetch(`${this.baseURL}/notifications/${notificationId}/read`, {
                method: 'PUT',
                headers: this.getHeaders()
            });
            return await response.json();
        } catch (error) {
            console.error('Mark read error:', error);
            return { success: false };
        }
    }
};