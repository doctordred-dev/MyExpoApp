import { Colors } from '@/src/constants/theme';
import { useLanguage } from '@/src/hooks/useLanguage';
import { Language as LanguageType, setLanguage } from '@/src/store/language.slice';
import { RootState } from '@/src/store/store';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useDispatch, useSelector } from 'react-redux';

const CheckIcon = () => (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <Circle cx="16" cy="16" r="16" fill="#FA8A34"/>
        <Path d="M10.6667 15.4737L14.8165 19.328C14.8197 19.331 14.8248 19.3308 14.8278 19.3277L22.0001 12" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </Svg>
);

const UncheckIcon = () => (
    <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <Circle cx="16" cy="16" r="16" fill="#EBEFF5"/>
    </Svg>
);

const LanguageIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" stroke="#FA8A34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <Path d="M3 12H21" stroke="#FA8A34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <Path d="M12 20.7585C14.0711 20.7585 15.75 16.8372 15.75 12.0001C15.75 7.16297 14.0711 3.2417 12 3.2417C9.92893 3.2417 8.25 7.16297 8.25 12.0001C8.25 16.8372 9.92893 20.7585 12 20.7585Z" stroke="#FA8A34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </Svg>
);

interface Language {
    code: string;
    name: string;
}

const languages: Language[] = [
    { code: 'en', name: 'language.english' },
    { code: 'ar', name: 'language.arabic' },
];

export const LanguageScreen = () => {
    const router = useRouter();
    const dispatch = useDispatch();
    const currentLanguage = useSelector((state: RootState) => state.language);
    const { t } = useTranslation();
    useLanguage();

    const handleLanguageSelect = (languageCode: string) => {
        dispatch(setLanguage(languageCode as LanguageType));
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backIcon}>‹</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.title}>{t('language.title')}</Text>

            <View style={styles.languageList}>
                {languages.map((language) => (
                    <TouchableOpacity
                        key={language.code}
                        style={styles.languageItem}
                        onPress={() => handleLanguageSelect(language.code)}
                    >
                        <View style={styles.languageItemLeft}>
                            <LanguageIcon />
                            <Text style={styles.languageText}>{t(language.name)}</Text>
                        </View>
                        {currentLanguage === language.code ? <CheckIcon /> : <UncheckIcon />}
                    </TouchableOpacity>
                ))}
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
        paddingBottom: 24,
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
        fontSize: 22,
        fontWeight: '600',
        lineHeight: 32,
        color: '#000',
        marginBottom: 16,
    },
    languageList: {
        gap: 12,
    },
    languageItem: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: Colors.inputBorder,
    },
    languageItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    languageText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
        marginLeft: 12,
    },
});
