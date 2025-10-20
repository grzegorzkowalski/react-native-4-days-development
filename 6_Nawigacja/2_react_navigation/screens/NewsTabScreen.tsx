import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';
import type { TopTabDemoParamList } from '../types/navigation';

type NewsTabRouteProp = RouteProp<TopTabDemoParamList, 'News'>;
type NewsTabNavigationProp = MaterialTopTabNavigationProp<TopTabDemoParamList, 'News'>;

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  timestamp: string;
  readTime: string;
}

const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'React Native 0.75 Released with Performance Improvements',
    summary: 'The latest version includes significant performance optimizations and new features for mobile development.',
    category: 'Technology',
    timestamp: '2 hours ago',
    readTime: '3 min read',
  },
  {
    id: '2',
    title: 'AI Revolution in Mobile App Development',
    summary: 'How artificial intelligence is transforming the way we build and interact with mobile applications.',
    category: 'AI',
    timestamp: '4 hours ago',
    readTime: '5 min read',
  },
  {
    id: '3',
    title: 'Top Navigation Patterns for 2025',
    summary: 'Exploring the latest trends in mobile navigation design and user experience.',
    category: 'Design',
    timestamp: '6 hours ago',
    readTime: '4 min read',
  },
  {
    id: '4',
    title: 'TypeScript Best Practices for React Native',
    summary: 'Essential TypeScript patterns and techniques for building robust mobile applications.',
    category: 'Development',
    timestamp: '8 hours ago',
    readTime: '6 min read',
  },
];

export default function NewsTabScreen() {
  const route = useRoute<NewsTabRouteProp>();
  const navigation = useNavigation<NewsTabNavigationProp>();
  
  const [refreshing, setRefreshing] = React.useState(false);
  const [news, setNews] = React.useState(newsData);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      console.log('News refreshed');
    }, 2000);
  }, []);

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'technology': return '#007AFF';
      case 'ai': return '#FF6B6B';
      case 'design': return '#4ECDC4';
      case 'development': return '#95E1D3';
      default: return '#6c757d';
    }
  };

  const handleReadMore = (item: NewsItem) => {
    // Navigate to Sports tab with category parameter
    navigation.navigate('Sports', { category: item.category });
  };

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Latest News</Text>
        <Text style={styles.headerSubtitle}>Stay updated with the latest developments</Text>
      </View>

      {news.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.newsCard}
          onPress={() => handleReadMore(item)}
        >
          <View style={styles.newsHeader}>
            <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(item.category) }]}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
            <Text style={styles.readTime}>{item.readTime}</Text>
          </View>
          
          <Text style={styles.newsTitle}>{item.title}</Text>
          <Text style={styles.newsSummary}>{item.summary}</Text>
          
          <View style={styles.newsFooter}>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
            <TouchableOpacity style={styles.readMoreButton}>
              <Text style={styles.readMoreText}>Read More →</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.loadMoreContainer}>
        <TouchableOpacity style={styles.loadMoreButton}>
          <Text style={styles.loadMoreText}>Load More Stories</Text>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6c757d',
  },
  newsCard: {
    backgroundColor: '#fff',
    margin: 15,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  categoryText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  readTime: {
    fontSize: 12,
    color: '#6c757d',
    fontStyle: 'italic',
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    lineHeight: 24,
  },
  newsSummary: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
    marginBottom: 12,
  },
  newsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timestamp: {
    fontSize: 12,
    color: '#6c757d',
  },
  readMoreButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  readMoreText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  loadMoreContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadMoreButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  loadMoreText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
