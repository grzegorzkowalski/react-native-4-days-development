import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import type { RootStackParamList } from '../types/navigation';

// Navigation Imports
import HomeScreen from '../screens/HomeScreen';
import StackDemoNavigator from './StackDemoNavigator';
import TabDemoNavigator from './TabDemoNavigator';
import TopTabDemoNavigator from './TopTabDemoNavigator';
import DrawerDemoNavigator from './DrawerDemoNavigator';
import NestedDemoNavigator from './NestedDemoNavigator';

const RootStack = createStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <RootStack.Navigator
      initialRouteName="HomeMain"
      screenOptions={{
        headerTintColor: '#007AFF',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        gestureEnabled: true,
      }}
    >
      <RootStack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{
          title: 'Navigation Demo',
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
        }}
      />
      <RootStack.Screen 
        name="StackDemo" 
        component={StackDemoNavigator}
        options={{
          headerShown: false,
        }}
      />
      <RootStack.Screen 
        name="TabDemo" 
        component={TabDemoNavigator}
        options={{
          headerShown: false,
        }}
      />
      <RootStack.Screen 
        name="TopTabDemo" 
        component={TopTabDemoNavigator}
        options={{
          headerShown: false,
        }}
      />
      <RootStack.Screen 
        name="DrawerDemo" 
        component={DrawerDemoNavigator}
        options={{
          headerShown: false,
        }}
      />
      <RootStack.Screen 
        name="NestedDemo" 
        component={NestedDemoNavigator}
        options={{
          headerShown: false,
        }}
      />
    </RootStack.Navigator>
  );
}
