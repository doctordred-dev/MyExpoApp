import { CONFIG } from '@/src/constants/config';
import { setToken } from '@/src/store/auth.slice';
import { store } from '@/src/store/store';
import { keychainService } from '@/src/utils/keychain';
import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: CONFIG.API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    }
});

apiClient.interceptors.request.use(
    (config) => {
        const token = store.getState().auth.token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

interface QueueItem {
    resolve: (token: string | null) => void;
    reject: (error: Error) => void;
}

let isRefreshing = false;
let failedQueue: QueueItem[] = [];

const processQueue = (error: Error | null, token: string | null = null): void => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then((token) => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        return apiClient(originalRequest);
                    })
                    .catch((err) => Promise.reject(err));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const refreshToken = await keychainService.getRefreshToken();
                
                if (!refreshToken) {
                    throw new Error('No refresh token available');
                }

                const { data } = await apiClient.post('/auth/refresh', {
                    refreshToken: refreshToken,
                    expiresInMins: 60,
                });

                const newAccessToken = data.accessToken;
                const newRefreshToken = data.refreshToken;

                store.dispatch(setToken(newAccessToken));
                await keychainService.saveToken(newAccessToken);
                await keychainService.saveRefreshToken(newRefreshToken);

                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                processQueue(null, newAccessToken);

                return apiClient(originalRequest);
            } catch (refreshError) {
                const error = refreshError instanceof Error ? refreshError : new Error('Token refresh failed');
                processQueue(error, null);
                
                await keychainService.deleteToken();
                await keychainService.deleteRefreshToken();
                await keychainService.deletePinCode();
                
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);