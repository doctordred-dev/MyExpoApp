import { UI_STRINGS } from '@/src/constants/config';
import { Colors } from '@/src/constants/theme';
import { useAuth } from '@/src/hooks/useAuth';
import { useLanguage } from '@/src/hooks/useLanguage';
import { RootState } from '@/src/store/store';
import { createRoute, routes } from '@/src/types/navigation';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useSelector } from 'react-redux';

const LanguageIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#FA8A34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <Path d="M3 12H21" stroke="#FA8A34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <Path d="M12 20.7585C14.0711 20.7585 15.75 16.8372 15.75 12.0001C15.75 7.16297 14.0711 3.2417 12 3.2417C9.92893 3.2417 8.25 7.16297 8.25 12.0001C8.25 16.8372 9.92893 20.7585 12 20.7585Z" stroke="#FA8A34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
);

const LogOutIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path d="M14.3487 7.36633V6.48418C14.3487 4.56008 12.7886 3 10.8645 3H6.2552C4.33205 3 2.77197 4.56008 2.77197 6.48418V17.0076C2.77197 18.9317 4.33205 20.4918 6.2552 20.4918H10.874C12.7924 20.4918 14.3487 18.9364 14.3487 17.018V16.1264" stroke="#FA8A34" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <Path d="M20.772 11.7457H9.38721" stroke="#FA8A34" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <Path d="M18.0032 8.98926L20.7716 11.7454L18.0032 14.5025" stroke="#FA8A34" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
);

const ChevronIcon = () => (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <Path
            d="M7 4l6 6-6 6"
            stroke="#999"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const UserIcon = () => (
    <Svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <Circle cx="20" cy="20" r="20" fill="#F0F0F0" />
        <Path
            d="M20 20a5 5 0 100-10 5 5 0 000 10zM12 30a8 8 0 0116 0"
            stroke="#999"
            strokeWidth="2"
            strokeLinecap="round"
        />
    </Svg>
);

export const SettingsScreen = () => {
    const { logout } = useAuth();
    const router = useRouter();
    const user = useSelector((state: RootState) => state.user);
    const { t } = useTranslation();
    useLanguage();

    const handleLogout = async () => {
        await logout();
        router.replace('/(auth)/login');
    };

    const handleLanguagePress = () => {
        router.push(createRoute(routes.profile.language));
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>{UI_STRINGS.BACK_ICON}</Text>
                </TouchableOpacity>
                
            </View>
                <Text style={styles.title}>{t('settings.title')}</Text>
            <View style={styles.userCard}>
                <UserIcon />
                <Text style={styles.userName}>{user?.name || 'John doe'}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('settings.basic')}</Text>
                <TouchableOpacity style={styles.menuItem} onPress={handleLanguagePress}>
                    <View style={styles.menuItemLeft}>
                        <LanguageIcon />
                        <Text style={styles.menuItemText}>{t('settings.language')}</Text>
                    </View>
                    <ChevronIcon />
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{t('settings.other')}</Text>
                <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
                    <View style={styles.menuItemLeft}>
                        <LogOutIcon />
                        <Text style={styles.menuItemText}>{t('settings.logOut')}</Text>
                    </View>
                    <ChevronIcon />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 16,
    },
    header: {
        paddingTop: 56,
        paddingBottom: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    backIcon: {
        fontSize: 32,
        color: '#000',
        fontWeight: '300',
    },
    title: {
        paddingBottom: 16,
        fontSize: 22,
        fontWeight: '600',
        lineHeight: 32,
        color: Colors.textGray,
    },
    userCard: {
        borderWidth: 1,
        borderColor: Colors.inputBorder,
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    userName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
        marginLeft: 16,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '400',
        lineHeight: 16,
        color: Colors.textPrimary,
        marginBottom: 12,
        marginLeft: 4,
    },
    menuItem: {
        borderWidth: 1,
        borderColor: Colors.inputBorder,
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuItemText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
        marginLeft: 12,
    },
});