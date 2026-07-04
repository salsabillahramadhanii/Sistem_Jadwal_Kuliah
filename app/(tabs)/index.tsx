import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import Card from '../../components/Card';
import { courses } from '../../data/courses';

export default function RingkasanScreen() {
  const totalSks = courses.reduce((sum, c) => sum + c.sks, 0);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ringkasan Matkul</Text>
        <Text style={styles.headerSubtitle}>
          {courses.length} mata kuliah &middot; {totalSks} SKS
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        <Text style={styles.sectionLabel}>Daftar Mata Kuliah Semester 6</Text>

        {/* Rendering list menggunakan .map() pada array statis */}
        {courses.map((course) => (
          <Card key={course.id}>
            <Text style={styles.courseName}>{course.nama}</Text>
            <Text style={styles.courseMeta}>
              {course.kode} &middot; {course.sks} SKS &middot; Kelas {course.kelas}
            </Text>
            <Text style={styles.courseDosen}>{course.dosen}</Text>
          </Card>
        ))}
      </ScrollView>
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
  listContainer: {
    paddingBottom: 24,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    marginTop: 16,
    marginBottom: 4,
    marginHorizontal: 16,
    textTransform: 'uppercase',
  },
  courseName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B1B1B',
    marginBottom: 2,
  },
  courseMeta: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 2,
  },
  courseDosen: {
    fontSize: 12,
    color: '#6B7280',
  },
});
