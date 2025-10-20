import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NestedDemoParamList } from '../types/navigation';

const Stack = createStackNavigator<NestedDemoParamList>();
const Tab = createBottomTabNavigator();

// User Profile Screen
function UserProfileScreen({ route }: { route: any }) {
  const navigation = useNavigation();
  const { userId } = route.params || { userId: 'user123' };
  
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>👤 User Profile</Text>
        <Text style={styles.screenDescription}>
          Profile for User ID: {userId}
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.profileCard}>
          <Text style={styles.profileName}>John Doe</Text>
          <Text style={styles.profileEmail}>john.doe@example.com</Text>
          <Text style={styles.profileRole}>Senior Developer</Text>
        </View>
        
        <View style={styles.actionSection}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => navigation.navigate('EditProfile' as any, { userId, field: 'general' })}
          >
            <Text style={styles.actionButtonText}>Edit Profile</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={() => navigation.goBack()}
          >
            <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Back to Tabs</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Navigation Context</Text>
          <Text style={styles.infoText}>
            This screen demonstrates nested navigation where we navigate from a Tab Navigator to a Stack screen.
          </Text>
          <Text style={styles.infoText}>
            • Tab Navigator → Stack Navigator
          </Text>
          <Text style={styles.infoText}>
            • Parameter passing: userId = {userId}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

// Edit Profile Screen
function EditProfileScreen({ route }: { route: any }) {
  const navigation = useNavigation();
  const { userId, field } = route.params || { userId: 'user123', field: 'general' };
  
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>✏️ Edit Profile</Text>
        <Text style={styles.screenDescription}>
          Editing {field} information for User {userId}
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Profile Information</Text>
          
          <View style={styles.formField}>
            <Text style={styles.fieldLabel}>Full Name</Text>
            <View style={styles.fieldInput}>
              <Text style={styles.fieldValue}>John Doe</Text>
            </View>
          </View>
          
          <View style={styles.formField}>
            <Text style={styles.fieldLabel}>Email</Text>
            <View style={styles.fieldInput}>
              <Text style={styles.fieldValue}>john.doe@example.com</Text>
            </View>
          </View>
          
          <View style={styles.formField}>
            <Text style={styles.fieldLabel}>Role</Text>
            <View style={styles.fieldInput}>
              <Text style={styles.fieldValue}>Senior Developer</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.actionSection}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => {
              // Navigate back through the stack
              navigation.goBack();
            }}
          >
            <Text style={styles.actionButtonText}>Save Changes</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.secondaryButton]}
            onPress={() => navigation.goBack()}
          >
            <Text style={[styles.actionButtonText, styles.secondaryButtonText]}>Cancel</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Deep Navigation</Text>
          <Text style={styles.infoText}>
            This demonstrates deep nested navigation:
          </Text>
          <Text style={styles.infoText}>
            Main → Nested Demo → Tab Navigator → Profile Tab → User Profile → Edit Profile
          </Text>
          <Text style={styles.infoText}>
            • Multiple navigation levels
          </Text>
          <Text style={styles.infoText}>
            • Parameter inheritance: {userId}, {field}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

// Main Tab Content - Home
function NestedHomeScreen() {
  const navigation = useNavigation();
  
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>🏠 Nested Home</Text>
        <Text style={styles.screenDescription}>
          Home tab within nested navigation
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.demoCard}>
          <Text style={styles.demoTitle}>Nested Navigation Demo</Text>
          <Text style={styles.demoText}>
            This tab navigator is nested inside a stack navigator, demonstrating complex navigation hierarchies.
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.navigationButton}
          onPress={() => navigation.navigate('UserProfile' as any, { userId: 'user123' })}
        >
          <Text style={styles.navigationButtonText}>Go to User Profile →</Text>
        </TouchableOpacity>
        
        <View style={styles.navigationFlow}>
          <Text style={styles.flowTitle}>Current Navigation Flow:</Text>
          <Text style={styles.flowStep}>1. Main App → Nested Demo</Text>
          <Text style={styles.flowStep}>2. Stack Navigator → Tab Navigator</Text>
          <Text style={styles.flowStep}>3. Tab Navigator → Home Tab (You are here)</Text>
          <Text style={styles.flowStep}>4. Available: Navigate to Profile screens</Text>
        </View>
      </View>
    </ScrollView>
  );
}

