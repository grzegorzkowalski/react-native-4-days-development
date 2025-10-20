import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { TabDemoParamList } from '../types/navigation';

type ProfileTabRouteProp = RouteProp<TabDemoParamList, 'Profile'>;
type ProfileTabNavigationProp = BottomTabNavigationProp<TabDemoParamList, 'Profile'>;

interface UserStats {
  posts: number;
  followers: number;
  following: number;
}

interface UserProfile {
  id: string;
  name: string;
  username: string;
  bio: string;
  location: string;
  website: string;
  joinDate: string;
  stats: UserStats;
  verified: boolean;
}

const currentUser: UserProfile = {
  id: 'current-user',
  name: 'John Doe',
  username: 'johndoe',
  bio: 'React Native Developer • TypeScript enthusiast • Building amazing mobile apps',
  location: 'San Francisco, CA',
  website: 'https://johndoe.dev',
  joinDate: 'January 2020',
  stats: {
    posts: 142,
    followers: 1247,
    following: 381,
  },
  verified: true,
};

export default function ProfileTabScreen() {
  const route = useRoute<ProfileTabRouteProp>();
  const navigation = useNavigation<ProfileTabNavigationProp>();
  
  const { userId } = route.params || {};
  const [user] = React.useState(currentUser); // In real app, fetch based on userId

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: userId ? `@${user.username}` : 'Profile',
      headerRight: () => (
        <TouchableOpacity
          onPress={() => Alert.alert('Settings', 'Profile settings menu')}
          style={styles.headerButton}
        >
          <Text style={styles.headerButtonText}>⚙️</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, user.username, userId]);

  const handleStatPress = (statType: string, count: number) => {
    Alert.alert(
      statType.charAt(0).toUpperCase() + statType.slice(1),
      `${count} ${statType}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'View', onPress: () => console.log(`View ${statType}`) },
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'This would open the profile editing screen');
  };

  const handleShare = () => {
    Alert.alert('Share Profile', `Share @${user.username}'s profile`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
          {user.verified && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedIcon}>✓</Text>
            </View>
          )}
        </View>
        
        <View style={styles.profileInfo}>
          <Text style={styles.displayName}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <TouchableOpacity
          style={styles.statItem}
          onPress={() => handleStatPress('posts', user.stats.posts)}
        >
          <Text style={styles.statNumber}>{user.stats.posts}</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.statItem}
          onPress={() => handleStatPress('followers', user.stats.followers)}
        >
          <Text style={styles.statNumber}>{user.stats.followers.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.statItem}
          onPress={() => handleStatPress('following', user.stats.following)}
        >
          <Text style={styles.statNumber}>{user.stats.following}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </TouchableOpacity>
      </View>

      {/* Bio Section */}
      <View style={styles.bioSection}>
        <Text style={styles.bio}>{user.bio}</Text>
        
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📍</Text>
            <Text style={styles.detailText}>{user.location}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>🌐</Text>
            <Text style={[styles.detailText, styles.linkText]}>{user.website}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailIcon}>📅</Text>
            <Text style={styles.detailText}>Joined {user.joinDate}</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.primaryAction]}
          onPress={handleEditProfile}
        >
          <Text style={styles.actionButtonText}>Edit Profile</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.actionButton, styles.secondaryAction]}
          onPress={handleShare}
        >
          <Text style={[styles.actionButtonText, styles.secondaryActionText]}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Activity */}
      <View style={styles.activitySection}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        
        <View style={styles.activityItem}>
          <Text style={styles.activityIcon}>📝</Text>
          <View style={styles.activityContent}>
            <Text style={styles.activityText}>Published a new post</Text>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>
        </View>
        
        <View style={styles.activityItem}>
          <Text style={styles.activityIcon}>❤️</Text>
          <View style={styles.activityContent}>
            <Text style={styles.activityText}>Liked 5 posts</Text>
            <Text style={styles.activityTime}>1 day ago</Text>
          </View>
        </View>
        
        <View style={styles.activityItem}>
          <Text style={styles.activityIcon}>👥</Text>
          <View style={styles.activityContent}>
            <Text style={styles.activityText}>Started following 3 users</Text>
            <Text style={styles.activityTime}>2 days ago</Text>
          </View>
        </View>
      </View>

      {/* Navigation Demo */}
      <View style={styles.demoSection}>
        <Text style={styles.sectionTitle}>Navigation Demo</Text>
        <Text style={styles.demoDescription}>
          This profile demonstrates tab navigation with parameter passing,
          dynamic header options, and state management.
        </Text>
        
        <TouchableOpacity
          style={styles.demoButton}
          onPress={() => navigation.navigate('Search', { query: user.username })}
        >
          <Text style={styles.demoButtonText}>Search for @{user.username}</Text>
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
  profileHeader: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#28a745',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  verifiedIcon: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  profileInfo: {
    alignItems: 'center',
  },
  displayName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  username: {
    fontSize: 16,
    color: '#6c757d',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },
  bioSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 10,
  },
  bio: {
    fontSize: 16,
    color: '#2c3e50',
    lineHeight: 24,
    marginBottom: 16,
  },
  detailsContainer: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    fontSize: 16,
    marginRight: 8,
    width: 20,
  },
  detailText: {
    fontSize: 14,
    color: '#495057',
    flex: 1,
  },
  linkText: {
    color: '#007AFF',
  },
  actionsContainer: {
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
  primaryAction: {
    backgroundColor: '#007AFF',
  },
  secondaryAction: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  secondaryActionText: {
    color: '#495057',
  },
  activitySection: {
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
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  activityIcon: {
    fontSize: 20,
    marginRight: 12,
    width: 24,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '500',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#6c757d',
  },
  demoSection: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  demoDescription: {
    fontSize: 14,
    color: '#495057',
    lineHeight: 20,
    marginBottom: 16,
  },
  demoButton: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
    alignItems: 'center',
  },
  demoButtonText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  headerButton: {
    marginRight: 15,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  headerButtonText: {
    fontSize: 18,
  },
});
