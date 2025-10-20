import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { DrawerDemoParamList } from '../types/navigation';

const Drawer = createDrawerNavigator<DrawerDemoParamList>();

// Dashboard Screen
function DashboardScreen() {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>📊 Dashboard</Text>
        <Text style={styles.screenDescription}>
          Main dashboard with navigation overview
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Drawer Navigation Features</Text>
          <Text style={styles.cardText}>• Custom drawer content</Text>
          <Text style={styles.cardText}>• Section-based navigation</Text>
          <Text style={styles.cardText}>• Easy side menu access</Text>
          <Text style={styles.cardText}>• Gesture-based opening</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('Settings' as any)}
        >
          <Text style={styles.navButtonText}>Go to Settings →</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('About' as any)}
        >
          <Text style={styles.navButtonText}>Go to About →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Settings Screen
function SettingsScreen() {
  const navigation = useNavigation();
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>⚙️ Settings</Text>
        <Text style={styles.screenDescription}>
          Application configuration and preferences
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.settingsGroup}>
          <Text style={styles.settingsGroupTitle}>General</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>App Theme</Text>
            <Text style={styles.settingValue}>Light</Text>
          </View>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Language</Text>
            <Text style={styles.settingValue}>English</Text>
          </View>
        </View>
        
        <View style={styles.settingsGroup}>
          <Text style={styles.settingsGroupTitle}>Navigation</Text>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Gestures</Text>
            <Text style={styles.settingValue}>Enabled</Text>
          </View>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>Animations</Text>
            <Text style={styles.settingValue}>Smooth</Text>
          </View>
        </View>
        
        <TouchableOpacity 
          style={styles.navButton}
          onPress={() => navigation.navigate('Help' as any, { topic: 'navigation' })}
        >
          <Text style={styles.navButtonText}>Need Help? →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// About Screen
function AboutScreen() {
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>ℹ️ About</Text>
        <Text style={styles.screenDescription}>
          Learn about this React Navigation demo
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>React Navigation Demo</Text>
          <Text style={styles.cardText}>Version 1.0.0</Text>
          <Text style={styles.cardText}>Built with React Navigation v7</Text>
          <Text style={styles.cardText}>Demonstrates professional navigation patterns</Text>
        </View>
        
        <View style={styles.featureList}>
          <Text style={styles.featureTitle}>Features Demonstrated:</Text>
          <Text style={styles.featureItem}>✓ Stack Navigation</Text>
          <Text style={styles.featureItem}>✓ Tab Navigation</Text>
          <Text style={styles.featureItem}>✓ Material Top Tabs</Text>
          <Text style={styles.featureItem}>✓ Drawer Navigation</Text>
          <Text style={styles.featureItem}>✓ Nested Navigation</Text>
          <Text style={styles.featureItem}>✓ Parameter passing</Text>
          <Text style={styles.featureItem}>✓ Custom transitions</Text>
        </View>
      </View>
    </ScrollView>
  );
}

// Help Screen
function HelpScreen() {
  return (
    <ScrollView style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.screenTitle}>🆘 Help</Text>
        <Text style={styles.screenDescription}>
          Navigation help and tips
        </Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.helpSection}>
          <Text style={styles.helpSectionTitle}>How to use Drawer Navigation</Text>
          <Text style={styles.helpText}>• Swipe from the left edge to open</Text>
          <Text style={styles.helpText}>• Tap the hamburger menu icon</Text>
          <Text style={styles.helpText}>• Use navigation.openDrawer() programmatically</Text>
        </View>
        
        <View style={styles.helpSection}>
          <Text style={styles.helpSectionTitle}>Navigation Tips</Text>
          <Text style={styles.helpText}>• Use consistent navigation patterns</Text>
          <Text style={styles.helpText}>• Provide clear visual feedback</Text>
          <Text style={styles.helpText}>• Test on different screen sizes</Text>
        </View>
      </View>
    </ScrollView>
  );
}

// Custom Drawer Content
function CustomDrawerContent(props: any) {
  const { navigation } = props;
  
  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>Navigation Demo</Text>
        <Text style={styles.drawerSubtitle}>Drawer Menu</Text>
      </View>
      
      <ScrollView style={styles.drawerContent}>
        <TouchableOpacity 
          style={styles.drawerItem}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.drawerItemIcon}>📊</Text>
          <Text style={styles.drawerItemText}>Dashboard</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.drawerItem}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.drawerItemIcon}>⚙️</Text>
          <Text style={styles.drawerItemText}>Settings</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.drawerItem}
          onPress={() => navigation.navigate('About')}
        >
          <Text style={styles.drawerItemIcon}>ℹ️</Text>
          <Text style={styles.drawerItemText}>About</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.drawerItem}
          onPress={() => navigation.navigate('Help')}
        >
          <Text style={styles.drawerItemIcon}>🆘</Text>
          <Text style={styles.drawerItemText}>Help</Text>
        </TouchableOpacity>
        
        <View style={styles.drawerDivider} />
        
        <TouchableOpacity 
          style={styles.drawerItem}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.drawerItemIcon}>←</Text>
          <Text style={styles.drawerItemText}>Back to Main</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

export default function DrawerDemoNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="Dashboard"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        drawerStyle: {
          backgroundColor: '#f8f9fa',
          width: 280,
        },
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#6c757d',
      }}
    >
      <Drawer.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
        }}
      />
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          title: 'Settings',
        }}
      />
      <Drawer.Screen 
        name="About" 
        component={AboutScreen}
        options={{
          title: 'About',
        }}
      />
      <Drawer.Screen 
        name="Help" 
        component={HelpScreen}
        options={{
          title: 'Help',
        }}
      />
    </Drawer.Navigator>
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
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 6,
    lineHeight: 20,
  },
  navButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  navButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
  featureList: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  featureItem: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
    lineHeight: 20,
  },
  helpSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
  },
  helpSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  helpText: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 6,
    lineHeight: 20,
  },
  drawerContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  drawerHeader: {
    padding: 20,
    backgroundColor: '#007AFF',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  drawerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  drawerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
  },
  drawerContent: {
    flex: 1,
    padding: 10,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 8,
    marginBottom: 5,
  },
  drawerItemIcon: {
    fontSize: 20,
    marginRight: 15,
    width: 30,
  },
  drawerItemText: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '500',
  },
  drawerDivider: {
    height: 1,
    backgroundColor: '#e9ecef',
    marginVertical: 10,
    marginHorizontal: 15,
  },
});
