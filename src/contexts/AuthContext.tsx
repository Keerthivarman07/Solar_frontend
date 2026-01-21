import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI, tokenManager } from '@/services/api';
import { useNavigate } from 'react-router-dom';

interface User {
    id: number;
    username: string;
    email: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (username: string, password: string) => Promise<void>;
    signup: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check for existing auth on mount
    useEffect(() => {
        const initializeAuth = () => {
            const storedUser = tokenManager.getUser();
            const accessToken = tokenManager.getAccessToken();

            if (storedUser && accessToken) {
                setUser(storedUser);
            }
            setIsLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (username: string, password: string) => {
        try {
            const data = await authAPI.login(username, password);

            // Store tokens
            tokenManager.setTokens(data.access, data.refresh);

            // Store user info (extract from token or API response)
            // For now, we'll store username. Backend should return user info.
            const userData = { id: 0, username, email: '' }; // Placeholder
            tokenManager.setUser(userData);
            setUser(userData);
        } catch (error: any) {
            throw new Error(error.response?.data?.detail || 'Login failed');
        }
    };

    const signup = async (username: string, email: string, password: string) => {
        try {
            const data = await authAPI.signup(username, email, password);

            // Store tokens
            tokenManager.setTokens(data.access, data.refresh);

            // Store user info
            tokenManager.setUser(data.user);
            setUser(data.user);
        } catch (error: any) {
            const errorMessage = error.response?.data?.username ||
                error.response?.data?.email ||
                error.response?.data?.password ||
                'Signup failed';
            throw new Error(errorMessage);
        }
    };

    const logout = () => {
        tokenManager.clearTokens();
        setUser(null);
    };

    const value = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
