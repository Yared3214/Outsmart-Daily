import React, { useState, useMemo } from 'react';
import { FlatList, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Searchbar, Card, Title, Paragraph, Chip, Button, Avatar } from 'react-native-paper';
import { ROUTINES, Routine } from '../data/routines';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const RoutinesScreen = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter routines by search
  const filteredRoutines = useMemo(() => {
    if (!searchQuery.trim()) return ROUTINES;
    const query = searchQuery.toLowerCase();
    return ROUTINES.filter(
      (routine) =>
        routine.title.toLowerCase().includes(query) ||
        routine.description.toLowerCase().includes(query) ||
        routine.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleStartRoutine = (routineId: number) => {
    navigation.navigate('RoutineDetail', { routineId });
  };

  const renderRoutine = ({ item }: { item: Routine }) => (
    <Card style={styles.card} onPress={() => handleStartRoutine(item.id)}>
      <Card.Content>
        <View style={styles.headerRow}>
          <View style={styles.info}>
            <Chip mode="outlined" style={styles.categoryChip}>
              {item.category}
            </Chip>
            <Title style={styles.title}>{item.title}</Title>
            <Paragraph style={styles.duration}>{item.duration}</Paragraph>
          </View>
          <Avatar.Text
            size={52}
            label={item.id.toString()}
            color="#4F46E5"
            style={styles.avatar}
          />
        </View>

        <Paragraph numberOfLines={2} style={styles.description}>
          {item.description}
        </Paragraph>

        <View style={styles.footer}>
          <Button
            mode="contained"
            onPress={() => handleStartRoutine(item.id)}
            buttonColor="#4F46E5"
            icon="play"
            style={styles.startBtn}
          >
            Start Routine
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Bar */}
      <Searchbar
        placeholder="Search routines... (e.g. premortem, first principles)"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
        icon="magnify"
      />

      {/* Results count */}
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredRoutines.length} routines • {ROUTINES.length} total
        </Text>
      </View>

      {/* List */}
      <FlatList
        data={filteredRoutines}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderRoutine}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color="#94A3B8" />
            <Text style={styles.emptyText}>No routines found</Text>
            <Text style={styles.emptySub}>Try different keywords</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FF',
  },
  searchBar: {
    margin: 16,
    borderRadius: 12,
    elevation: 2,
  },
  resultsHeader: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  resultsText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  card: {
    marginBottom: 16,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  info: {
    flex: 1,
    paddingRight: 12,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    marginBottom: 6,
    backgroundColor: '#F1F5FF',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 24,
  },
  duration: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  avatar: {
    marginTop: 4,
    backgroundColor: "#E0E7FF",
  },
  description: {
    marginTop: 12,
    marginBottom: 16,
    color: '#475569',
    lineHeight: 20,
  },
  footer: {
    marginTop: 4,
  },
  startBtn: {
    borderRadius: 8,
  },
  empty: {
    alignItems: 'center',
    marginTop: 80,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: '600',
    color: '#64748B',
  },
  emptySub: {
    marginTop: 4,
    color: '#94A3B8',
  },
});

export default RoutinesScreen;