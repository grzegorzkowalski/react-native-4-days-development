import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';
import type { TopTabDemoParamList } from '../types/navigation';

type TechTabRouteProp = RouteProp<TopTabDemoParamList, 'Tech'>;
type TechTabNavigationProp = MaterialTopTabNavigationProp<TopTabDemoParamList, 'Tech'>;

interface TechArticle {
  id: string;
  title: string;
  description: string;
  author: string;
  publishDate: string;
  readTime: string;
  tags: string[];
  trending: boolean;
  likes: number;
}

const techArticles: TechArticle[] = [
  {
    id: '1',
    title: 'The Future of React Native Development',
    description: 'Exploring upcoming features and improvements in React Native ecosystem.',
    author: 'Tech Guru',
    publishDate: '2024-08-08',
    readTime: '8 min',
    tags: ['React Native', 'Mobile', 'Development'],
    trending: true,
    likes: 245,
  },
  {
    id: '2',
    title: 'Building Scalable Navigation Systems',
    description: 'Best practices for implementing complex navigation in large applications.',
    author: 'Nav Expert',
    publishDate: '2024-08-07',
    readTime: '12 min',
    tags: ['Navigation', 'Architecture', 'UX'],
    trending: true,
    likes: 189,
  },
  {
    id: '3',
    title: 'TypeScript Advanced Patterns',
    description: 'Deep dive into advanced TypeScript patterns for React Native.',
    author: 'TS Master',
    publishDate: '2024-08-06',
    readTime: '15 min',
    tags: ['TypeScript', 'Patterns', 'Best Practices'],
    trending: false,
    likes: 156,
  },
  {
    id: '4',
    title: 'Performance Optimization Techniques',
    description: 'Proven strategies to boost your React Native app performance.',
    author: 'Perf Ninja',
    publishDate: '2024-08-05',
    readTime: '10 min',
    tags: ['Performance', 'Optimization', 'Mobile'],
    trending: true,
    likes: 312,
  },
];

export default function TechTabScreen() {
  const route = useRoute<TechTabRouteProp>();
  const navigation = useNavigation<TechTabNavigationProp>();
  
  const { filter } = route.params || {};
  const [searchQuery, setSearchQuery] = React.useState('');
  const [articles, setArticles] = React.useState(techArticles);

  React.useLayoutEffect(() => {
    if (filter) {
      console.log('Applied filter:', filter);
      if (filter === 'trending') {
        setArticles(techArticles.filter(article => article.trending));
      } else {
        setArticles(techArticles);
      }
    }
  }, [filter]);

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleLike = (articleId: string) => {
    setArticles(prev =>
      prev.map(article =>
        article.id === articleId
          ? { ...article, likes: article.likes + 1 }
          : article
      )
    );
  };

  const handleArticlePress = (article: TechArticle) => {
    // Navigate to Entertainment tab
    navigation.navigate('Entertainment');
  };

  const renderArticle = ({ item }: { item: TechArticle }) => (
    <TouchableOpacity
      style={styles.articleCard}
      onPress={() => handleArticlePress(item)}
    >
      <View style={styles.articleHeader}>
        <View style={styles.authorInfo}>
          <Text style={styles.authorName}>{item.author}</Text>
          <Text style={styles.publishDate}>{item.publishDate}</Text>
        </View>
        {item.trending && (
          <View style={styles.trendingBadge}>
            <Text style={styles.trendingText}>🔥 Trending</Text>
          </View>
        )}
      </View>

      <Text style={styles.articleTitle}>{item.title}</Text>
      <Text style={styles.articleDescription}>{item.description}</Text>

      <View style={styles.tagsContainer}>
        {item.tags.map((tag, index) => (
          <View key={index} style={styles.tagBadge}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <View style={styles.articleFooter}>
        <Text style={styles.readTime}>📖 {item.readTime} read</Text>
        <TouchableOpacity
          style={styles.likeButton}
          onPress={() => handleLike(item.id)}
        >
          <Text style={styles.likeText}>❤️ {item.likes}</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tech Articles</Text>
        {filter && (
          <Text style={styles.filterInfo}>Filter: {filter}</Text>
        )}
        <TextInput
          style={styles.searchInput}
          placeholder="Search articles, tags, authors..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          clearButtonMode="while-editing"
        />
      </View>

      <View style={styles.statsBar}>
        <Text style={styles.statsText}>
          Showing {filteredArticles.length} of {articles.length} articles
        </Text>
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => {
            const sorted = [...filteredArticles].sort((a, b) => b.likes - a.likes);
            setArticles(sorted);
          }}
        >
          <Text style={styles.sortText}>Sort by Likes</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredArticles}
        renderItem={renderArticle}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No Articles Found</Text>
            <Text style={styles.emptyMessage}>
              Try adjusting your search or browse all articles
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#fff',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  filterInfo: {
    fontSize: 12,
    color: '#007AFF',
    marginBottom: 12,
    fontStyle: 'italic',
  },
  searchInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  statsBar: {
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  statsText: {
    fontSize: 14,
    color: '#6c757d',
  },
  sortButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  sortText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 15,
  },
  articleCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  publishDate: {
    fontSize: 12,
    color: '#6c757d',
    marginTop: 2,
  },
  trendingBadge: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  trendingText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  articleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    lineHeight: 24,
  },
  articleDescription: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    gap: 6,
  },
  tagBadge: {
    backgroundColor: '#e9ecef',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    color: '#495057',
    fontWeight: '500',
  },
  articleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readTime: {
    fontSize: 12,
    color: '#6c757d',
  },
  likeButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  likeText: {
    fontSize: 12,
    color: '#495057',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    lineHeight: 20,
  },
});
