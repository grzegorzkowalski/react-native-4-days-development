import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { TabDemoParamList } from '../types/navigation';

type SearchTabRouteProp = RouteProp<TabDemoParamList, 'Search'>;
type SearchTabNavigationProp = BottomTabNavigationProp<TabDemoParamList, 'Search'>;

const { width } = Dimensions.get('window');

interface SearchResult {
  id: string;
  type: 'user' | 'post' | 'hashtag';
  title: string;
  subtitle: string;
  count?: number;
}

export default function SearchTabScreen() {
  const route = useRoute<SearchTabRouteProp>();
  const navigation = useNavigation<SearchTabNavigationProp>();
  
  const { query } = route.params || {};
  const [searchResults, setSearchResults] = React.useState<SearchResult[]>([]);

  React.useEffect(() => {
    if (query) {
      // Simulate search results
      const mockResults: SearchResult[] = [
        {
          id: '1',
          type: 'user',
          title: `@${query}user`,
          subtitle: 'Software Developer',
        },
        {
          id: '2',
          type: 'post',
          title: `Post about ${query}`,
          subtitle: 'by John Doe • 2 hours ago',
        },
        {
          id: '3',
          type: 'hashtag',
          title: `#${query}`,
          subtitle: 'Trending topic',
          count: 1247,
        },
      ];
      setSearchResults(mockResults);
    }
  }, [query]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: query ? `Search: ${query}` : 'Search',
      tabBarBadge: searchResults.length > 0 ? searchResults.length : undefined,
    });
  }, [navigation, query, searchResults.length]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'user': return '👤';
      case 'post': return '📝';
      case 'hashtag': return '#️⃣';
      default: return '🔍';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'user': return '#007AFF';
      case 'post': return '#28a745';
      case 'hashtag': return '#FF6B6B';
      default: return '#6c757d';
    }
  };

  const popularSearches = [
    'React Native',
    'TypeScript',
    'Navigation',
    'Performance',
    'Design Patterns',
    'State Management',
  ];

  return (
    <ScrollView style={styles.container}>
      {query ? (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>
            Search Results for "{query}"
          </Text>
          
          {searchResults.length > 0 ? (
            searchResults.map((result) => (
              <TouchableOpacity
                key={result.id}
                style={[styles.resultCard, { borderLeftColor: getTypeColor(result.type) }]}
                onPress={() => {
                  // Handle result selection
                  console.log('Selected result:', result);
                }}
              >
                <View style={styles.resultHeader}>
                  <Text style={styles.resultIcon}>{getTypeIcon(result.type)}</Text>
                  <View style={styles.resultContent}>
                    <Text style={styles.resultTitle}>{result.title}</Text>
                    <Text style={styles.resultSubtitle}>{result.subtitle}</Text>
                  </View>
                  {result.count && (
                    <View style={styles.countBadge}>
                      <Text style={styles.countText}>{result.count}</Text>
                    </View>
                  )}
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.noResults}>
              <Text style={styles.noResultsIcon}>🔍</Text>
              <Text style={styles.noResultsText}>No results found</Text>
              <Text style={styles.noResultsSubtext}>
                Try searching for something else
              </Text>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.defaultContainer}>
          <View style={styles.searchIcon}>
            <Text style={styles.searchIconText}>🔍</Text>
          </View>
          
          <Text style={styles.welcomeTitle}>Search</Text>
          <Text style={styles.welcomeSubtitle}>
            Discover posts, users, and trending topics
          </Text>

          <View style={styles.popularSection}>
            <Text style={styles.popularTitle}>Popular Searches</Text>
            <View style={styles.tagsContainer}>
              {popularSearches.map((search, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.tagButton}
                  onPress={() => navigation.setParams({ query: search })}
                >
                  <Text style={styles.tagText}>{search}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.tipsSection}>
            <Text style={styles.tipsTitle}>Search Tips</Text>
            <Text style={styles.tipText}>• Use @ to find users</Text>
            <Text style={styles.tipText}>• Use # to find hashtags</Text>
            <Text style={styles.tipText}>• Use quotes for exact matches</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  defaultContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  searchIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  searchIconText: {
    fontSize: 40,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 30,
  },
  popularSection: {
    width: '100%',
    marginBottom: 30,
  },
  popularTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tagButton: {
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  tagText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  tipsSection: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    color: '#495057',
    marginBottom: 6,
    lineHeight: 20,
  },
  resultsContainer: {
    padding: 15,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  resultContent: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  resultSubtitle: {
    fontSize: 14,
    color: '#6c757d',
  },
  countBadge: {
    backgroundColor: '#007AFF',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  countText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  noResults: {
    alignItems: 'center',
    padding: 40,
  },
  noResultsIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
  },
});
