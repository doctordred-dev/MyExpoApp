import { Button } from '@/src/components/Button';
import { CONFIG, UI_STRINGS } from '@/src/constants/config';
import { Colors } from '@/src/constants/theme';
import { useBiometrics } from '@/src/hooks/useBiometrics';
import { createRoute, routes } from '@/src/types/navigation';
import { keychainService } from '@/src/utils/keychain';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

type PinMode = 'create' | 'repeat' | 'enter';

export const PinCodeScreen = () => {
    const router = useRouter();
    const { isAvailable, biometricType, authenticate } = useBiometrics();
    
    const [mode, setMode] = useState<PinMode>('create');
    const [pin, setPin] = useState('');
    const [firstPin, setFirstPin] = useState('');
    const [error, setError] = useState(false);
    const [biometricChecked, setBiometricChecked] = useState(false);

    useEffect(() => {
        checkExistingPin();
    }, []);

    useEffect(() => {
        if (mode === 'enter' && !biometricChecked) {
            tryBiometricAuth();
        }
    }, [mode]);

    const checkExistingPin = async () => {
        const existingPin = await keychainService.getPinCode();
        if (existingPin) {
            setMode('enter');
        }
    };

    const tryBiometricAuth = async () => {
        setBiometricChecked(true);
        
        const biometricEnabled = await keychainService.isBiometricEnabled();
        const LocalAuthentication = await import('expo-local-authentication');
        const compatible = await LocalAuthentication.hasHardwareAsync();
        const enrolled = await LocalAuthentication.isEnrolledAsync();
        const actuallyAvailable = compatible && enrolled;
        
        if (actuallyAvailable && biometricEnabled) {
            const success = await authenticate();
            if (success) {
                router.replace(createRoute(routes.tabs.home));
            }
        }
    };

    const askBiometricPermission = () => {
        if (!isAvailable) {
            router.replace('/(tabs)/home' as any);
            return;
        }

        Alert.alert(
            `Do you want to allow "App" to use ${biometricType}?`,
            `${biometricType} Authentication`,
            [
                {
                    text: "Don't Allow",
                    onPress: async () => {
                        await keychainService.setBiometricEnabled(false);
                        router.replace(createRoute(routes.tabs.home));
                    },
                    style: 'cancel',
                },
                {
                    text: 'Allow',
                    onPress: async () => {
                        await keychainService.setBiometricEnabled(true);
                        router.replace(createRoute(routes.tabs.home));
                    },
                },
            ],
            { cancelable: false }
        );
    };

    const handleNumberPress = (num: number) => {
        if (pin.length < CONFIG.PIN_LENGTH) {
            setPin(pin + num);
            setError(false);
        }
    };

    const handleDelete = () => {
        setPin(pin.slice(0, -1));
        setError(false);
    };

    const handleContinue = async () => {
        if (pin.length !== CONFIG.PIN_LENGTH) return;

        if (mode === 'create') {
            setFirstPin(pin);
            setPin('');
            setMode('repeat');
        } else if (mode === 'repeat') {
            if (pin === firstPin) {
                await keychainService.savePinCode(pin);
                askBiometricPermission();
            } else {
                setError(true);
                setPin('');
                setTimeout(() => {
                    setError(false);
                }, 1000);
            }
        } else if (mode === 'enter') {
            const savedPin = await keychainService.getPinCode();
            if (pin === savedPin) {
                router.replace(createRoute(routes.tabs.home));
            } else {
                setError(true);
                setPin('');
                setTimeout(() => {
                    setError(false);
                }, 1000);
            }
        }
    };

    const getTitle = () => {
        switch (mode) {
            case 'create':
                return 'Create a Pin code';
            case 'repeat':
                return 'Repeat a Pin code';
            case 'enter':
                return 'Enter PIN Code';
        }
    };

    const renderDots = () => {
        return (
            <View style={styles.dotsContainer}>
                {[...Array(CONFIG.PIN_LENGTH)].map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            index < pin.length && styles.dotFilled,
                            error && styles.dotError,
                        ]}
                    />
                ))}
            </View>
        );
    };

    const renderNumpad = () => {
        const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        
        return (
            <View style={styles.numpadContainer}>
                <View style={styles.numpadGrid}>
                    {numbers.map((num) => (
                        <TouchableOpacity
                            key={num}
                            style={styles.numButton}
                            onPress={() => handleNumberPress(num)}
                        >
                            <Text style={styles.numText}>{num}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.numpadBottom}>
                    <View style={styles.numButton} />
                    <TouchableOpacity
                        style={styles.numButton}
                        onPress={() => handleNumberPress(0)}
                    >
                        <Text style={styles.numText}>0</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.numButton}
                        onPress={handleDelete}
                    >
                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <Path d="M6 18L18 6M6 6l12 12" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </Svg>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    const handleBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace(createRoute(routes.auth.welcome));
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                <Text style={styles.backText}>{UI_STRINGS.BACK_ICON}</Text>
            </TouchableOpacity>

            <View style={styles.iconContainer}>
                <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <Path d="M12 2C10.0222 2 8.08879 2.58649 6.4443 3.6853C4.79981 4.78412 3.51809 6.3459 2.76121 8.17317C2.00433 10.0004 1.8063 12.0111 2.19215 13.9509C2.578 15.8907 3.53041 17.6725 4.92894 19.0711C6.32746 20.4696 8.10929 21.422 10.0491 21.8079C11.9889 22.1937 13.9996 21.9957 15.8268 21.2388C17.6541 20.4819 19.2159 19.2002 20.3147 17.5557C21.4135 15.9112 22 13.9778 22 12C22 10.6868 21.7413 9.38642 21.2388 8.17317C20.7363 6.95991 19.9997 5.85752 19.0711 4.92893C18.1425 4.00035 17.0401 3.26375 15.8268 2.7612C14.6136 2.25866 13.3132 2 12 2ZM12 20C10.4178 20 8.87104 19.5308 7.55544 18.6518C6.23985 17.7727 5.21447 16.5233 4.60897 15.0615C4.00347 13.5997 3.84504 11.9911 4.15372 10.4393C4.4624 8.88743 5.22433 7.46197 6.34315 6.34315C7.46197 5.22433 8.88743 4.4624 10.4393 4.15372C11.9911 3.84504 13.5997 4.00346 15.0615 4.60896C16.5233 5.21447 17.7727 6.23984 18.6518 7.55544C19.5308 8.87103 20 10.4177 20 12C20 14.1217 19.1572 16.1566 17.6569 17.6569C16.1566 19.1571 14.1217 20 12 20Z" fill="#00A385"/>
                    <Path d="M12 6V12L16 14" stroke="#00A385" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </Svg>
            </View>

            <Text style={styles.title}>{getTitle()}</Text>
            <Text style={styles.subtitle}>enter 5 digit code:</Text>

            {renderDots()}
            {renderNumpad()}

            <View style={styles.buttonContainer}>
                <Button
                    title="Continue"
                    onPress={handleContinue}
                    disabled={pin.length !== CONFIG.PIN_LENGTH}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 24,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
        marginLeft: -8,
    },
    backText: {
        fontSize: 24,
        color: Colors.textSecondary,
        fontWeight: '300',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F2FAF7',
        borderWidth: 1,
        borderColor: '#E9F7F2',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 20,
        marginBottom: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'center',
        marginBottom: 32,
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
        marginBottom: 60,
    },
    dot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#E5E7EB',
    },
    dotFilled: {
        backgroundColor: Colors.primary,
    },
    dotError: {
        backgroundColor: '#EF4444',
    },
    numpadContainer: {
        marginBottom: 40,
    },
    numpadGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 24,
        marginBottom: 24,
    },
    numpadBottom: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 24,
    },
    numButton: {
        width: 80,
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
    },
    numText: {
        fontSize: 32,
        fontWeight: '400',
        color: '#1F2937',
    },
    buttonContainer: {
        paddingBottom: 34,
    },
});