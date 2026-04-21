import React, { useMemo } from 'react';
import { ScrollView, View, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppContext } from '../context/AppContext';
import { ROUTINES } from '../data/routines';
import { Card, Text, Button, ProgressBar, Avatar } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DashboardScreen = () => {
  const { streak, getCompletionRate, getTodaysCompletions, getWeeklyData } = useAppContext();
  const navigation = useNavigation<any>();

  const completionRate = getCompletionRate();
  const todaysCompletions = getTodaysCompletions();
  const weeklyData = getWeeklyData();

  // Pick 3 recommended routines for quick start (rotate daily)
  const recommendedRoutines = useMemo(() => {
    const shuffled = [...ROUTINES].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  }, []);

  const handleStartRoutine = (routineId: number) => {
    navigation.navigate('RoutineDetail', { routineId });
  };

  const maxWeeklyCount = Math.max(...weeklyData.map(d => d.count), 1);

  return (
    <SafeAreaView style={styles.container}>
    <ScrollView  contentContainerStyle={styles.scrollContent}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning, Strategic Thinker! 👋</Text>
        <View style={styles.streakContainer}>
          <Ionicons name="flame" size={28} color="#FF6B00" />
          <Text style={styles.streakText}>{streak}</Text>
          <Text style={styles.streakLabel}>day streak 🔥</Text>
        </View>
      </View>

      {/* Today's Progress Card */}
      <Card style={styles.progressCard}>
        <Card.Content>
        <Text variant="titleLarge">Today's Progress</Text>
          <View style={styles.progressRow}>
            <View style={styles.circleContainer}>
              <Text style={styles.progressText}>{completionRate}%</Text>
            </View>
            <View style={styles.progressInfo}>
              <Text variant='bodyMedium'>
                {todaysCompletions.length} of {ROUTINES.length} routines completed
              </Text>
              <ProgressBar
                progress={completionRate / 100}
                color="#4F46E5"
                style={styles.progressBar}
              />
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Simple Weekly Bar Chart */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Text variant='titleLarge'>This Week</Text>
          <View style={styles.barContainer}>
            {weeklyData.map((day, index) => (
              <View key={index} style={styles.barWrapper}>
                <View style={[styles.bar, { height: (day.count / maxWeeklyCount) * 120 }]} />
                <Text style={styles.barLabel}>{day.date}</Text>
                <Text style={styles.barValue}>{day.count}</Text>
              </View>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Quick Start Routines */}
      <View style={styles.sectionHeader}>
        <Text variant='titleLarge'>Quick Start Today</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Routines')}>
          <Text style={styles.seeAll}>See all →</Text>
        </TouchableOpacity>
      </View>

      {recommendedRoutines.map((routine) => (
        <Card key={routine.id} style={styles.routineCard}>
          <Card.Content>
            <View style={styles.routineHeader}>
              <View>
                <Text style={styles.routineCategory}>{routine.category}</Text>
                <Text style={styles.routineTitle}>{routine.title}</Text>
                <Text style={styles.routineDuration}>{routine.duration}</Text>
                </View>
              <Avatar.Text
                size={48}
                label={routine.id.toString()}
                style={{ backgroundColor: "#E0E7FF" }}
                color="#4F46E5"
              />
            </View>
            <Text variant='bodyMedium' numberOfLines={2} style={styles.routineDesc}>
              {routine.description}
            </Text>
            <Button
              mode="contained"
              onPress={() => handleStartRoutine(routine.id)}
              style={styles.startButton}
              buttonColor="#4F46E5"
            >
              Start Now ({routine.duration})
            </Button>
          </Card.Content>
        </Card>
      ))}

      {/* Motivational Footer */}
      <View style={styles.motivation}>
        <Text style={styles.motivationText}>
          “You are training your brain to outsmart any situation.”
        </Text>
        <Text style={styles.motivationSub}>— One routine at a time</Text>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FF' },
  scrollContent: { padding: 16, paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: { fontSize: 24, fontWeight: '700', color: '#1F2937' },
  streakContainer: { flexDirection: 'row', alignItems: 'center' },
  streakText: { fontSize: 28, fontWeight: '700', color: '#FF6B00', marginLeft: 4 },
  streakLabel: { fontSize: 14, color: '#FF6B00', marginLeft: 4 },
  progressCard: { marginBottom: 20, elevation: 4 },
  progressRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  circleContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  progressText: { fontSize: 28, fontWeight: '700', color: '#4F46E5' },
  progressInfo: { flex: 1 },
  progressBar: { height: 12, borderRadius: 6, marginTop: 8 },
  chartCard: { marginBottom: 24, elevation: 4 },
  barContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 160, paddingTop: 20 },
  barWrapper: { alignItems: 'center', width: 36 },
  bar: { width: 20, backgroundColor: '#4F46E5', borderRadius: 6, marginBottom: 6 },
  barLabel: { fontSize: 11, color: '#64748B' },
  barValue: { fontSize: 13, fontWeight: '700', color: '#1F2937' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAll: { color: '#4F46E5', fontWeight: '600' },
  routineCard: { marginBottom: 16, elevation: 3 },
  routineHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  routineCategory: { fontSize: 12, color: '#64748B', fontWeight: '600' },
  routineTitle: { fontSize: 18, fontWeight: '700', marginVertical: 4 },
  routineDuration: { fontSize: 13, color: '#64748B' },
  routineDesc: { marginVertical: 12, color: '#475569' },
  startButton: { marginTop: 8 },
  motivation: {
    marginTop: 20,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F1F5FF',
    borderRadius: 16,
  },
  motivationText: { fontSize: 16, fontStyle: 'italic', textAlign: 'center', color: '#334155' },
  motivationSub: { marginTop: 8, color: '#64748B', fontSize: 14 },
});

export default DashboardScreen;