import { Button } from '@/src/components/Button';
import { UI_STRINGS } from '@/src/constants/config';
import { Colors } from '@/src/constants/theme';
import { useAuth } from '@/src/hooks/useAuth';
import { createRoute, routes } from '@/src/types/navigation';
import { getErrorMessage } from '@/src/utils/errorHandler';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Svg, { Ellipse, Path } from 'react-native-svg';

interface RegisterFormData {
    name: string;
    email: string;
    password: string;
}

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,64}$/;

export const RegisterScreen = () => {
    const router = useRouter();
    const { register, isRegistering, registerError } = useAuth();
    const [showPassword, setShowPassword] = useState(false);

    const { control, handleSubmit, formState: { errors } } = useForm<RegisterFormData>({
        defaultValues: {
            name: '',
            email: '',
            password: '',
        },
    });

    const onSubmit = async (data: RegisterFormData) => {
        try {
            await register({
                email: data.email,
                password: data.password,
                name: data.name,
            });
            router.replace(createRoute(routes.auth.login));
        } catch (error) {
            console.error('Registration error:', getErrorMessage(error));
        }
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
            <View style={styles.background}>
                <TouchableOpacity style={styles.backButton} onPress={handleBack}>
                    <Text style={styles.backText}>{UI_STRINGS.BACK_ICON}</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.modalContainer}>
                <KeyboardAwareScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    bounces={true}
                    enableOnAndroid={true}
                    enableAutomaticScroll={true}
                    extraScrollHeight={1}
                    extraHeight={10}
                >
                    <View style={styles.header}>
                        <Svg width="49" height="53" viewBox="0 0 49 53" fill="none" style={styles.icon}>
                            <Ellipse cx="24.5" cy="26.3278" rx="24" ry="25.8278" fill="#F2FAF7" stroke="#E9F7F2"/>
                            <Path d="M15.5 34.9371L15.6354 34.0003C15.8096 32.7954 16.5074 31.7197 17.6289 31.2463C18.934 30.6953 20.8468 30.0806 22.8846 30.0806C24.9224 30.0806 26.8352 30.6953 28.1403 31.2463C29.2618 31.7197 29.9597 32.7954 30.1338 34.0003L30.2692 34.9371" stroke="#00A385" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                            <Path d="M31.7036 23.8195V28.1349" stroke="#00A385" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <Path d="M33.7497 25.977H29.6597" stroke="#00A385" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <Path d="M22.8848 26.5485C25.1506 26.5485 26.9874 24.5719 26.9874 22.1335C26.9874 19.6952 25.1506 17.7185 22.8848 17.7185C20.619 17.7185 18.7822 19.6952 18.7822 22.1335C18.7822 24.5719 20.619 26.5485 22.8848 26.5485Z" stroke="#00A385" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                        </Svg>
                        <View style={styles.headerText}>
                        <Text style={styles.title}>Sign up</Text>
                        <Text style={styles.subtitle}>Personal Account</Text>
                        </View>
                    </View>


                    <View style={styles.form}>
                        <Text style={styles.label}>Name</Text>
                        <Controller
                            control={control}
                            name="name"
                            rules={{
                                required: 'Name is required',
                                minLength: {
                                    value: 2,
                                    message: 'Name must be at least 2 characters',
                                },
                            }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Emma Watson"
                                        value={value}
                                        onChangeText={onChange}
                                        onBlur={onBlur}
                                        placeholderTextColor="#9CA3AF"
                                    />
                                    {errors.name && <Text style={styles.errorText}>{errors.name.message}</Text>}
                                </View>
                            )}
                        />

                        <Text style={styles.label}>E-mail</Text>
                        <Controller
                            control={control}
                            name="email"
                            rules={{
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address',
                                },
                            }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="emma-watson@m.com"
                                        value={value}
                                        onChangeText={onChange}
                                        onBlur={onBlur}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        placeholderTextColor="#9CA3AF"
                                    />
                                    {errors.email && <Text style={styles.errorText}>{errors.email.message}</Text>}
                                </View>
                            )}
                        />

                        <Text style={styles.label}>Password</Text>
                        <Controller
                            control={control}
                            name="password"
                            rules={{
                                required: 'Password is required',
                                minLength: {
                                    value: 8,
                                    message: 'Password must be at least 8 characters',
                                },
                                maxLength: {
                                    value: 64,
                                    message: 'Password must not exceed 64 characters',
                                },
                                pattern: {
                                    value: PASSWORD_REGEX,
                                    message: 'Password must contain uppercase, lowercase, number and special character',
                                },
                            }}
                            render={({ field: { onChange, onBlur, value } }) => (
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="••••••••"
                                        value={value}
                                        onChangeText={onChange}
                                        onBlur={onBlur}
                                        secureTextEntry={!showPassword}
                                        autoCapitalize="none"
                                        placeholderTextColor="#9CA3AF"
                                    />
                                    <Pressable 
                                        style={styles.eyeIcon}
                                        onPress={() => setShowPassword(!showPassword)}
                                    >
                                        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <Path d="M12 6.24927C5.57143 6.24927 3 12.0356 3 12.0356C3 12.0356 5.57143 17.8207 12 17.8207C18.4286 17.8207 21 12.0356 21 12.0356C21 12.0356 18.4286 6.24927 12 6.24927Z" stroke="#00A36D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                                            <Path d="M11.9999 15.2499C13.7751 15.2499 15.2142 13.8108 15.2142 12.0356C15.2142 10.2604 13.7751 8.82129 11.9999 8.82129C10.2247 8.82129 8.78564 10.2604 8.78564 12.0356C8.78564 13.8108 10.2247 15.2499 11.9999 15.2499Z" stroke="#00A36D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                                        </Svg>
                                    </Pressable>
                                    {errors.password && <Text style={styles.errorText}>{errors.password.message}</Text>}
                                </View>
                            )}
                        />
                    </View>
                </KeyboardAwareScrollView>
                
                <View style={styles.buttonContainer}>
                    <Button
                        title="Continue"
                        onPress={handleSubmit(onSubmit)}
                        loading={isRegistering}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    background: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 120,
        backgroundColor: '#F3F4F6',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
        marginLeft: 16,
    },
    backText: {
        fontSize: 24,
        color: Colors.textSecondary,
        fontWeight: '300',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 112,
        borderTopLeftRadius: 27,
        borderTopRightRadius: 27,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    icon: {
        marginRight: 12,
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textSecondary,
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 14,
        color: '#6B7280',
    },
    form: {
        flex: 1,
    },
    label: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 8,
    },
    inputWrapper: {
        position: 'relative',
        marginBottom: 20,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 15,
        color: Colors.textSecondary,
        backgroundColor: '#fff',
    },
    eyeIcon: {
        position: 'absolute',
        right: 16,
        top: 13,
    },
    errorText: {
        fontSize: 12,
        color: '#EF4444',
        marginTop: 4,
    },
    buttonContainer: {
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 34,
        backgroundColor: '#fff',
    },
});