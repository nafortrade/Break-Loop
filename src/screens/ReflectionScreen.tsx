import { View, Text, StyleSheet } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';

export function ReflectionScreen({ navigation }: any) {
  return <View style={styles.c}><Text style={styles.t}>Reflection</Text><Text style={styles.s}>Urge intensity now: lower / same / higher</Text><Text style={styles.s}>Pausing is practice.</Text><PrimaryButton title="Back Home" onPress={()=>navigation.navigate('HomeTabs')} /></View>;
}
const styles=StyleSheet.create({c:{flex:1,backgroundColor:'#F3F7FF',justifyContent:'center',padding:24,gap:12},t:{fontSize:34,fontWeight:'700',color:'#17345D'},s:{fontSize:18,color:'#44638D'}});
