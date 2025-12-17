import * as LocalAuthentication from 'expo-local-authentication';
import { useEffect, useState } from 'react';

export const useBiometrics = () => {
    const [isAvailable, setIsAvailable] = useState(false);
    const [biometricType, setBiometricType] = useState<string | null>(null);

    useEffect(() => {
        checkBiometricAvailability();
    }, []);

    const checkBiometricAvailability = async () => {
        try {
            const compatible = await LocalAuthentication.hasHardwareAsync();
            const enrolled = await LocalAuthentication.isEnrolledAsync();
            const types = await LocalAuthentication.supportedAuthenticationTypesAsync();

            setIsAvailable(compatible && enrolled);
            
            if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
                setBiometricType('Face ID');
            } else if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
                setBiometricType('Touch ID');
            }
        } catch (error) {
            console.error('Error checking biometric availability:', error);
            setIsAvailable(false);
        }
    };

    const authenticate = async (): Promise<boolean> => {
        try {
            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: `Use ${biometricType || 'biometrics'} to unlock`,
                fallbackLabel: 'Use PIN Code',
                cancelLabel: 'Cancel',
                disableDeviceFallback: false,
            });

            return result.success;
        } catch (error) {
            console.error('Biometric authentication error:', error);
            return false;
        }
    };

    return {
        isAvailable,
        biometricType,
        authenticate,
    };
};
