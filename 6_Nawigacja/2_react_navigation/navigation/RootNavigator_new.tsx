import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import type { RootStackParamList } from '../types/navigation';

// Navigation Imports
import HomeScreen from '../screens/HomeScreen';
import StackDemoNavigator from './StackDemoNavigator';
import TabDemoNavigator from './TabDemoNavigator';
import TopTabDemoNavigator from './TopTabDemoNavigator';

// Placeholder Components for remaining demos
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Placeholder for Drawer Demo
function DrawerDemoScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.placeholderContainer}>
      <Text style={styles.placeholderTitle}>🗂️ Drawer Navigator Demo</Text>
      <Text style={styles.placeholderText}>Coming soon! This will demonstrate:</Text>
      <Text style={styles.placeholderItem}>• Custom drawer content</Text>
      <Text style={styles.placeholderItem}>• Drawer navigation patterns</Text>
      <Text style={styles.placeholderItem}>• Side menu with sections</Text>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>← Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

// Placeholder for Nested Demo
function NestedDemoScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.placeholderContainer}>
      <Text style={styles.placeholderTitle}>🔄 Nested Navigation Demo</Text>
      <Text style={styles.placeholderText}>Coming soon! This will demonstrate:</Text>
      <Text style={styles.placeholderItem}>• Stack inside Tab Navigator</Text>
      <Text style={styles.placeholderItem}>• Complex navigation hierarchies</Text>
      <Text style={styles.placeholderItem}>• Deep linking patterns</Text>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>← Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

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
        component={DrawerDemoScreen}
        options={{
          title: 'Drawer Demo',
        }}
      />
      <RootStack.Screen 
        name="NestedDemo" 
        component={NestedDemoScreen}
        options={{
          title: 'Nested Demo',
        }}
      />
    </RootStack.Navigator>
  );
}

const styles = StyleSheet.create({
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#495057',
    marginBottom: 15,
    textAlign: 'center',
  },
  placeholderItem: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
    textAlign: 'center',
  },
  backButton: {
    marginTop: 30,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
