import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { RiskChart } from '../components/RiskChart';

export function HomeScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>LoopBreak</Text>
      <Card>
        <Text style={styles.kicker}>Current status</Text>
        <Text style={styles.status}>Rising</Text>
        <Text style={styles.small}>Gentle prompt recommended.</Text>
      </Card>
      <Card>
        <Text style={styles.kicker}>Motion trend</Text>
        <RiskChart />
      </Card>
      <PrimaryButton title="Start 60-Second Pause" onPress={() => navigation.navigate('LoopDetected')} />
    </ScrollView>
  );
}
const styles = StyleSheet.create({ root:{flex:1,backgroundColor:'#F3F7FF'}, content:{padding:20,paddingTop:60}, heading:{fontSize:30,fontWeight:'700',color:'#17345D',marginBottom:20}, kicker:{color:'#5A7399'}, status:{fontSize:30,fontWeight:'700',color:'#17345D'}, small:{color:'#5A7399',marginTop:6}});
