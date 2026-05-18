import { View, Text, StyleSheet } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';

export function LoopDetectedScreen({ navigation }: any) {
  return <View style={styles.c}><Text style={styles.t}>Possible loop detected</Text><Text style={styles.s}>Take one private minute before any next action.</Text><PrimaryButton title="Start 60-second Pause" onPress={()=>navigation.navigate('PauseFlow')} /></View>;
}
const styles=StyleSheet.create({c:{flex:1,backgroundColor:'#F3F7FF',padding:24,justifyContent:'center',gap:16},t:{fontSize:34,fontWeight:'700',color:'#17345D'},s:{fontSize:18,color:'#44638D'}});
