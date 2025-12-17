import { Comment, postsApi } from '@/src/api/posts.api';
import { Colors } from '@/src/constants/theme';
import { useLanguage } from '@/src/hooks/useLanguage';
import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export const PostDetailScreen = () => {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const postId = parseInt(id || '1', 10);
    const { t } = useTranslation();
    useLanguage();

    const handleBack = () => {
        router.back();
    };

    const { data: post, isLoading: isLoadingPost } = useQuery({
        queryKey: ['post', postId],
        queryFn: () => postsApi.getPost(postId),
    });

    const { data: comments, isLoading: isLoadingComments } = useQuery({
        queryKey: ['comments', postId],
        queryFn: () => postsApi.getComments(postId),
    });

    if (isLoadingPost) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.topContainer}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                            <Text style={styles.backIcon}>‹</Text>
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.title}>{post?.title}</Text>

                    <View style={styles.imagePlaceholder}>
                        <View style={styles.imageContent}>
                            <Text style={styles.imageText}>📷</Text>
                        </View>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>{t('post.about')}</Text>
                <View style={styles.section}>
                    <Text style={styles.sectionText}>{post?.body}</Text>
                    {post?.tags && post.tags.length > 0 && (
                        <View style={styles.tagsContainer}>
                            {post.tags.map((tag, index) => (
                                <View key={index} style={styles.tag}>
                                    <Text style={styles.tagText}>#{tag}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </View>

                <Text style={styles.sectionTitle}>{t('post.comments')}</Text>
                <View >
                    {isLoadingComments ? (
                        <ActivityIndicator size="small" color={Colors.primary} />
                    ) : comments && comments.length > 0 ? (
                        comments.map((comment: Comment) => (
                            <View key={comment.id} style={styles.commentCard}>
                                <Text style={styles.commentAuthor}>{comment.user.fullName}</Text>
                                <Text style={styles.commentEmail}>@{comment.user.username}</Text>
                                <Text style={styles.commentText}>{comment.body}</Text>
                            </View>
                        ))
                    ) : (
                        <View style={styles.emptyCommentsContainer}>
                            <Text style={styles.emptyCommentsText}>{t('post.noComments')}</Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            <View style={styles.bottomButton}>
                <TouchableOpacity style={styles.button} onPress={handleBack}>
                    <Text style={styles.buttonText}>{t('common.back')}</Text>
                </TouchableOpacity>
            </View>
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
        paddingBottom: 70,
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
    scrollContent: {
        paddingBottom: 118,
    },
    topContainer: {
        backgroundColor: '#FFFFFF',
        borderEndStartRadius: 16,
        borderEndEndRadius: 16,
        paddingHorizontal: 16,
        paddingBottom: 27,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#000',
        marginBottom: 24,
        textAlign: 'center',
    },
    imagePlaceholder: {
        width: '100%',
        height: 229,

        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    imageContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageText: {
        fontSize: 48,
    },
    section: {
        marginBottom: 0,
        backgroundColor: "#FFFFFF",
        padding: 24,
        borderRadius: 16,
        marginHorizontal: 16,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '400',
        lineHeight: 16,
        color: Colors.textPrimary,
        marginBottom: 12,
        marginHorizontal: 16,
        marginTop: 48,
    },
    sectionSubtitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 12,
    },
    sectionText: {
        fontSize: 15,
        fontWeight: '400',
        color: Colors.textGray,
        lineHeight: 32,
    },
    commentCard: {
        marginHorizontal: 16,
        backgroundColor: '#FFFFFF',
        padding: 12,
        borderRadius: 16,
        marginBottom: 12,
    },
    commentAuthor: {
        fontSize: 18,
        fontWeight: '500',
        lineHeight: 24,
        color: '#000',
        marginBottom: 4,
    },
    commentEmail: {
        fontSize: 15,
        fontWeight: '500',
        lineHeight: 24,
        color: Colors.textGray,
        marginBottom: 2,
    },
    commentText: {
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 19,
        color: Colors.textGray,
    },
    bottomButton: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginTop: 12,
    },
    tag: {
        backgroundColor: '#E8E8E8',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        marginRight: 8,
        marginBottom: 8,
    },
    tagText: {
        fontSize: 12,
        color: '#666',
    },
    emptyCommentsContainer: {
        marginHorizontal: 16,
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
    },
    emptyCommentsText: {
        fontSize: 15,
        fontWeight: '400',
        color: Colors.textPrimary,
        textAlign: 'center',
    },
});
