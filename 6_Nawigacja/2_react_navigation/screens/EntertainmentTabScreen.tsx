import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';
import type { TopTabDemoParamList } from '../types/navigation';

type EntertainmentTabNavigationProp = MaterialTopTabNavigationProp<TopTabDemoParamList, 'Entertainment'>;

const { width } = Dimensions.get('window');

interface Entertainment {
  id: string;
  type: 'movie' | 'tv' | 'music' | 'gaming';
  title: string;
  description: string;
  rating: number;
  year: string;
  genre: string[];
  featured: boolean;
}

const entertainmentData: Entertainment[] = [
  {
    id: '1',
    type: 'movie',
    title: 'The Developer\'s Dilemma',
    description: 'A thrilling story about a programmer who discovers a bug that could change the world.',
    rating: 8.5,
    year: '2024',
    genre: ['Sci-Fi', 'Thriller'],
    featured: true,
  },
  {
    id: '2',
    type: 'tv',
    title: 'Code Masters',
    description: 'Follow the journey of software engineers building the next big tech company.',
    rating: 9.2,
    year: '2024',
    genre: ['Drama', 'Technology'],
    featured: true,
  },
  {
    id: '3',
    type: 'music',
    title: 'Coding Beats Vol. 3',
    description: 'The perfect soundtrack for your coding sessions with lo-fi and electronic beats.',
    rating: 7.8,
    year: '2024',
    genre: ['Electronic', 'Lo-Fi'],
    featured: false,
  },
  {
    id: '4',
    type: 'gaming',
    title: 'Debug Quest',
    description: 'An adventure game where you solve coding puzzles to save the digital world.',
    rating: 8.9,
    year: '2024',
    genre: ['Adventure', 'Puzzle'],
    featured: true,
  },
];

export default function EntertainmentTabScreen() {
  const navigation = useNavigation<EntertainmentTabNavigationProp>();
  
  const [selectedType, setSelectedType] = React.useState<string>('all');

  const types = ['all', 'movie', 'tv', 'music', 'gaming'];
  
  const filteredData = selectedType === 'all' 
    ? entertainmentData 
    : entertainmentData.filter(item => item.type === selectedType);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'movie': return '🎬';
      case 'tv': return '📺';
      case 'music': return '🎵';
      case 'gaming': return '🎮';
      default: return '🎭';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'movie': return '#FF6B6B';
      case 'tv': return '#4ECDC4';
      case 'music': return '#FFE66D';
      case 'gaming': return '#95E1D3';
      default: return '#6c757d';
    }
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 9) return '#28a745';
    if (rating >= 7) return '#ffc107';
    return '#dc3545';
  };

  const handleItemPress = (item: Entertainment) => {
    console.log('Selected entertainment item:', item.title);
    // This demonstrates completing the tab navigation cycle
  };

  const handleBackToNews = () => {
    navigation.navigate('News');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Entertainment Hub</Text>
        <Text style={styles.headerSubtitle}>Discover amazing content for developers</Text>
        
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBackToNews}
        >
          <Text style={styles.backButtonText}>← Back to News</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <Text style={styles.filterTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {types.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                selectedType === type && styles.activeTypeButton,
                selectedType === type && { backgroundColor: getTypeColor(type) }
              ]}
              onPress={() => setSelectedType(type)}
            >
              <Text style={styles.typeIcon}>
                {type === 'all' ? '🎭' : getTypeIcon(type)}
              </Text>
              <Text style={[
                styles.typeText,
                selectedType === type && styles.activeTypeText
              ]}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.contentContainer}>
        {filteredData.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.itemCard,
              item.featured && styles.featuredCard
            ]}
            onPress={() => handleItemPress(item)}
          >
            {item.featured && (
              <View style={styles.featuredBadge}>
                <Text style={styles.featuredText}>⭐ Featured</Text>
              </View>
            )}

            <View style={styles.itemHeader}>
              <View style={[styles.typeIndicator, { backgroundColor: getTypeColor(item.type) }]}>
                <Text style={styles.typeIconLarge}>{getTypeIcon(item.type)}</Text>
              </View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text style={styles.itemYear}>{item.year}</Text>
              </View>
              <View style={[styles.ratingBadge, { backgroundColor: getRatingColor(item.rating) }]}>
                <Text style={styles.ratingText}>{item.rating}</Text>
              </View>
            </View>

            <Text style={styles.itemDescription}>{item.description}</Text>

            <View style={styles.genreContainer}>
              {item.genre.map((genre, index) => (
                <View key={index} style={styles.genreBadge}>
                  <Text style={styles.genreText}>{genre}</Text>
                </View>
              ))}
            </View>

            <View style={styles.itemFooter}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>
                  {item.type === 'music' ? '🎧 Listen' : 
                   item.type === 'gaming' ? '🎮 Play' : 
                   '▶️ Watch'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.wishlistButton}>
                <Text style={styles.wishlistText}>💾 Save</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.bottomInfo}>
        <Text style={styles.bottomText}>
          🎯 Navigation Demo: You've completed the Material Top Tab cycle!
        </Text>
        <Text style={styles.bottomSubtext}>
          News → Sports → Tech → Entertainment (Full Circle)
        </Text>
      </View>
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
    marginBottom: 12,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#007AFF',
    borderRadius: 6,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  filterContainer: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  activeTypeButton: {
    borderColor: 'transparent',
  },
  typeIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  typeText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  activeTypeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  contentContainer: {
    flex: 1,
    padding: 15,
  },
  itemCard: {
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
  featuredCard: {
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  featuredBadge: {
    position: 'absolute',
    top: -8,
    right: 12,
    backgroundColor: '#FFD700',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    zIndex: 1,
  },
  featuredText: {
    color: '#333',
    fontSize: 10,
    fontWeight: 'bold',
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeIndicator: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  typeIconLarge: {
    fontSize: 24,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  itemYear: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 2,
  },
  ratingBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  itemDescription: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
    marginBottom: 12,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    gap: 6,
  },
  genreBadge: {
    backgroundColor: '#e9ecef',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  genreText: {
    fontSize: 12,
    color: '#495057',
    fontWeight: '500',
  },
  itemFooter: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  wishlistButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#6c757d',
    borderRadius: 8,
    alignItems: 'center',
  },
  wishlistText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomInfo: {
    backgroundColor: '#e8f5e8',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#c3e6cb',
    alignItems: 'center',
  },
  bottomText: {
    fontSize: 14,
    color: '#155724',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  bottomSubtext: {
    fontSize: 12,
    color: '#155724',
    textAlign: 'center',
  },
});
