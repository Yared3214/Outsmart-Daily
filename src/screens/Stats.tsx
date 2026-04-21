import React, { useMemo } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Card, Text, Avatar, ProgressBar, Divider } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';
import { ROUTINES } from '../data/routines';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { SafeAreaView } from 'react-native-safe-area-context';

const StatsScreen = () => {
  const {
    streak,
    getTotalCompletions,
    getCompletionRate,
    getWeeklyData,
    logs,
  } = useAppContext();

  const totalCompleted = getTotalCompletions();
  const todayRate = getCompletionRate();

  // Category breakdown
  const categoryBreakdown = useMemo(() => {
    const counts: { [key: string]: number } = {};
    logs
      .filter((log) => log.completed)
      .forEach((log) => {
        const routine = ROUTINES.find((r) => r.id === log.routineId);
        if (routine) {
          counts[routine.category] = (counts[routine.category] || 0) + 1;
        }
      });

    return Object.entries(counts).map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / Math.max(totalCompleted, 1)) * 100),
    }));
  }, [logs, totalCompleted]);

  const weeklyData = getWeeklyData();
  const maxWeekly = Math.max(...weeklyData.map(d => d.count), 1);

  return (
    <SafeAreaView style={styles.container} >
    <ScrollView contentContainerStyle={styles.content}>
      {/* Hero Streak */}
      <Card style={styles.streakCard}>
        <Card.Content>
          <View style={styles.streakHeader}>
            <Ionicons name="flame" size={48} color="#FF6B00" />
            <View>
              <Text style={styles.streakNumber}>{streak}</Text>
              <Text style={styles.streakLabel}>DAY STREAK 🔥</Text>
            </View>
          </View>
          <Text variant='bodyMedium' style={styles.streakSub}>
            You're on fire! Keep the momentum going.
          </Text>
        </Card.Content>
      </Card>

      {/* Key Metrics */}
      <View style={styles.metricsRow}>
        <Card style={[styles.metricCard, { flex: 1, marginRight: 8 }]}>
          <Card.Content style={styles.metricContent}>
            <Text variant='titleLarge' style={styles.metricNumber}>{totalCompleted}</Text>
            <Text variant='bodyMedium' style={styles.metricLabel}>Total Routines Completed</Text>
          </Card.Content>
        </Card>

        <Card style={[styles.metricCard, { flex: 1, marginLeft: 8 }]}>
          <Card.Content style={styles.metricContent}>
            <Text variant='titleLarge' style={styles.metricNumber}>{todayRate}%</Text>
            <Text variant='bodyMedium' style={styles.metricLabel}>Today's Completion</Text>
            <ProgressBar
              progress={todayRate / 100}
              color="#4F46E5"
              style={styles.smallProgress}
            />
          </Card.Content>
        </Card>
      </View>

      {/* Simple Weekly Bars */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Text variant='titleLarge'>This Week's Activity</Text>
          <View style={styles.barContainer}>
            {weeklyData.map((day, index) => (
              <View key={index} style={styles.barWrapper}>
                <View style={[styles.bar, { height: (day.count / maxWeekly) * 130 }]} />
                <Text style={styles.barLabel}>{day.date}</Text>
                <Text style={styles.barValue}>{day.count}</Text>
              </View>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Category Breakdown */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text variant='titleLarge' style={{ marginBottom: 16 }}>Routines by Category</Text>

          {categoryBreakdown.length > 0 ? (
            categoryBreakdown.map((cat, index) => (
                <View key={index} style={styles.categoryRow}>
                  <View style={styles.categoryLeft}>
                    <Avatar.Text
                      size={32}
                      label={cat.name.substring(0, 1)}
                      style={{ backgroundColor: "#E0E7FF" }}
                      color="#4F46E5"
                    />
                    <Text variant='bodyMedium' style={styles.categoryName}>{cat.name}</Text>
                  </View>
                  <View style={styles.categoryRight}>
                    <Text style={styles.categoryCount}>{cat.count}</Text>
                    <Text style={styles.categoryPercent}>{cat.percent}%</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text variant='bodyMedium' style={styles.emptyText}>
                Complete some routines to see category insights
              </Text>
            )}
          </Card.Content>
        </Card>
  
        {/* Insights */}
        <Card style={styles.insightCard}>
          <Card.Content>
            <Text variant='titleLarge'>📈 Your Strategic Growth</Text>
            <Divider style={{ marginVertical: 16 }} />
            <View style={styles.insightRow}>
              <Ionicons name="trending-up" size={24} color="#10B981" />
              <Text variant='bodyMedium' style={styles.insightText}>
                You've trained your brain on{' '}
                <Text style={{ fontWeight: '700' }}>
                  {Math.round(totalCompleted / Math.max(ROUTINES.length, 1))} full cycles
                </Text>{' '}
                of critical thinking.
              </Text>
            </View>
            {streak >= 7 && (
              <View style={styles.insightRow}>
                <Ionicons name="trophy" size={24} color="#F59E0B" />
                <Text variant='bodyMedium' style={styles.insightText}>
                  You're in the top tier of strategic thinkers — keep it up!
                </Text>
              </View>
            )}
          </Card.Content>
        </Card>
  
        <Text variant='bodyMedium' style={styles.footer}>
          Outsmart Daily • Built to rewire your brain one routine at a time
        </Text>
      </ScrollView>
      </SafeAreaView>
    );
  };
  
  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8F9FF' },
    content: { padding: 16, paddingBottom: 100 },
    streakCard: { marginBottom: 20, elevation: 6, backgroundColor: '#FFFBEB' },
    streakHeader: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    streakNumber: { fontSize: 48, fontWeight: '700', color: '#FF6B00' },
    streakLabel: { fontSize: 18, fontWeight: '600', color: '#FF6B00' },
    streakSub: { marginTop: 8, fontSize: 15, color: '#B45309' },
    metricsRow: { flexDirection: 'row', marginBottom: 20 },
    metricCard: { elevation: 3 },
    metricContent: { alignItems: 'center' },
    metricNumber: { fontSize: 42, fontWeight: '700', color: '#4F46E5' },
    metricLabel: { textAlign: 'center', marginTop: 4 },
    smallProgress: { height: 8, marginTop: 12, width: '100%', borderRadius: 999 },
    chartCard: { marginBottom: 20, elevation: 3 },
    barContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 170, paddingTop: 20 },
    barWrapper: { alignItems: 'center', width: 36 },
    bar: { width: 22, backgroundColor: '#4F46E5', borderRadius: 8, marginBottom: 6 },
    barLabel: { fontSize: 11, color: '#64748B' },
    barValue: { fontSize: 14, fontWeight: '700' },
    sectionCard: { marginBottom: 20, elevation: 3 },
    categoryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: '#F1F5FF',
    },
    categoryLeft: { flexDirection: 'row', alignItems: 'center' },
    categoryName: { marginLeft: 12, fontWeight: '600' },
    categoryRight: { alignItems: 'flex-end' },
    categoryCount: { fontSize: 18, fontWeight: '700' },
    categoryPercent: { fontSize: 13, color: '#64748B' },
    insightCard: { marginBottom: 20, elevation: 3 },
    insightRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
    insightText: { flex: 1, lineHeight: 22 },
    emptyText: { textAlign: 'center', color: '#64748B', padding: 20 },
    footer: {
      textAlign: 'center',
      color: '#94A3B8',
      fontSize: 13,
      marginTop: 20,
    },
  });
  
  export default StatsScreen;