import { useEffect, useRef, useState } from 'react';
import { Animated, View, Text, StyleSheet } from 'react-native';
import { PrimaryButton } from '../components/PrimaryButton';

export function PauseFlowScreen({ navigation }: any) {
  const [seconds, setSeconds] = useState(60);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const int = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    Animated.loop(Animated.sequence([Animated.timing(pulse,{toValue:1.06,duration:1100,useNativeDriver:true}), Animated.timing(pulse,{toValue:1,duration:1100,useNativeDriver:true})])).start();
    return () => clearInterval(int);
  }, [pulse]);

  const msg = seconds > 45 ? 'Pause. Breathe. Notice the urge.' : seconds > 25 ? 'Anchor attention in your breath.' : seconds > 10 ? 'Name the urge. Do not solve it.' : 'Choose your next small step.';
  return <View style={styles.c}><Animated.View style={[styles.ring,{transform:[{scale:pulse}]}]}><Text style={styles.sec}>{seconds}s</Text></Animated.View><Text style={styles.msg}>{msg}</Text>{seconds===0 && <PrimaryButton title="Continue to Reflection" onPress={()=>navigation.replace('Reflection')} />}</View>;
}
const styles=StyleSheet.create({c:{flex:1,backgroundColor:'#F3F7FF',justifyContent:'center',alignItems:'center',padding:24},ring:{height:220,width:220,borderRadius:110,borderWidth:12,borderColor:'#5A8FFF',alignItems:'center',justifyContent:'center',backgroundColor:'#fff'},sec:{fontSize:48,fontWeight:'700',color:'#17345D'},msg:{fontSize:22,color:'#35557F',marginTop:30,textAlign:'center'}});
