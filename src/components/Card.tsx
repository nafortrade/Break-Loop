import { PropsWithChildren } from 'react';
import { View, StyleSheet } from 'react-native';

export function Card({ children }: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 16, marginBottom: 14, shadowColor: '#1A3D6D', shadowOpacity: 0.08, shadowRadius: 10, elevation: 4 },
});
