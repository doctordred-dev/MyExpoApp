import { apiClient } from './axios';

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface RegisterCredentials {
    email: string;
    password: string;
    name?: string;
}

export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    username: string;
    image?: string;
}

export interface LoginResponse {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: string;
    image: string;
    accessToken: string;
    refreshToken: string;
}

export interface RegisterResponse {
    user: User;
}

export interface RefreshTokenResponse {
    accessToken: string;
    refreshToken: string;
}

export const authApi = {
    register: async (credentials: RegisterCredentials): Promise<RegisterResponse> => {
        const { data } = await apiClient.post<User>('/users/add', {
            firstName: credentials.name?.split(' ')[0] || '',
            lastName: credentials.name?.split(' ')[1] || '',
            email: credentials.email,
            username: credentials.email.split('@')[0],
        });
        
        return {
            user: data,
        };
    },

    login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
        const { data } = await apiClient.post<LoginResponse>('/auth/login', {
            username: credentials.username,
            password: credentials.password,
            expiresInMins: 30,
        });
        
        return data;
    },

    logout: async (): Promise<void> => {
        return Promise.resolve();
    },

    getCurrentUser: async (): Promise<User> => {
        const { data } = await apiClient.get<User>('/auth/me');
        return data;
    },

    refreshToken: async (refreshToken: string): Promise<RefreshTokenResponse> => {
        const { data } = await apiClient.post<RefreshTokenResponse>(
            '/auth/refresh',
            {
                refreshToken: refreshToken,
                expiresInMins: 60,
            }
        );
        return data;
    },
};
