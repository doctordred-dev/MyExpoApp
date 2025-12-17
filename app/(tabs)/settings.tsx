import { useLanguage } from '@/src/hooks/useLanguage';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

export default function PortfolioScreen() {
    const { t } = useTranslation();
    useLanguage();

    return (
        <View style={styles.container}>
            <Text style={styles.text}>{t('portfolio.title')}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
    },
    text: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
    },
});
