import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { colors } from '../theme';
import { Ionicons } from '@expo/vector-icons';
import ProgressBar from '../components/ProgressBar';
import PriorityBadge from '../components/PriorityBadge';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Olá, Gabriella!</Text>
        <Text style={styles.subtitle}>Que bom te ver por aqui!</Text>
      </View>

      <View style={styles.card}>
        <Ionicons
          name="calendar-clear-outline"
          size={30}
          color={colors.primary}
        />

        <View style={styles.textos}>
          <Text style={styles.cardTitle}>Tarefas de hoje</Text>
          <Text style={styles.cardCount}>3 de 5</Text>
          <ProgressBar completed={3} total={5} />
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => console.log('Nova tarefa')}
        accessibilityRole="button"
        accessibilityLabel="Nova tarefa"
      >
        <Text style={styles.buttonText}>+  Nova tarefa</Text>
      </Pressable>

      <Text style={styles.titleTask}>Próximas tarefas</Text>

      <PriorityBadge priority="alta" />
      <PriorityBadge priority="media" />
      <PriorityBadge priority="baixa" />

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 30,
    backgroundColor: colors.background,
  },
  content: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 50,
    color: colors.primaryDark,
  },
  subtitle: {
    fontSize: 18,
    color: colors.textSecondary,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF4FC',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    minHeight: 100,
  },
  textos: {
    flex: 1,
    marginLeft: 12,
  },
  cardTitle: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  cardCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primaryDark,
    marginTop: 2,
    marginBottom: 8,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  titleTask: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20,
    color: colors.primaryDark,
  },
});

