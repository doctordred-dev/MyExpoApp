import { Colors } from '@/src/constants/theme';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

interface PinCodeInputProps {
    length?: number;
    onComplete: (pin: string) => void;
    error?: boolean;
}

export const PinCodeInput: React.FC<PinCodeInputProps> = ({
    length = 4,
    onComplete,
    error = false,
}) => {
    const [pin, setPin] = useState('');
    const inputRef = useRef<TextInput>(null);

    useEffect(() => {
        if (pin.length === length) {
            onComplete(pin);
        }
    }, [pin, length, onComplete]);

    const handlePress = () => {
        inputRef.current?.focus();
    };

    const handleChangeText = (text: string) => {
        const numericText = text.replace(/[^0-9]/g, '');
        if (numericText.length <= length) {
            setPin(numericText);
        }
    };

    return (
        <Pressable onPress={handlePress} style={styles.container}>
            <TextInput
                ref={inputRef}
                value={pin}
                onChangeText={handleChangeText}
                keyboardType="number-pad"
                maxLength={length}
                style={styles.hiddenInput}
                autoFocus
            />
            
            <View style={styles.dotsContainer}>
                {Array.from({ length }).map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            pin.length > index && styles.dotFilled,
                            error && styles.dotError,
                        ]}
                    />
                ))}
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
    },
    hiddenInput: {
        position: 'absolute',
        opacity: 0,
    },
    dotsContainer: {
        flexDirection: 'row',
        gap: 16,
    },
    dot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: Colors.textPrimary,
        backgroundColor: 'transparent',
    },
    dotFilled: {
        backgroundColor: Colors.primary,
        borderColor: Colors.primary,
    },
    dotError: {
        borderColor: '#FF3B30',
        backgroundColor: '#FF3B30',
    },
});
