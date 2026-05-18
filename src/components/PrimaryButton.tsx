import { Pressable, StyleSheet, Text } from 'react-native';

export function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.btn}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: '#5A8FFF', padding: 16, borderRadius: 16, alignItems: 'center' },
  text: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
