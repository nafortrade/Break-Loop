import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { HomeTabs } from '../src/screens/HomeTabs';
import { LoopDetectedScreen } from '../src/screens/LoopDetectedScreen';
import { PauseFlowScreen } from '../src/screens/PauseFlowScreen';
import { ReflectionScreen } from '../src/screens/ReflectionScreen';
import { OnboardingScreen } from '../src/screens/OnboardingScreen';

const Stack = createNativeStackNavigator();

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: '#F3F7FF', card: '#FFFFFF', text: '#17345D', primary: '#5A8FFF' },
};

export default function Layout() {
  return (
    <NavigationContainer theme={theme}>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="HomeTabs" component={HomeTabs} />
        <Stack.Screen name="LoopDetected" component={LoopDetectedScreen} />
        <Stack.Screen name="PauseFlow" component={PauseFlowScreen} />
        <Stack.Screen name="Reflection" component={ReflectionScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
