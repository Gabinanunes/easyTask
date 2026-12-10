import { View, Text, StyleSheet } from 'react-native';
import { colors, Priority } from '../theme';

type Props = {
  priority: Priority;
};

const labels = {
  alta: 'Alta',
  media: 'Média',
  baixa: 'Baixa',
};

export default function PriorityBadge({ priority }: Props) {
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.priority[priority].bg },
      ]}
    >
      <Text style={[styles.text, { color: colors.priority[priority].text }]}>
        {labels[priority]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 15,
  },
  text: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});
