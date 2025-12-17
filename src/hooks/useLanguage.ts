import i18n from '@/src/i18n';
import { RootState } from '@/src/store/store';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';

export const useLanguage = () => {
    const language = useSelector((state: RootState) => state.language);

    useEffect(() => {
        if (i18n.language !== language) {
            i18n.changeLanguage(language);
        }
    }, [language]);

    return language;
};
