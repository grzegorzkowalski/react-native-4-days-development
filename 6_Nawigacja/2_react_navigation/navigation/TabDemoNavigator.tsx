import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';

// Import tab screens
import HomeTabScreen from '../screens/HomeTabScreen';
import SearchTabScreen from '../screens/SearchTabScreen';
import NotificationsTabScreen from '../screens/NotificationsTabScreen';
import ProfileTabScreen from '../screens/ProfileTabScreen';

// Import types
import type { TabDemoParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<TabDemoParamList>();

const TabIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
  <View style={{
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  }}>
    <Text style={{
      fontSize: focused ? 24 : 20,
      opacity: focused ? 1 : 0.6,
    }}>
      {emoji}
    </Text>
  </View>
);

export default function TabDemoNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e9ecef',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#6c757d',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeTabScreen}
        options={{
          title: 'Feed',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" focused={focused} />
          ),
          tabBarBadge: undefined, // Can be set dynamically
        }}
      />
      <Tab.Screen
        name="Search"
        component={SearchTabScreen}
        options={({ route }) => ({
          title: 'Search',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🔍" focused={focused} />
          ),
          // Dynamic badge based on search results
          tabBarBadge: route.params?.query ? '!' : undefined,
        })}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsTabScreen}
        options={{
          title: 'Notifications',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🔔" focused={focused} />
          ),
          tabBarBadge: 3, // Example badge count
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileTabScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👤" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
