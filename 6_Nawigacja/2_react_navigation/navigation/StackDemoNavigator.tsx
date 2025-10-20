import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, Text } from 'react-native';
import type { StackDemoParamList } from '../types/navigation';

// Screen Imports
import StackListScreen from '../screens/StackListScreen';
import StackDetailsScreen from '../screens/StackDetailsScreen';
import StackModalScreen from '../screens/StackModalScreen';
import StackAdvancedScreen from '../screens/StackAdvancedScreen';

const StackDemo = createStackNavigator<StackDemoParamList>();

export default function StackDemoNavigator() {
  return (
    <StackDemo.Navigator
      initialRouteName="StackList"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        gestureEnabled: true,
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      <StackDemo.Screen 
        name="StackList" 
        component={StackListScreen}
        options={{
          title: 'Stack Navigation',
        }}
      />
      <StackDemo.Screen 
        name="StackDetails" 
        component={StackDetailsScreen}
        options={({ route }) => ({
          title: route.params?.title || 'Details',
          headerRight: () => (
            <TouchableOpacity style={{ marginRight: 16 }}>
              <Text style={{ color: '#fff', fontSize: 16 }}>Share</Text>
            </TouchableOpacity>
          ),
        })}
      />
      <StackDemo.Screen 
        name="StackModal" 
        component={StackModalScreen}
        options={{
          title: 'Modal Screen',
          presentation: 'modal',
          headerLeft: () => null,
        }}
      />
      <StackDemo.Screen 
        name="StackAdvanced" 
        component={StackAdvancedScreen}
        options={{
          title: 'Advanced Options',
          headerBackTitle: 'Back',
        }}
      />
    </StackDemo.Navigator>
  );
}
