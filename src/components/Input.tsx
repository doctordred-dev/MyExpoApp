import { Colors } from '@/src/constants/theme';
import React, { forwardRef } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
}

export const Input = forwardRef<TextInput, InputProps>(
    ({ label, error, style, ...props }, ref) => {
        return (
            <View style={styles.container}>
                {label && <Text style={styles.label}>{label}</Text>}
                <TextInput
                    ref={ref}
                    style={[
                        styles.input,
                        error && styles.inputError,
                        style
                    ]}
                    placeholderTextColor={Colors.textPrimary}
                    {...props}
                />
                {error && <Text style={styles.errorText}>{error}</Text>}
            </View>
        );
    }
);

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textSecondary,
        marginBottom: 8,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 16,
        backgroundColor: '#fff',
        color: Colors.textSecondary,
    },
    inputError: {
        borderColor: '#FF3B30',
    },
    errorText: {
        fontSize: 12,
        color: '#FF3B30',
        marginTop: 4,
    },
});
