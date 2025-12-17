import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

const PIN_KEY = 'user_pin';
const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';
const BIOMETRIC_ENABLED_KEY = 'biometric_enabled';

export const keychainService = {
    savePinCode: async (pin: string): Promise<boolean> => {
        try {
            await Keychain.setGenericPassword(PIN_KEY, pin, {
                service: PIN_KEY,
            });
            return true;
        } catch (error) {
            try {
                await AsyncStorage.setItem(PIN_KEY, pin);
                return true;
            } catch (fallbackError) {
                console.error('Failed to save PIN:', fallbackError);
                return false;
            }
        }
    },

    getPinCode: async (): Promise<string | null> => {
        try {
            const credentials = await Keychain.getGenericPassword({
                service: PIN_KEY,
            });
            return credentials ? credentials.password : null;
        } catch (error) {
            try {
                return await AsyncStorage.getItem(PIN_KEY);
            } catch (fallbackError) {
                console.error('Failed to get PIN:', fallbackError);
                return null;
            }
        }
    },

    deletePinCode: async (): Promise<boolean> => {
        try {
            await Keychain.resetGenericPassword({
                service: PIN_KEY,
            });
            return true;
        } catch (error) {
            try {
                await AsyncStorage.removeItem(PIN_KEY);
                return true;
            } catch (fallbackError) {
                console.error('Failed to delete PIN:', fallbackError);
                return false;
            }
        }
    },

    saveToken: async (token: string): Promise<boolean> => {
        try {
            await Keychain.setGenericPassword(TOKEN_KEY, token, {
                service: TOKEN_KEY,
            });
            return true;
        } catch (error) {
            try {
                await AsyncStorage.setItem(TOKEN_KEY, token);
                return true;
            } catch (fallbackError) {
                console.error('Failed to save token:', fallbackError);
                return false;
            }
        }
    },

    getToken: async (): Promise<string | null> => {
        try {
            const credentials = await Keychain.getGenericPassword({
                service: TOKEN_KEY,
            });
            return credentials ? credentials.password : null;
        } catch (error) {
            try {
                return await AsyncStorage.getItem(TOKEN_KEY);
            } catch (fallbackError) {
                console.error('Failed to get token:', fallbackError);
                return null;
            }
        }
    },

    deleteToken: async (): Promise<boolean> => {
        try {
            await Keychain.resetGenericPassword({
                service: TOKEN_KEY,
            });
            return true;
        } catch (error) {
            try {
                await AsyncStorage.removeItem(TOKEN_KEY);
                return true;
            } catch (fallbackError) {
                console.error('Failed to delete token:', fallbackError);
                return false;
            }
        }
    },

    saveRefreshToken: async (token: string): Promise<boolean> => {
        try {
            await Keychain.setGenericPassword(REFRESH_TOKEN_KEY, token, {
                service: REFRESH_TOKEN_KEY,
            });
            return true;
        } catch (error) {
            try {
                await AsyncStorage.setItem(REFRESH_TOKEN_KEY, token);
                return true;
            } catch (fallbackError) {
                console.error('Failed to save refresh token:', fallbackError);
                return false;
            }
        }
    },

    getRefreshToken: async (): Promise<string | null> => {
        try {
            const credentials = await Keychain.getGenericPassword({
                service: REFRESH_TOKEN_KEY,
            });
            return credentials ? credentials.password : null;
        } catch (error) {
            try {
                return await AsyncStorage.getItem(REFRESH_TOKEN_KEY);
            } catch (fallbackError) {
                console.error('Failed to get refresh token:', fallbackError);
                return null;
            }
        }
    },

    deleteRefreshToken: async (): Promise<boolean> => {
        try {
            await Keychain.resetGenericPassword({
                service: REFRESH_TOKEN_KEY,
            });
            return true;
        } catch (error) {
            try {
                await AsyncStorage.removeItem(REFRESH_TOKEN_KEY);
                return true;
            } catch (fallbackError) {
                console.error('Failed to delete refresh token:', fallbackError);
                return false;
            }
        }
    },

    setBiometricEnabled: async (enabled: boolean): Promise<void> => {
        await AsyncStorage.setItem(BIOMETRIC_ENABLED_KEY, enabled.toString());
    },

    isBiometricEnabled: async (): Promise<boolean> => {
        const value = await AsyncStorage.getItem(BIOMETRIC_ENABLED_KEY);
        return value === 'true';
    },
};
