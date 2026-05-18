import { View, Text, StyleSheet } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';

export function OnboardingScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to LoopBreak</Text>
      <Text style={styles.text}>Simulated sensing helps detect rising loop risk and invites a 60-second pause.</Text>
      <Text style={styles.caption}>Not a diagnosis tool. Not reading thoughts.</Text>
      <PrimaryButton title="Start" onPress={() => navigation.replace('HomeTabs')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F7FF', padding: 24, justifyContent: 'center', gap: 16 },
  title: { fontSize: 32, fontWeight: '700', color: '#17345D' },
  text: { fontSize: 17, color: '#35557F', lineHeight: 25 },
  caption: { color: '#5A7399' },
});