// Main Tab Content - Dashboard
function NestedDashboardScreen() {
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>📊 Nested Dashboard</Text>
        <Text style={styles.screenDescription}>
          Dashboard tab with nested navigation context
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Navigation Types</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Demo Screens</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Nesting Levels</Text>
          </View>
        </View>
        
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Nested Navigation Benefits</Text>
          <Text style={styles.infoText}>• Complex app structures</Text>
          <Text style={styles.infoText}>• Logical screen grouping</Text>
          <Text style={styles.infoText}>• Better UX organization</Text>
          <Text style={styles.infoText}>• Flexible navigation patterns</Text>
        </View>
      </View>
    </ScrollView>
  );
}

// Main Tab Content - Settings
function NestedSettingsScreen() {
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>⚙️ Nested Settings</Text>
        <Text style={styles.screenDescription}>
          Settings tab within the nested structure
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.settingsGroup}>
          <Text style={styles.settingsGroupTitle}>Navigation Settings</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Animation Type</Text>
            <Text style={styles.settingValue}>Slide</Text>
          </View>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Gesture Navigation</Text>
            <Text style={styles.settingValue}>Enabled</Text>
          </View>
        </View>
        
        <View style={styles.settingsGroup}>
          <Text style={styles.settingsGroupTitle}>Demo Settings</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Show Navigation Info</Text>
            <Text style={styles.settingValue}>On</Text>
          </View>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Debug Mode</Text>
            <Text style={styles.settingValue}>Off</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

// Tab Icon Component
const TabIcon = ({ emoji, focused }: { emoji: string; focused: boolean }) => (
  <View style={styles.tabIconContainer}>
    <Text style={[styles.tabIcon, { opacity: focused ? 1 : 0.6 }]}>
      {emoji}
    </Text>
  </View>
);

// Main Tabs Navigator (nested inside Stack)
function MainTabsNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="NestedHome"
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
      }}
    >
      <Tab.Screen 
        name="NestedHome" 
        component={NestedHomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
        }}
      />
      <Tab.Screen 
        name="NestedDashboard" 
        component={NestedDashboardScreen}
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📊" focused={focused} />,
        }}
      />
      <Tab.Screen 
        name="NestedSettings" 
        component={NestedSettingsScreen}
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused }) => <TabIcon emoji="⚙️" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

// Main Nested Demo Navigator
export default function NestedDemoNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        gestureEnabled: true,
      }}
    >
      <Stack.Screen 
        name="MainTabs" 
        component={MainTabsNavigator}
        options={{
          title: 'Nested Navigation Demo',
        }}
      />
      <Stack.Screen 
        name="UserProfile" 
        component={UserProfileScreen}
        options={{
          title: 'User Profile',
        }}
      />
      <Stack.Screen 
        name="EditProfile" 
        component={EditProfileScreen}
        options={{
          title: 'Edit Profile',
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  screenDescription: {
    fontSize: 16,
    color: '#6c757d',
    lineHeight: 22,
  },
  content: {
    padding: 20,
  },
  profileCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 16,
    color: '#6c757d',
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  actionSection: {
    marginBottom: 20,
  },
  actionButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  secondaryButtonText: {
    color: '#007AFF',
  },
  formSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  formField: {
    marginBottom: 15,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  fieldInput: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#f8f9fa',
  },
  fieldValue: {
    fontSize: 16,
    color: '#495057',
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#28a745',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 6,
    lineHeight: 20,
  },
  demoCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  demoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  demoText: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },
  navigationButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  navigationButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  navigationFlow: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  flowTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  flowStep: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 6,
    lineHeight: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6c757d',
    textAlign: 'center',
  },
  settingsGroup: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  settingsGroupTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  settingLabel: {
    fontSize: 16,
    color: '#2c3e50',
  },
  settingValue: {
    fontSize: 16,
    color: '#6c757d',
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  tabIcon: {
    fontSize: 20,
  },
  tabBar: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    paddingBottom: 5,
    paddingTop: 5,
    height: 60,
  },
});
