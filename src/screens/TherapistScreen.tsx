import { View, Text, StyleSheet } from 'react-native';
export function TherapistScreen(){return <View style={styles.c}><Text style={styles.h}>Therapist summary demo</Text><Text style={styles.s}>Shareable high-level trends only.</Text><Text style={styles.s}>All data shown is simulated.</Text></View>}
const styles=StyleSheet.create({c:{flex:1,backgroundColor:'#F3F7FF',padding:24,justifyContent:'center'},h:{fontSize:30,fontWeight:'700',color:'#17345D'},s:{fontSize:18,color:'#44638D',marginTop:10}});
