import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';

// ✅ ALL SCREEN IMPORTS (this is the fix)
import DashboardScreen from '../screens/Dashboard';
import RoutinesScreen from '../screens/Routines';           // ← This was missing
import RoutineDetailScreen from '../screens/RoutineDetail';
import HistoryScreen from '../screens/History';
import StatsScreen from '../screens/Stats';

export type RootStackParamList = {
  MainTabs: undefined;
  RoutineDetail: { routineId: number };
};

export type MainTabParamList = {
  Dashboard: undefined;
  Routines: undefined;
  History: undefined;
  Stats: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs = () => {
  const { streak } = useAppContext();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          switch (route.name) {
            case 'Dashboard':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Routines':
              iconName = focused ? 'list' : 'list-outline';
              break;
            case 'History':
              iconName = focused ? 'time' : 'time-outline';
              break;
            case 'Stats':
              iconName = focused ? 'stats-chart' : 'stats-chart-outline';
              break;
            default:
              iconName = 'help-circle';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: { paddingBottom: 8, paddingTop: 8, height: 70 },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="Routines" component={RoutinesScreen} options={{ title: 'All Routines' }} />
      <Tab.Screen name="History" component={HistoryScreen} options={{ title: 'History' }} />
      <Tab.Screen 
        name="Stats" 
        component={StatsScreen} 
        options={{
          title: 'Stats',
          tabBarBadge: streak > 0 ? streak.toString() : undefined,
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#4F46E5' }, headerTintColor: '#fff' }}>
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="RoutineDetail" component={RoutineDetailScreen} options={{ title: 'Routine Detail' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;