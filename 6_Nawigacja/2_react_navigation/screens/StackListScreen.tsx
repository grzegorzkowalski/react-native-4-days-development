import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { StackDemoParamList } from '../types/navigation';

type StackListNavigationProp = StackNavigationProp<StackDemoParamList, 'StackList'>;

interface ListItem {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

const sampleData: ListItem[] = [
  { id: '1', title: 'Task Management', description: 'Organize your daily tasks', priority: 'high' },
  { id: '2', title: 'Project Planning', description: 'Plan your next big project', priority: 'medium' },
  { id: '3', title: 'Team Meeting', description: 'Weekly sync with the team', priority: 'low' },
  { id: '4', title: 'Code Review', description: 'Review pull requests', priority: 'high' },
  { id: '5', title: 'Documentation', description: 'Update project documentation', priority: 'medium' },
];

export default function StackListScreen() {
  const navigation = useNavigation<StackListNavigationProp>();

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Stack Demo',
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('StackModal', {
            message: 'This is a modal presentation!',
            timestamp: Date.now(),
          })}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>Modal</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#FF6B6B';
      case 'medium': return '#FFE66D';
      case 'low': return '#95E1D3';
      default: return '#E8E8E8';
    }
  };

  const renderItem = ({ item }: { item: ListItem }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => navigation.navigate('StackDetails', {
        itemId: item.id,
        title: item.title,
        description: item.description,
        userId: Math.floor(Math.random() * 1000),
      })}
    >
      <View style={styles.itemContent}>
        <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
          <Text style={styles.priorityText}>{item.priority.toUpperCase()}</Text>
        </View>
        <View style={styles.itemText}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.actionBar}>
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: '#007AFF' }]}
          onPress={() => navigation.navigate('StackAdvanced', {
            data: {
              name: 'John Doe',
              email: 'john@example.com',
              preferences: ['notifications', 'dark_mode', 'auto_sync'],
            },
          })}
        >
          <Text style={styles.actionButtonText}>Advanced Demo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: '#FF6B6B' }]}
          onPress={() => Alert.alert('Stack Actions', 'Push/Pop/Replace operations', [
            { text: 'Push Screen', onPress: () => navigation.push('StackDetails', { itemId: 'demo', title: 'Demo Item' }) },
            { text: 'Pop to Top', onPress: () => navigation.popToTop() },
            { text: 'Cancel', style: 'cancel' },
          ])}
        >
          <Text style={styles.actionButtonText}>Stack Actions</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={sampleData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  actionBar: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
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
  listContainer: {
    padding: 15,
  },
  listItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemContent: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  priorityBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    marginRight: 12,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  itemText: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
  },
});
