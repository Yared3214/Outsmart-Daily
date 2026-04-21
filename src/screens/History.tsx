import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { Card, Text, Chip, Divider, List, Avatar } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';
import { ROUTINES } from '../data/routines';
import { format, isToday, isYesterday, parseISO } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const HistoryScreen = () => {
  const { logs } = useAppContext();

  const formatDateHeader = (dateStr: string) => {
    const date = parseISO(dateStr);
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'EEEE, MMMM d, yyyy');
  };

  // Group logs by date (newest first)
  const groupedLogs = React.useMemo(() => {
    const groups: { [date: string]: any[] } = {};

    logs
      .filter((log) => log.completed)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .forEach((log) => {
        const dateKey = log.date;
        if (!groups[dateKey]) groups[dateKey] = [];
        groups[dateKey].push(log);
      });

    return Object.entries(groups).map(([date, entries]) => ({
      date,
      formattedDate: formatDateHeader(date),
      entries,
      count: entries.length,
    }));
  }, [logs]);

  const getRoutineTitle = (routineId: number) => {
    const routine = ROUTINES.find((r) => r.id === routineId);
    return routine ? routine.title : `Routine #${routineId}`;
  };

  const renderDay = ({ item }: { item: any }) => (
    <Card style={styles.dayCard} key={item.date}>
      <Card.Content>
        <View style={styles.dayHeader}>
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>{item.formattedDate}</Text>
          </View>
          <Chip icon="check-circle" mode="outlined" style={styles.countChip}>
            {item.count} completed
          </Chip>
        </View>

        <Divider style={styles.divider} />

        {item.entries.map((entry: any, index: number) => (
          <View key={entry.id} style={styles.entryRow}>
            <Avatar.Text
              size={32}
              label={entry.routineId.toString()}
              style={{ backgroundColor: "#E0E7FF" }}
              color="#4F46E5"
            />
            <View style={styles.entryInfo}>
              <Text variant='bodyMedium' style={styles.routineName}>
                {getRoutineTitle(entry.routineId)}
              </Text>
              {entry.notes && (
                <Text variant='bodyMedium' style={styles.notesText} numberOfLines={2}>
                  “{entry.notes}”
                </Text>
              )}
            </View>
            <Ionicons name="checkmark-circle" size={22} color="#10B981" />
          </View>
        ))}
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={groupedLogs}
        keyExtractor={(item) => item.date}
        renderItem={renderDay}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text variant='titleLarge' style={styles.screenTitle}>Your Progress History</Text>
            <Text variant='bodyMedium' style={styles.subtitle}>
              Every routine you’ve completed • Total: {logs.filter(l => l.completed).length} sessions
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="time-outline" size={64} color="#94A3B8" />
            <Text variant='titleLarge' style={styles.emptyTitle}>No history yet</Text>
            <Text variant='bodyMedium' style={styles.emptySubtitle}>
              Complete your first routine today and it will appear here.
            </Text>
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
    listContent: {
      padding: 16,
      paddingBottom: 100,
    },
    header: {
      marginBottom: 20,
    },
    screenTitle: {
      fontSize: 28,
      fontWeight: '700',
    },
    subtitle: {
      color: '#64748B',
      marginTop: 4,
    },
    dayCard: {
      marginBottom: 20,
      elevation: 3,
    },
    dayHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    dateContainer: {
      flex: 1,
    },
    dateText: {
      fontSize: 18,
      fontWeight: '700',
      color: '#1F2937',
    },
    countChip: {
      backgroundColor: '#F1F5FF',
    },
    divider: {
      marginVertical: 12,
    },
    entryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#F1F5FF',
    },
    entryInfo: {
      flex: 1,
      marginLeft: 12,
    },
    routineName: {
      fontSize: 16,
      fontWeight: '600',
      color: '#1F2937',
    },
    notesText: {
      fontSize: 14,
      color: '#64748B',
      fontStyle: 'italic',
      marginTop: 4,
    },
    emptyState: {
      alignItems: 'center',
      marginTop: 120,
    },
    emptyTitle: {
      marginTop: 16,
      color: '#64748B',
    },
    emptySubtitle: {
      textAlign: 'center',
      marginTop: 8,
      color: '#94A3B8',
      maxWidth: 240,
    },
  });
  
  export default HistoryScreen;