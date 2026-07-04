import React from 'react';
import { View, Text, SectionList, StyleSheet, SafeAreaView } from 'react-native';
import Card from '../../components/Card';
import { scheduleByDay, ScheduleItem } from '../../data/schedule';

export default function JadwalScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Mingguan</Text>
        <Text style={styles.headerSubtitle}>Jadwal Kuliah Mingguan</Text>
      </View>

      <SectionList
        sections={scheduleByDay}
        keyExtractor={(item: ScheduleItem) => item.id}
        renderItem={({ item }: { item: ScheduleItem }) => (
          <Card>
            <Text style={styles.matkulText}>{item.matkul}</Text>
            <Text style={styles.detailText}>
              Ruang {item.ruang} &middot; {item.jamMulai} - {item.jamSelesai}
            </Text>
          </Card>
        )}
        // Header seksi wajib punya gaya berbeda agar nama hari terlihat jelas
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F5',
  },
  header: {
    backgroundColor: '#1B4332',
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#D8E9E0',
    fontSize: 13,
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 24,
  },
  sectionHeader: {
    backgroundColor: '#2D6A4F',
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 8,
  },
  sectionHeaderText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  matkulText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1B',
    marginBottom: 2,
  },
  detailText: {
    fontSize: 13,
    color: '#374151',
  },
});
