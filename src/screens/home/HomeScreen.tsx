import { Post, postsApi } from '@/src/api/posts.api';
import { ErrorView } from '@/src/components/ErrorView';
import { CONFIG } from '@/src/constants/config';
import { Blur, Colors, Gradients } from '@/src/constants/theme';
import { useLanguage } from '@/src/hooks/useLanguage';
import { RootState } from '@/src/store/store';
import { createRoute, routes } from '@/src/types/navigation';
import { getErrorMessage } from '@/src/utils/errorHandler';
import { useQuery } from '@tanstack/react-query';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSelector } from 'react-redux';

const ChainIcon = () => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path d="M15.375 7.87486L18 7.87487C19.0933 7.87588 20.1415 8.31092 20.9143 9.0844C21.6871 9.85788 22.1211 10.9065 22.1211 11.9999C22.1211 13.0932 21.6871 14.1419 20.9143 14.9153C20.1415 15.6888 19.0933 16.1238 18 16.1249L15.3749 16.1249" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><Path d="M8.62487 16.1251L5.99987 16.1251C5.45795 16.1254 4.92128 16.019 4.42052 15.8118C3.91976 15.6047 3.46472 15.3009 3.08141 14.9178C2.6981 14.5348 2.39403 14.0799 2.18657 13.5793C1.97912 13.0786 1.87234 12.542 1.87234 12.0001C1.87234 11.4582 1.97912 10.9216 2.18657 10.421C2.39403 9.92033 2.69811 9.46548 3.08142 9.0824C3.46473 8.69933 3.91976 8.39554 4.42052 8.18838C4.92128 7.98123 5.45795 7.87478 5.99987 7.87512L8.62487 7.87512" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /> 
        <Path d="M9.49994 12H14.9999" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    </Svg>
);

const advisorCards = [
    {
        id: 1,
        titleKey: 'home.linkBankAccount',
        stepsKey: 'home.steps',
        color: '#636363',
    },
    {
        id: 2,
        titleKey: 'home.addFunds',
        stepsKey: 'home.steps',
        color: '#EE6363'

    },
];

