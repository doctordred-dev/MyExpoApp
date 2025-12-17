import { CONFIG } from '@/src/constants/config';
import { createRoute, routes } from '@/src/types/navigation';
import { keychainService } from '@/src/utils/keychain';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function Index() {
    const router = useRouter();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        bootstrapAsync();
    }, []);

    const bootstrapAsync = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, CONFIG.SPLASH_DURATION));
            
            const token = await keychainService.getToken();
            const pin = await keychainService.getPinCode();

            if (token && pin) {
                router.replace(createRoute(routes.auth.pinCode));
            } else {
                router.replace(createRoute(routes.auth.welcome));
            }
        } catch (error) {
            console.error('Bootstrap error:', error);
            router.replace(createRoute(routes.auth.welcome));
        } finally {
            setIsReady(true);
            await SplashScreen.hideAsync();
        }
    };

    return <View />;
}
