import { ScrollView, Text, StyleSheet } from 'react-native';
import { Card } from '../components/Card';

export function InsightsScreen() {
  return <ScrollView style={styles.r} contentContainerStyle={styles.c}><Text style={styles.h}>Progress & insights</Text><Card><Text style={styles.t}>Pauses started: 8</Text><Text style={styles.s}>Completed: 6</Text></Card><Card><Text style={styles.t}>Average urge drop: 22%</Text><Text style={styles.s}>Most active window: 11am–2pm</Text></Card></ScrollView>;
}
const styles=StyleSheet.create({r:{flex:1,backgroundColor:'#F3F7FF'},c:{padding:20,paddingTop:60},h:{fontSize:30,fontWeight:'700',color:'#17345D',marginBottom:16},t:{fontSize:20,fontWeight:'600',color:'#17345D'},s:{color:'#5A7399',marginTop:6}});
