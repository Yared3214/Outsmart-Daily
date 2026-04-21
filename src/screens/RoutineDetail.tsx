import React, { useState, useMemo } from 'react';
import { ScrollView, View, StyleSheet, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Card, Text, Button, TextInput, Divider, Chip, List } from 'react-native-paper';
import { ROUTINES, Routine } from '../data/routines';
import { useAppContext } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { format, startOfToday } from 'date-fns';

const RoutineDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { markRoutineDone, logs } = useAppContext();

  const routineId = (route.params as any).routineId as number;
  const routine = ROUTINES.find((r) => r.id === routineId) as Routine;

  const today = format(startOfToday(), 'yyyy-MM-dd');
  

  // Check if already completed today
  const todayLog = useMemo(() => 
    logs.find((log) => log.routineId === routineId && log.date === today),
    [logs, routineId, today]
  );

  const [notes, setNotes] = useState(todayLog?.notes || '');
  const [isLoading, setIsLoading] = useState(false);

  if (!routine) {
    return (
      <View style={styles.center}>
        <Text variant='bodyMedium'>Routine not found</Text>
      </View>
    );
  }

  const isDoneToday = !!todayLog;

  const handleMarkDone = async () => {
    setIsLoading(true);
    try {
      await markRoutineDone(routine.id, notes.trim() || undefined);
      Alert.alert('✅ Done!', `${routine.title} marked complete for today. Great work!`, [
        { text: 'Keep Going', onPress: () => navigation.goBack() },
      ]);
    } catch (e) {
      Alert.alert('Error', 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header Card */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.headerRow}>
            <Chip mode="outlined" style={styles.categoryChip}>
              {routine.category}
            </Chip>
            <Chip icon="clock-outline" mode="outlined">
              {routine.duration}
            </Chip>
          </View>

          <Text variant='titleLarge' style={styles.title}>{routine.title}</Text>
          <Text variant='bodyMedium' style={styles.description}>{routine.description}</Text>

          {isDoneToday && (
            <View style={styles.doneBadge}>
              <Ionicons name="checkmark-circle" size={24} color="#10B981" />
              <Text variant='bodyMedium' style={styles.doneText}>Completed Today ✓</Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Why It Helps */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text variant='titleLarge' style={styles.sectionTitle}>Why This Builds Strategic Intelligence</Text>
          <Text variant='bodyMedium' style={styles.whyText}>{routine.whyItHelps}</Text>
        </Card.Content>
      </Card>

      {/* Step-by-Step Guide */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text variant='titleLarge' style={styles.sectionTitle}>Step-by-Step Routine</Text>
          {routine.steps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text variant='bodyMedium' style={styles.stepNumText}>{index + 1}</Text>
              </View>
              <Text variant='bodyMedium' style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Notes */}
      <Card style={styles.sectionCard}>
        <Card.Content>
          <Text variant='titleLarge' style={styles.sectionTitle}>Quick Reflection (Optional)</Text>
          <TextInput
            mode="outlined"
            placeholder="What did you notice? Any insights or assumptions you questioned?"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
            style={styles.notesInput}
          />
        </Card.Content>
      </Card>
      {/* Action Button */}
      <Button
        mode={isDoneToday ? 'outlined' : 'contained'}
        onPress={handleMarkDone}
        loading={isLoading}
        disabled={isDoneToday}
        buttonColor="#4F46E5"
        style={styles.markButton}
        icon={isDoneToday ? 'check-circle' : 'flag-checkered'}
        contentStyle={styles.buttonContent}
        labelStyle={{ fontSize: 18, fontWeight: '700' }}
      >
        {isDoneToday
          ? 'Already Completed Today'
          : 'Mark as Done Today'}
      </Button>

      <Text variant='bodyMedium' style={styles.footerNote}>
        Completing this trains your brain to outsmart any situation.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FF' },
  content: { padding: 16, paddingBottom: 40 },
  headerCard: { marginBottom: 16, elevation: 4 },
  headerRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  categoryChip: { backgroundColor: '#F1F5FF' },
  title: { fontSize: 26, fontWeight: '700', marginVertical: 8 },
  description: { fontSize: 16, lineHeight: 24, color: '#475569' },
  doneBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  doneText: { marginLeft: 8, color: '#10B981', fontWeight: '600' },
  sectionCard: { marginBottom: 16, elevation: 3 },
  sectionTitle: { fontSize: 18, marginBottom: 12 },
  whyText: { fontSize: 15.5, lineHeight: 23, color: '#334155' },
  stepRow: { flexDirection: 'row', marginBottom: 16, paddingLeft: 4 },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  stepText: { flex: 1, fontSize: 15.5, lineHeight: 23, color: '#1E2937' },
  notesInput: { backgroundColor: '#fff', marginTop: 8 },
  markButton: { marginTop: 24, borderRadius: 12, height: 58 },
  buttonContent: { height: 58 },
  footerNote: { textAlign: 'center', marginTop: 24, color: '#64748B', fontStyle: 'italic' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

export default RoutineDetailScreen;