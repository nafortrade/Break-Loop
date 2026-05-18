import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from './HomeScreen';
import { InsightsScreen } from './InsightsScreen';
import { TherapistScreen } from './TherapistScreen';
import { DemoScreen } from './DemoScreen';

const Tab = createBottomTabNavigator();

export function HomeTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Insights" component={InsightsScreen} />
      <Tab.Screen name="Therapist" component={TherapistScreen} />
      <Tab.Screen name="Demo" component={DemoScreen} />
    </Tab.Navigator>
  );
}
