import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackDemoParamList } from '../types/navigation';

type StackModalRouteProp = RouteProp<StackDemoParamList, 'StackModal'>;
type StackModalNavigationProp = StackNavigationProp<StackDemoParamList, 'StackModal'>;

const { width, height } = Dimensions.get('window');

export default function StackModalScreen() {
  const route = useRoute<StackModalRouteProp>();
  const navigation = useNavigation<StackModalNavigationProp>();
  
  const { message, timestamp } = route.params;

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Modal Screen',
      presentation: 'modal',
      headerStyle: {
        backgroundColor: '#007AFF',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontWeight: 'bold',
      },
      headerLeft: () => (
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.closeButton}
        >
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const formatTimestamp = (ts: number) => {
    return new Date(ts).toLocaleString();
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>📱</Text>
        </View>
        
        <Text style={styles.title}>Modal Presentation</Text>
        
        <Text style={styles.message}>{message}</Text>
        
        <View style={styles.infoContainer}>
          <Text style={styles.infoLabel}>Timestamp:</Text>
          <Text style={styles.infoValue}>{formatTimestamp(timestamp)}</Text>
        </View>

        <View style={styles.featuresList}>
          <Text style={styles.featuresTitle}>Modal Features:</Text>
          <Text style={styles.featureItem}>• Presented over current screen</Text>
          <Text style={styles.featureItem}>• Custom header with close button</Text>
          <Text style={styles.featureItem}>• Gesture-based dismissal</Text>
          <Text style={styles.featureItem}>• Custom transitions</Text>
        </View>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.actionButtonText}>Dismiss Modal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.secondaryButton]}
          onPress={() => navigation.navigate('StackModal', {
            message: 'Another modal!',
            timestamp: Date.now(),
          })}
        >
          <Text style={styles.actionButtonText}>Open Another Modal</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  message: {
    fontSize: 18,
    color: '#495057',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 26,
  },
  infoContainer: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  featuresList: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  featureItem: {
    fontSize: 14,
    color: '#495057',
    marginBottom: 6,
    lineHeight: 20,
  },
  actionButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#6c757d',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeButton: {
    marginLeft: 15,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
