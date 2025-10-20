import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { TabDemoParamList } from '../types/navigation';

type HomeTabRouteProp = RouteProp<TabDemoParamList, 'Home'>;
type HomeTabNavigationProp = BottomTabNavigationProp<TabDemoParamList, 'Home'>;

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  likes: number;
}

const samplePosts: Post[] = [
  {
    id: '1',
    title: 'React Navigation Tips',
    content: 'Here are some advanced tips for using React Navigation in your apps...',
    author: 'John Doe',
    timestamp: '2 hours ago',
    likes: 24,
  },
  {
    id: '2',
    title: 'TypeScript Best Practices',
    content: 'Improve your TypeScript skills with these proven patterns...',
    author: 'Jane Smith',
    timestamp: '4 hours ago',
    likes: 18,
  },
  {
    id: '3',
    title: 'Performance Optimization',
    content: 'Learn how to optimize your React Native app for better performance...',
    author: 'Mike Johnson',
    timestamp: '1 day ago',
    likes: 42,
  },
];

export default function HomeTabScreen() {
  const route = useRoute<HomeTabRouteProp>();
  const navigation = useNavigation<HomeTabNavigationProp>();
  const [posts, setPosts] = React.useState(samplePosts);
  const [searchQuery, setSearchQuery] = React.useState('');

  useFocusEffect(
    React.useCallback(() => {
      console.log('Home tab focused');
      // Update badge count or refresh data
      navigation.setOptions({
        tabBarBadge: undefined, // Clear badge when focused
      });
    }, [navigation])
  );

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLike = (postId: string) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Navigate to Search tab with query
    if (query.trim()) {
      navigation.navigate('Search', { query });
    }
  };

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postCard}>
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postContent}>{item.content}</Text>
      <View style={styles.postFooter}>
        <Text style={styles.postAuthor}>By {item.author}</Text>
        <Text style={styles.postTimestamp}>{item.timestamp}</Text>
      </View>
      <TouchableOpacity
        style={styles.likeButton}
        onPress={() => handleLike(item.id)}
      >
        <Text style={styles.likeText}>❤️ {item.likes}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts..."
          value={searchQuery}
          onChangeText={handleSearch}
          clearButtonMode="while-editing"
        />
      </View>

      <FlatList
        data={filteredPosts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={false}
        onRefresh={() => {
          // Simulate refresh
          console.log('Refreshing posts...');
        }}
      />

      <View style={styles.actionBar}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Profile', { userId: 'current-user' })}
        >
          <Text style={styles.actionButtonText}>View Profile</Text>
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
  searchContainer: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  searchInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  listContainer: {
    padding: 15,
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  postContent: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
    marginBottom: 12,
  },
  postFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  postAuthor: {
    fontSize: 12,
    color: '#6c757d',
    fontWeight: '500',
  },
  postTimestamp: {
    fontSize: 12,
    color: '#6c757d',
  },
  likeButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  likeText: {
    fontSize: 14,
    color: '#495057',
  },
  actionBar: {
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  actionButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
