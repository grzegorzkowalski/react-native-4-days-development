import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../types/navigation';

type HomeNavigationProp = StackNavigationProp<RootStackParamList, 'HomeMain'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigationProp>();

  const navigationItems = [
    {
      title: 'Stack Navigator',
      description: 'Basic navigation with push/pop stack behavior',
      screen: 'StackDemo' as const,
      color: '#FF6B6B',
    },
    {
      title: 'Tab Navigator',
      description: 'Bottom tab navigation with badges and icons',
      screen: 'TabDemo' as const,
      color: '#4ECDC4',
    },
    {
      title: 'Material Top Tabs',
      description: 'Swipeable top tabs with gesture support',
      screen: 'TopTabDemo' as const,
      color: '#45B7D1',
    },
    {
      title: 'Drawer Navigator',
      description: 'Side drawer menu with custom content',
      screen: 'DrawerDemo' as const,
      color: '#96CEB4',
    },
    {
      title: 'Nested Navigation',
      description: 'Complex nested navigation structures',
      screen: 'NestedDemo' as const,
      color: '#FECA57',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>React Navigation Demo</Text>
        <Text style={styles.subtitle}>Professional Navigation Patterns</Text>
      </View>

      <View style={styles.grid}>
        {navigationItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.card, { backgroundColor: item.color }]}
            onPress={() => navigation.navigate(item.screen)}
            activeOpacity={0.8}
          >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.info}>
        <Text style={styles.infoTitle}>Navigation Features Demonstrated:</Text>
        <Text style={styles.infoText}>• Parameter passing between screens</Text>
        <Text style={styles.infoText}>• Custom navigation options</Text>
        <Text style={styles.infoText}>• Screen transitions and animations</Text>
        <Text style={styles.infoText}>• Deep linking and state management</Text>
        <Text style={styles.infoText}>• Advanced nested navigation patterns</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
  },
  grid: {
    padding: 15,
  },
  card: {
    padding: 20,
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    lineHeight: 20,
  },
  info: {
    margin: 15,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  infoTitle: {
    fontSize: 18,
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
});
