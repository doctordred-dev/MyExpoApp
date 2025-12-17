import { authApi, LoginCredentials, LoginResponse, RegisterCredentials, RegisterResponse } from '@/src/api/auth.api';
import { logout as logoutAction, setToken } from '@/src/store/auth.slice';
import { RootState } from '@/src/store/store';
import { clearUser, setUser } from '@/src/store/user.slice';
import { keychainService } from '@/src/utils/keychain';
import { useMutation } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';

export const useAuth = () => {
    const dispatch = useDispatch();
    const { token, isAuthenticated } = useSelector((state: RootState) => state.auth);
    const user = useSelector((state: RootState) => state.user);

    const loginMutation = useMutation<LoginResponse, Error, LoginCredentials>({
        mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
        onSuccess: async (response) => {
            dispatch(setToken(response.accessToken));
            dispatch(setUser({
                id: response.id,
                username: response.username,
                email: response.email,
                name: `${response.firstName} ${response.lastName}`,
                image: response.image,
            }));
            
            await keychainService.saveToken(response.accessToken);
            await keychainService.saveRefreshToken(response.refreshToken);
        },
    });

    const registerMutation = useMutation<RegisterResponse, Error, RegisterCredentials>({
        mutationFn: (credentials: RegisterCredentials) => authApi.register(credentials),
        onSuccess: async (response) => {
            const { user } = response;
            
            dispatch(setUser({
                id: user.id,
                username: user.username,
                email: user.email,
                name: `${user.firstName} ${user.lastName}`,
                image: user.image,
            }));
        },
    });

    const logout = async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error('Logout API error:', error);
        } finally {
            dispatch(logoutAction());
            dispatch(clearUser());
            await keychainService.deleteToken();
            await keychainService.deleteRefreshToken();
            await keychainService.deletePinCode();
        }
    };

    return {
        isAuthenticated,
        token,
        user,
        login: loginMutation.mutate,
        loginAsync: loginMutation.mutateAsync,
        isLoggingIn: loginMutation.isPending,
        loginError: loginMutation.error,
        register: registerMutation.mutate,
        registerAsync: registerMutation.mutateAsync,
        isRegistering: registerMutation.isPending,
        registerError: registerMutation.error,
        logout,
    };
};