export const HomeScreen = () => {
    const router = useRouter();
    const user = useSelector((state: RootState) => state.user);
    const { t } = useTranslation();
    useLanguage();

    const { data: posts, isLoading, error, refetch } = useQuery({
        queryKey: ['posts', 'home'],
        queryFn: () => postsApi.getPosts(CONFIG.HOME_POSTS_LIMIT),
    });

    const handlePostPress = (postId: number) => {
        router.push(createRoute(routes.tabs.homePost(postId)));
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
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <LinearGradient
                    colors={Gradients.headerGradient}
                    style={styles.header}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 1 }}
                >
                    <LinearGradient
                        colors={['#F2FFF8', 'transparent']}
                        style={styles.headerTopBlur}
                        start={{ x: 0.5, y: 0 }}
                        end={{ x: 0.5, y: 1 }}
                    />
                    
                    <LinearGradient
                        colors={['transparent', '#CEF5F2']}
                        style={styles.headerBottomBlur}
                        start={{ x: 0.5, y: 0 }}
                        end={{ x: 0.5, y: 1 }}
                    />
                    
                    <View style={styles.headerContent}>
                        <Text style={styles.headerSubtitle}>{t('home.name')}</Text>
                        <Text style={styles.headerTitle}>{user ? user.name : 'Guest'}</Text>
                    </View>
                </LinearGradient>

                <View style={styles.taskCard}>
                    <View style={styles.taskCardContent}>
                        <View style={styles.taskTextContent}>
                            <Text style={styles.taskTitle}>{t('home.testTask')}</Text>
                            <Text style={styles.taskSubtitle}>{t('home.loremIpsum')}</Text>
                            <TouchableOpacity style={styles.taskButton}>
                                <Text style={styles.taskButtonText}>{t('home.goToCall')}</Text>
                                <Text style={styles.taskButtonArrow}>›</Text>
                            </TouchableOpacity>
                        </View>
                        <Image
                            source={require('@/assets/images/taskImg.png')}
                            style={styles.taskImage}
                            resizeMode="cover"
                        />
                    </View>
                </View>

                <Text style={styles.sectionTitle}>{t('home.beforeYouStart')}</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.advisorScroll}
                >
                    {advisorCards.map((card) => (
                        <BlurView
                            key={card.id}
                            intensity={Blur.cardBlurIntensity}
                            tint="dark"
                            style={[styles.advisorCard, { backgroundColor: card.color }]}
                        >
                            <View style={styles.advisorHeader}>
                                <View style={styles.advisorIcon}>
                                <ChainIcon />
                            </View>
                            <Text style={styles.advisorTitle}>{t(card.titleKey)}</Text></View>
                            

                            <View style={styles.advisorFooter}>
                                <Text style={styles.advisorSteps}>{t(card.stepsKey)}</Text>
                                <Text style={styles.advisorArrow}>→</Text>
                            </View>
                        </BlurView>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>{t('home.posts')}</Text>
                {isLoading ? (
                    <ActivityIndicator size="large" color={Colors.primary} style={styles.loader} />
                ) : posts && posts.length > 0 ? (
                    <View style={styles.postsContainer}>
                        {posts.map((post: Post) => (
                            <TouchableOpacity
                                key={post.id}
                                style={styles.postCard}
                                onPress={() => handlePostPress(post.id)}
                            >
                                <Text style={styles.postTitle}>{post.title}</Text>
                                <Text style={styles.postBody} numberOfLines={3}>
                                    {post.body}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                ) : (
                    <Text style={styles.errorText}>{t('home.noPosts')}</Text>
                )}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    scrollContent: {
        paddingBottom: 100,
    },
    header: {
        minHeight: 296,
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        justifyContent: 'center',
        position: 'relative',
    },
    headerTopBlur: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 100,
        opacity: 0.3,
    },
    headerBottomBlur: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
        opacity: 0.3,
    },
    headerContent: {
        alignItems: 'center',
        zIndex: 1,
    },
    headerSubtitle: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 14,
        marginBottom: 4,
    },
    headerTitle: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '700',
    },
    taskCard: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 16,
        marginTop: 24,
        padding: 8,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    taskCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 24,
        gap: 1,
    },
    taskTextContent: {
        flex: 1,
    },
    taskImage: {
        width: 127,
        height: 127,
        borderRadius: 12,
        backgroundColor: '#4A9B9B',
    },
    taskTitle: {
        fontSize: 15,
        fontWeight: '500',
        color: '#000',
        marginBottom: 4,
    },
    taskSubtitle: {
        fontSize: 13,
        fontWeight: '400',
        color: '#999',
        marginBottom: 12,
    },
    taskButton: {
        flexDirection: 'row',
        alignItems: 'center',

    },
    taskButtonText: {
        color: Colors.textGreen,
        fontSize: 15,
        fontWeight: '500',
    },
    taskButtonArrow: {
        color: Colors.textGreen,
        fontSize: 24,
        fontWeight: '300',
        marginLeft: 55,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '400',
        lineHeight: 16,
        letterSpacing: 0,
        color: Colors.textPrimary,
        marginHorizontal: 16,
        marginTop: 32,
        marginBottom: 8,
    },
    advisorScroll: {
        paddingHorizontal: 16,
        gap: 12,
    },
    advisorCard: {
        width: 233,
        padding: 16,
        borderRadius: 16,
        justifyContent: 'space-between',
        minHeight: 152,
        overflow: 'hidden',
    },
    advisorHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    advisorIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    advisorIconText: {
        fontSize: 20,
    },
    advisorTitle: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        flexWrap: 'wrap',
    },
    advisorSubtitle: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 14,
        marginBottom: 12,
    },
    advisorFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    advisorSteps: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '500',
        lineHeight: 24,
    },
    advisorArrow: {
        color: '#FFFFFF',
        fontSize: 20,
    },
    beforeStartScroll: {
        paddingHorizontal: 16,
        gap: 12,
    },
    beforeStartCard: {
        width: 120,
        backgroundColor: '#FFFFFF',
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    beforeStartIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F0F0F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    beforeStartIconText: {
        fontSize: 24,
    },
    beforeStartTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000',
        textAlign: 'center',
        marginBottom: 4,
    },
    beforeStartSubtitle: {
        fontSize: 12,
        color: '#999',
        textAlign: 'center',
    },
    postsContainer: {
        paddingHorizontal: 16,
        gap: 8,
    },
    postCard: {
        backgroundColor: '#FFFFFF',
        padding: 12,
        borderRadius: 16,

    },
    postTitle: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.textSecondary,
        marginBottom: 8,
    },
    postBody: {
        fontSize: 14,
        color: Colors.postText,
        lineHeight: 20,
    },
    loader: {
        marginTop: 20,
    },
    errorText: {
        fontSize: 14,
        color: Colors.textPrimary,
        textAlign: 'center',
        marginTop: 20,
        paddingHorizontal: 16,
    },
});