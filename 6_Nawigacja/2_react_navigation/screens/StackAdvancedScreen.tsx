import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackDemoParamList } from '../types/navigation';

type StackAdvancedRouteProp = RouteProp<StackDemoParamList, 'StackAdvanced'>;
type StackAdvancedNavigationProp = StackNavigationProp<StackDemoParamList, 'StackAdvanced'>;

export default function StackAdvancedScreen() {
  const route = useRoute<StackAdvancedRouteProp>();
  const navigation = useNavigation<StackAdvancedNavigationProp>();
  
  const { data } = route.params;

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Advanced Stack Demo',
      headerStyle: {
        backgroundColor: '#6c5ce7',
      },
      headerTintColor: '#fff',
      headerRight: () => (
        <TouchableOpacity
          onPress={() => Alert.alert('Menu', 'Advanced options menu')}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>⋯</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const handlePreferenceToggle = (preference: string) => {
    Alert.alert(
      'Toggle Preference',
      `Would you like to toggle "${preference}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Toggle', onPress: () => console.log(`Toggled ${preference}`) },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>User Information</Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name:</Text>
            <Text style={styles.infoValue}>{data.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue}>{data.email}</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>User Preferences</Text>
        <View style={styles.preferencesContainer}>
          {data.preferences.map((preference, index) => (
            <TouchableOpacity
              key={index}
              style={styles.preferenceItem}
              onPress={() => handlePreferenceToggle(preference)}
            >
              <Text style={styles.preferenceText}>
                {preference.replace('_', ' ').toUpperCase()}
              </Text>
              <Text style={styles.preferenceStatus}>✓ Enabled</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Advanced Features</Text>
        <Text style={styles.description}>
          This screen demonstrates advanced navigation features including:
        </Text>
        
        <View style={styles.featuresList}>
          <Text style={styles.featureItem}>• Complex object parameter passing</Text>
          <Text style={styles.featureItem}>• Dynamic header configuration</Text>
          <Text style={styles.featureItem}>• Custom styling and animations</Text>
          <Text style={styles.featureItem}>• State management integration</Text>
          <Text style={styles.featureItem}>• Deep linking support</Text>
        </View>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.primaryButton]}
          onPress={() => navigation.navigate('StackDetails', {
            itemId: 'advanced-detail',
            title: 'Advanced Detail',
            description: 'This detail was navigated from the advanced screen',
            userId: 999,
          })}
        >
          <Text style={styles.actionButtonText}>Navigate to Details</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.secondaryButton]}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.actionButtonText}>Back to Root</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.debugSection}>
        <Text style={styles.debugTitle}>Debug Information</Text>
        <View style={styles.debugContainer}>
          <Text style={styles.debugText}>
            Route Name: {route.name}
          </Text>
          <Text style={styles.debugText}>
            Params: {JSON.stringify(route.params, null, 2)}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  section: {
    margin: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  infoLabel: {
    fontSize: 16,
    color: '#6c757d',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  preferencesContainer: {
    gap: 10,
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e8f5e8',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#28a745',
  },
  preferenceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#155724',
  },
  preferenceStatus: {
    fontSize: 14,
    color: '#28a745',
    fontWeight: 'bold',
  },
  description: {
    fontSize: 16,
    color: '#495057',
    lineHeight: 24,
    marginBottom: 16,
  },
  featuresList: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
  },
  featureItem: {
    fontSize: 14,
    color: '#495057',
    marginBottom: 6,
    lineHeight: 20,
  },
  actionContainer: {
    margin: 15,
    gap: 10,
  },
  actionButton: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#6c5ce7',
  },
  secondaryButton: {
    backgroundColor: '#6c757d',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerButton: {
    marginRight: 15,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  headerButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  debugSection: {
    margin: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  debugTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 12,
  },
  debugContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
  },
  debugText: {
    fontSize: 12,
    color: '#495057',
    fontFamily: 'monospace',
    lineHeight: 16,
  },
});
