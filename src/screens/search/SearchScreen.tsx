import { Post, postsApi } from '@/src/api/posts.api';
import { ErrorView } from '@/src/components/ErrorView';
import { UI_STRINGS } from '@/src/constants/config';
import { Colors } from '@/src/constants/theme';
import { useLanguage } from '@/src/hooks/useLanguage';
import { createRoute, routes } from '@/src/types/navigation';
import { getErrorMessage } from '@/src/utils/errorHandler';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const SearchIcon = () => (
    <Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <Path
            d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4.35-4.35"
            stroke="#999"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export const SearchScreen = () => {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const { t } = useTranslation();
    useLanguage();

    React.useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(searchQuery);
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const { data: posts, isLoading, error, refetch } = useQuery({
        queryKey: ['searchPosts', debouncedQuery],
        queryFn: () => postsApi.searchPosts(debouncedQuery),
    });

    const handlePostPress = (postId: number) => {
        router.push(createRoute(routes.tabs.searchPost(postId)));
    };

    if (error) {
        return (
            <ErrorView 
                message={getErrorMessage(error)}
                onRetry={() => refetch()}
                retryText={t('common.retry')}
            />
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>{t('search.title')}</Text>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchInputWrapper}>
                    <SearchIcon />
                    <TextInput
                        style={styles.searchInput}
                        placeholder={t('search.placeholder')}
                        placeholderTextColor="#999"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                            <Text style={styles.clearIcon}>{UI_STRINGS.CLEAR_ICON}</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {isLoading ? (
                    <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
                ) : (
                    <View style={styles.postsContainer}>
                        {posts?.map((post: Post) => (
                            <TouchableOpacity
                                key={post.id}
                                style={styles.postCard}
                                onPress={() => handlePostPress(post.id)}
                            >
                                <Text style={styles.postId}>ID: {post.id}</Text>
                                <Text style={styles.postName} numberOfLines={2}>Name: {post.title}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingTop: 56,
        paddingHorizontal: 16,


    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#000',
    },
    searchContainer: {
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomColor: '#F0F0F0',
    },
    searchInputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.inputBorder,
        borderRadius: 16,
        padding: 16,
        gap: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#000',
    },
    clearButton: {
        padding: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    clearIcon: {
        fontSize: 18,
        color: '#999',
        fontWeight: '400',
    },
    scrollContent: {
        paddingHorizontal: 16,
        paddingBottom: 100,
    },
    postsContainer: {
        gap: 8,
    },
    postCard: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    postId: {
        fontSize: 15,
        fontWeight: '500',
        lineHeight: 24,
        color: Colors.textGray,
        marginBottom: 8,
    },
    postName: {
        fontSize: 13,
        fontWeight: '400',
        color: Colors.textPrimary,
        lineHeight: 16,
    },
    loader: {
        marginTop: 40,
    },
});
