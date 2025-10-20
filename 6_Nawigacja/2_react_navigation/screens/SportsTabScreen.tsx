import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs';
import type { TopTabDemoParamList } from '../types/navigation';

type SportsTabRouteProp = RouteProp<TopTabDemoParamList, 'Sports'>;
type SportsTabNavigationProp = MaterialTopTabNavigationProp<TopTabDemoParamList, 'Sports'>;

const { width } = Dimensions.get('window');

interface SportsEvent {
  id: string;
  sport: string;
  teams: string;
  score?: string;
  time: string;
  status: 'live' | 'upcoming' | 'finished';
  league: string;
}

const sportsData: SportsEvent[] = [
  {
    id: '1',
    sport: '⚽ Football',
    teams: 'Barcelona vs Real Madrid',
    score: '2-1',
    time: '90+3\'',
    status: 'live',
    league: 'La Liga',
  },
  {
    id: '2',
    sport: '🏀 Basketball',
    teams: 'Lakers vs Warriors',
    score: '108-112',
    time: 'Final',
    status: 'finished',
    league: 'NBA',
  },
  {
    id: '3',
    sport: '🎾 Tennis',
    teams: 'Djokovic vs Nadal',
    time: '15:30',
    status: 'upcoming',
    league: 'French Open',
  },
  {
    id: '4',
    sport: '🏈 American Football',
    teams: 'Chiefs vs Bills',
    score: '21-14',
    time: 'Q3 08:45',
    status: 'live',
    league: 'NFL',
  },
];

export default function SportsTabScreen() {
  const route = useRoute<SportsTabRouteProp>();
  const navigation = useNavigation<SportsTabNavigationProp>();
  
  const { category } = route.params || {};
  const [selectedFilter, setSelectedFilter] = React.useState('all');

  React.useLayoutEffect(() => {
    if (category) {
      console.log('Navigated from category:', category);
    }
  }, [category]);

  const filters = ['all', 'live', 'upcoming', 'finished'];
  
  const filteredEvents = selectedFilter === 'all' 
    ? sportsData 
    : sportsData.filter(event => event.status === selectedFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return '#FF4444';
      case 'upcoming': return '#007AFF';
      case 'finished': return '#6c757d';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'live': return 'LIVE';
      case 'upcoming': return 'UPCOMING';
      case 'finished': return 'FINISHED';
      default: return status.toUpperCase();
    }
  };

  const handleEventPress = (event: SportsEvent) => {
    // Navigate to Tech tab with filter parameter
    navigation.navigate('Tech', { filter: 'trending' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Sports Events</Text>
        {category && (
          <Text style={styles.categoryInfo}>From category: {category}</Text>
        )}
      </View>

      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.activeFilterButton
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter && styles.activeFilterText
              ]}>
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.eventsList}>
        {filteredEvents.map((event) => (
          <TouchableOpacity
            key={event.id}
            style={styles.eventCard}
            onPress={() => handleEventPress(event)}
          >
            <View style={styles.eventHeader}>
              <Text style={styles.sportIcon}>{event.sport}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(event.status) }]}>
                <Text style={styles.statusText}>{getStatusText(event.status)}</Text>
              </View>
            </View>

            <Text style={styles.teamsText}>{event.teams}</Text>
            <Text style={styles.leagueText}>{event.league}</Text>

            <View style={styles.eventFooter}>
              <Text style={styles.timeText}>{event.time}</Text>
              {event.score && (
                <Text style={styles.scoreText}>{event.score}</Text>
              )}
            </View>

            {event.status === 'live' && (
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>Live Updates</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.actionBar}>
        <TouchableOpacity 
          style={styles.refreshButton}
          onPress={() => console.log('Refreshing sports data...')}
        >
          <Text style={styles.refreshText}>🔄 Refresh Scores</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.notificationsButton}
          onPress={() => console.log('Setting up notifications...')}
        >
          <Text style={styles.notificationsText}>🔔 Notifications</Text>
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
  },
  categoryInfo: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
    fontStyle: 'italic',
  },
  filterContainer: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  activeFilterButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  eventsList: {
    flex: 1,
    padding: 15,
  },
  eventCard: {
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
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sportIcon: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  teamsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  leagueText: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 12,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  scoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f1f3f4',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF4444',
    marginRight: 6,
  },
  liveText: {
    fontSize: 12,
    color: '#FF4444',
    fontWeight: '600',
  },
  actionBar: {
    backgroundColor: '#fff',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
    flexDirection: 'row',
    gap: 10,
  },
  refreshButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  refreshText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  notificationsButton: {
    flex: 1,
    backgroundColor: '#6c757d',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  notificationsText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
