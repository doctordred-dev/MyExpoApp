import { WelcomeCard } from '@/src/components/WelcomeCard';
import { Colors } from '@/src/constants/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const cardsData = [
  {
    id: 1,
    isLogo: true,
  },
  {
    id: 2,
    text: 'Lorem ipsum 1',
    icons: ['👥', '💰', '📱'],
    iconColors: ['#7DD3C0', '#5DADE2', '#A569BD'],
  },
  {
    id: 3,
    text: 'Lorem ipsum 2',
    icons: ['₿', '💰', '💎'],
    iconColors: ['#F8B739', '#F39C12', '#52C41A'],
  },
  {
    id: 4,
    text: 'Lorem ipsum 3',
    icons: ['📘', '🎯', '📱'],
    iconColors: ['#3B5998', '#C4302B', '#000000'],
  },
  {
    id: 5,
    text: 'Lorem ipsum 4',
    icons: ['💰', '🔒', '📱'],
    iconColors: ['#F4D03F', '#F39C12', '#A9DFBF'],
  },
  {
    id: 6,
    text: 'Lorem ipsum 5',
    icons: ['₿', '💎', '📱'],
    iconColors: ['#5DADE2', '#F8B739', '#52C41A'],
  },
];

export const WelcomeScreen = () => {
  const router = useRouter();

  const handleSignIn = () => {
    router.push('/(auth)/login');
  };

  const handleSignUp = () => {
    router.push('/(auth)/register');
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cardsContainer}>
          <View style={styles.leftColumn}>
            <View style={styles.cardWrapper}>
              <WelcomeCard isLogo={true} />
            </View>
            

            {[cardsData[1], cardsData[3]].map((card) => (
              <View key={card.id} style={styles.cardWrapper}>
                <WelcomeCard
                  text={card.text}
                  icons={card.icons}
                  iconColors={card.iconColors}
                />
              </View>
            ))}
          </View>

          <View style={styles.rightColumn}>
            {[cardsData[2], cardsData[4], cardsData[5]].map((card) => (
              <View key={card.id} style={styles.cardWrapper}>
                <WelcomeCard
                  text={card.text}
                  icons={card.icons}
                  iconColors={card.iconColors}
                />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpText}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingTop: 56,
    paddingBottom: 110,
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftColumn: {
  },
  rightColumn: {
    paddingTop: 86,
  },
  cardWrapper: {
    marginBottom: 16,
  },
  buttonsContainer: {
    position: 'absolute',
    bottom: 40,
    left: 16,
    right: 16,
    gap: 12,
  },
  signInButton: {
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  signInText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  signUpButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  signUpText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});