import { Colors } from '@/src/constants/theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export type WelcomeCardProps = {
  id?: number;
  isLogo?: boolean;
  text?: string;
  icons?: string[];
  iconColors?: string[];
};

export const WelcomeCard = ({
  id,
  isLogo, 
  text, 
  icons, 
  iconColors = []
}: WelcomeCardProps) => {
  
  if (isLogo) {
    return (
      <View style={[styles.logoCard, { backgroundColor: Colors.primary }]}>
        <Text style={styles.logoText}>₿</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.iconsContainer}>
        {icons?.map((icon, index) => (
          <View 
            key={index} 
            style={[
              styles.iconCircle, 
              { backgroundColor: iconColors[index] || '#ccc' }
            ]}
          >
            <Text style={styles.iconText}>{icon}</Text>
          </View>
        ))}

      </View>
      <Text style={styles.cardText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  logoCard: {
    width: 164,
    height: 136,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 64,
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    width: 175,
    height: 136,
    borderRadius: 16,
    padding: 16,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  iconsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: -7,
  },
  iconText: {
    fontSize: 18,
    color: '#fff',
  },
  cardText: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: 16,
    letterSpacing: 0,
  },
});
