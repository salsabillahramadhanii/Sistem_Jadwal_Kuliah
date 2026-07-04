import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Card from '../../components/Card';
import { meetings, Meeting } from '../../data/meetings';

export default function PertemuanScreen() {
  const [search, setSearch] = useState('');

  const filteredMeetings = useMemo(() => {
    if (!search.trim()) return meetings;
    const keyword = search.trim().toLowerCase();
    return meetings.filter(
      (item) =>
        item.matkul.toLowerCase().includes(keyword) ||
        item.topik.toLowerCase().includes(keyword)
    );
  }, [search]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari mata kuliah atau topik..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filteredMeetings}
        // keyExtractor -> key unik per item pertemuan
        keyExtractor={(item: Meeting) => item.id}
        renderItem={({ item }: { item: Meeting }) => (
          <Card>
            <Text style={styles.matkulText}>
              {item.matkul} &mdash; Pertemuan {item.pertemuan}
            </Text>
            <Text style={styles.topikText}>{item.topik}</Text>
            <Text style={styles.tanggalText}>{item.tanggal}</Text>
          </Card>
        )}
        // ItemSeparatorComponent -> pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // ListHeaderComponent -> judul halaman di atas daftar
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderTitle}>
              Total {filteredMeetings.length} pertemuan
            </Text>
            <Text style={styles.listHeaderSubtitle}>Semester Genap 2025/2026</Text>
          </View>
        )}
        // ListEmptyComponent -> tampil jika data pertemuan kosong (misal hasil pencarian tidak ditemukan)
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Tidak ada pertemuan yang ditemukan.</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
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
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#1B1B1B',
  },
  listContent: {
    paddingBottom: 24,
  },
  listHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 4,
  },
  listHeaderTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1B',
  },
  listHeaderSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 16,
  },
  matkulText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1B1B',
    marginBottom: 2,
  },
  topikText: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 2,
  },
  tanggalText: {
    fontSize: 12,
    color: '#6B7280',
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});
