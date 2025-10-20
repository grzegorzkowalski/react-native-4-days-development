import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackDemoParamList } from '../types/navigation';

type StackDetailsRouteProp = RouteProp<StackDemoParamList, 'StackDetails'>;
type StackDetailsNavigationProp = StackNavigationProp<StackDemoParamList, 'StackDetails'>;

export default function StackDetailsScreen() {
  const route = useRoute<StackDetailsRouteProp>();
  const navigation = useNavigation<StackDetailsNavigationProp>();
  
  const { itemId, title, description, userId } = route.params;

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: title,
      headerTintColor: '#007AFF',
      headerStyle: {
        backgroundColor: '#f8f9fa',
      },
      headerRight: () => (
        <TouchableOpacity
          onPress={handleShare}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>Share</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, title]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this item: ${title}\n${description || 'No description available'}`,
        title: title,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to share item');
    }
  };

  const handleEditPress = () => {
    Alert.alert(
      'Edit Item',
      'This would typically navigate to an edit screen',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Edit', onPress: () => console.log('Edit pressed') },
      ]
    );
  };

  const handleDeletePress = () => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            navigation.goBack();
            Alert.alert('Deleted', 'Item has been deleted');
          }
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.itemId}>Item ID: {itemId}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          {description || 'No description available for this item.'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>User ID:</Text>
          <Text style={styles.detailValue}>{userId || 'N/A'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Created:</Text>
          <Text style={styles.detailValue}>{new Date().toLocaleDateString()}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Status:</Text>
          <Text style={[styles.detailValue, styles.statusActive]}>Active</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionButton, styles.editButton]} onPress={handleEditPress}>
          <Text style={styles.actionButtonText}>Edit Item</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={handleDeletePress}>
          <Text style={styles.actionButtonText}>Delete Item</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.navigationDemo}>
        <Text style={styles.sectionTitle}>Navigation Demo</Text>
        <TouchableOpacity
          style={[styles.actionButton, styles.primaryButton]}
          onPress={() => navigation.push('StackDetails', {
            itemId: `${itemId}-nested`,
            title: `Nested ${title}`,
            description: 'This demonstrates push navigation',
            userId: userId,
          })}
        >
          <Text style={styles.actionButtonText}>Push Another Screen</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.secondaryButton]}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.actionButtonText}>Pop to Root</Text>
        </TouchableOpacity>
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
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  itemId: {
    fontSize: 14,
    color: '#6c757d',
    fontFamily: 'monospace',
  },
  section: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#495057',
    lineHeight: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  detailLabel: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  statusActive: {
    color: '#28a745',
  },
  actions: {
    margin: 15,
    gap: 10,
  },
  navigationDemo: {
    margin: 15,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    gap: 10,
  },
  actionButton: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    backgroundColor: '#007AFF',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
  },
  primaryButton: {
    backgroundColor: '#28a745',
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
    backgroundColor: '#007AFF',
    borderRadius: 6,
  },
  headerButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
