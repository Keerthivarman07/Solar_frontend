// Base URL for the Django backend
const API_BASE_URL = 'http://localhost:8000/api';

// Helper function for authenticated fetch requests
const authFetch = async (url: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('access_token');

    const headers = new Headers(options.headers);
    headers.set('Content-Type', 'application/json');

    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    let response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers,
    });

    // Handle token refresh on 401
    if (response.status === 401 && token) {
        const refreshToken = localStorage.getItem('refresh_token');

        if (refreshToken) {
            try {
                // Try to refresh the token
                const refreshResponse = await fetch(`${API_BASE_URL}/token/refresh/`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ refresh: refreshToken }),
                });

                if (refreshResponse.ok) {
                    const { access } = await refreshResponse.json();
                    localStorage.setItem('access_token', access);

                    // Retry the original request with new token
                    headers.set('Authorization', `Bearer ${access}`);
                    response = await fetch(`${API_BASE_URL}${url}`, {
                        ...options,
                        headers,
                    });
                } else {
                    // Refresh failed, clear tokens and redirect
                    tokenManager.clearTokens();
                    window.location.href = '/login';
                    throw new Error('Session expired');
                }
            } catch (error) {
                tokenManager.clearTokens();
                window.location.href = '/login';
                throw error;
            }
        } else {
            tokenManager.clearTokens();
            window.location.href = '/login';
            throw new Error('No refresh token');
        }
    }

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Request failed' }));
        throw new Error(error.detail || error.message || 'Request failed');
    }

    return response.json();
};

// Auth API
export const authAPI = {
    signup: async (username: string, email: string, password: string) => {
        const response = await fetch(`${API_BASE_URL}/signup/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, email, password }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(JSON.stringify(error));
        }

        return response.json();
    },

    login: async (username: string, password: string) => {
        const response = await fetch(`${API_BASE_URL}/login/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ detail: 'Login failed' }));
            throw new Error(error.detail || 'Login failed');
        }

        return response.json();
    },

    refreshToken: async (refreshToken: string) => {
        const response = await fetch(`${API_BASE_URL}/token/refresh/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refresh: refreshToken }),
        });

        if (!response.ok) {
            throw new Error('Token refresh failed');
        }

        return response.json();
    },
};

// Dashboard API
export const dashboardAPI = {
    getData: async () => {
        return authFetch('/dashboard/');
    },
};

// Token management
export const tokenManager = {
    setTokens: (access: string, refresh: string) => {
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);
    },

    getAccessToken: () => localStorage.getItem('access_token'),

    getRefreshToken: () => localStorage.getItem('refresh_token'),

    clearTokens: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
    },

    setUser: (user: any) => {
        localStorage.setItem('user', JSON.stringify(user));
    },

    getUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },
};

