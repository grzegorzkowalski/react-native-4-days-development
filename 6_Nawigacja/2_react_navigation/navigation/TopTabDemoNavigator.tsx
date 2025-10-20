import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import type { TopTabDemoParamList } from '../types/navigation';

// Tab Screen Imports
import NewsTabScreen from '../screens/NewsTabScreen';
import SportsTabScreen from '../screens/SportsTabScreen';
import TechTabScreen from '../screens/TechTabScreen';
import EntertainmentTabScreen from '../screens/EntertainmentTabScreen';

const TopTab = createMaterialTopTabNavigator<TopTabDemoParamList>();
const { width } = Dimensions.get('window');

interface TabBarLabelProps {
  focused: boolean;
  color: string;
  children: string;
}

const TabBarLabel: React.FC<TabBarLabelProps> = ({ focused, color, children }) => (
  <View style={styles.tabLabelContainer}>
    <Text style={[styles.tabLabel, { color, fontWeight: focused ? 'bold' : 'normal' }]}>
      {children}
    </Text>
    {focused && <View style={[styles.tabIndicator, { backgroundColor: color }]} />}
  </View>
);

export default function TopTabDemoNavigator() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📰 Material Top Tabs Demo</Text>
        <Text style={styles.headerSubtitle}>
          Swipe left/right or tap tabs to navigate • Cross-tab navigation examples
        </Text>
      </View>

      {/* Material Top Tab Navigator */}
      <TopTab.Navigator
        initialRouteName="News"
        screenOptions={{
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#8E8E93',
          tabBarIndicatorStyle: styles.tabBarIndicator,
          tabBarScrollEnabled: true,
          tabBarItemStyle: styles.tabBarItem,
          tabBarPressColor: 'rgba(0, 122, 255, 0.1)',
          tabBarLabel: ({ focused, color, children }) => (
            <TabBarLabel focused={focused} color={color}>
              {children}
            </TabBarLabel>
          ),
          swipeEnabled: true,
          lazy: true,
          lazyPreloadDistance: 1,
        }}
      >
        <TopTab.Screen 
          name="News" 
          component={NewsTabScreen}
          options={{
            title: '📰 News',
            tabBarBadge: () => (
              <View style={styles.newsBadge}>
                <Text style={styles.badgeText}>5</Text>
              </View>
            ),
          }}
        />
        
        <TopTab.Screen 
          name="Sports" 
          component={SportsTabScreen}
          options={{
            title: '⚽ Sports',
            tabBarBadge: () => (
              <View style={styles.sportsBadge}>
                <Text style={styles.badgeText}>LIVE</Text>
              </View>
            ),
          }}
        />
        
        <TopTab.Screen 
          name="Tech" 
          component={TechTabScreen}
          options={{
            title: '💻 Tech',
            tabBarBadge: () => (
              <View style={styles.techBadge}>
                <Text style={styles.badgeText}>HOT</Text>
              </View>
            ),
          }}
        />
        
        <TopTab.Screen 
          name="Entertainment" 
          component={EntertainmentTabScreen}
          options={{
            title: '🎬 Entertainment',
            tabBarBadge: () => (
              <View style={styles.entertainmentBadge}>
                <Text style={styles.badgeText}>NEW</Text>
              </View>
            ),
          }}
        />
      </TopTab.Navigator>

      {/* Footer Info */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🎯 Navigation Features: Swipe gestures • Badge indicators • Cross-tab navigation • Parameter passing
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e1e1',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginBottom: 6,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#8e8e93',
    lineHeight: 18,
  },
  tabBar: {
    backgroundColor: '#fff',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e1e1',
    height: 56,
  },
  tabBarIndicator: {
    backgroundColor: '#007AFF',
    height: 3,
    borderRadius: 1.5,
    marginHorizontal: 10,
  },
  tabBarItem: {
    width: width / 3.5, // Allow scrolling for better spacing
    paddingHorizontal: 8,
  },
  tabLabelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  tabLabel: {
    fontSize: 13,
    textAlign: 'center',
  },
  tabIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  },
  // Badge Styles
  newsBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF3B30',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  sportsBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#34C759',
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 2,
    minWidth: 24,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  techBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FF9500',
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 2,
    minWidth: 20,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entertainmentBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#AF52DE',
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 2,
    minWidth: 22,
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 8,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#f2f2f7',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e1e1e1',
  },
  footerText: {
    fontSize: 12,
    color: '#8e8e93',
    textAlign: 'center',
    lineHeight: 16,
  },
});
