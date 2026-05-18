import { View, Text, StyleSheet } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';

export function DemoScreen({ navigation }: any){return <View style={styles.c}><Text style={styles.h}>Demo scenario mode</Text><Text style={styles.s}>Run a scripted Rising → Possible Loop walkthrough.</Text><PrimaryButton title="Run demo scenario" onPress={()=>navigation.navigate('LoopDetected')} /></View>}
const styles=StyleSheet.create({c:{flex:1,backgroundColor:'#F3F7FF',padding:24,justifyContent:'center',gap:12},h:{fontSize:30,fontWeight:'700',color:'#17345D'},s:{fontSize:18,color:'#44638D'}});
