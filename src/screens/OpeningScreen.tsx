import React from 'react';
import { View, Text, StyleSheet, StatusBar, Pressable } from 'react-native';
import { colors, spacing } from '../theme';
import Logo from '../components/Logo';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Opening'>;

export default function OpeningScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.content}>
        <Logo size={100} />
        <Text style={styles.title}>EasyTask</Text>
        <Text style={styles.subtitle}>
          Organize seu dia,{'\n'}conquiste seus objetivos.
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => navigation.navigate('Main')}
        accessibilityRole="button"
        accessibilityLabel="Começar a usar o EasyTask"
      >
        <Text style={styles.buttonText}>Começar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 50,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: spacing.md,
  },
  subtitle: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: spacing.md,
    color: colors.textSecondary,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

