export type Meeting = {
  id: string;
  matkul: string;
  pertemuan: number;
  topik: string;
  tanggal: string;
};

// Data statis (hardcode) seluruh pertemuan dari semua mata kuliah.
export const meetings: Meeting[] = [
  // Big Data (Senin)
  { id: 'bd-1', matkul: 'Big Data', pertemuan: 1, topik: 'Perkenalan & Instalasi Hadoop', tanggal: '23 Feb 2026' },
  { id: 'bd-2', matkul: 'Big Data', pertemuan: 2, topik: 'HDFS: dfsadmin & Administrasi Cluster Hadoop', tanggal: '2 Mar 2026' },
  { id: 'bd-3', matkul: 'Big Data', pertemuan: 3, topik: 'Project Sederhana HDFS', tanggal: '9 Mar 2026' },

  // Pemrograman Mobile (Selasa)
  { id: 'pm-1', matkul: 'Pemrograman Mobile', pertemuan: 1, topik: 'Ekosistem Mobile', tanggal: '7 Apr 2026' },
  { id: 'pm-2', matkul: 'Pemrograman Mobile', pertemuan: 2, topik: 'Arsitektur Aplikasi Mobile dengan React Native', tanggal: '14 Apr 2026' },
  { id: 'pm-3', matkul: 'Pemrograman Mobile', pertemuan: 3, topik: 'User Interface Mobile dengan React Native', tanggal: '18 Mei 2026' },
  { id: 'pm-4', matkul: 'Pemrograman Mobile', pertemuan: 4, topik: 'Activity & Lifecycle dalam React Native', tanggal: '18 Mei 2026' },

  // Pembelajaran Mesin (Rabu)
  { id: 'ml-1', matkul: 'Pembelajaran Mesin', pertemuan: 1, topik: 'Paradigma & Machine Learning Workflow', tanggal: '17 Apr 2026' },
  { id: 'ml-2', matkul: 'Pembelajaran Mesin', pertemuan: 2, topik: 'Dimensionality Reduction', tanggal: '7 Mei 2026' },
  { id: 'ml-3', matkul: 'Pembelajaran Mesin', pertemuan: 3, topik: 'Supervised Learning: Regression', tanggal: '7 Mei 2026' },

  // Pemrosesan Bahasa Alami (Rabu)
  { id: 'nlp-1', matkul: 'Pemrosesan Bahasa Alami', pertemuan: 1, topik: 'Supervised Learning: Klasifikasi 1', tanggal: '4 Mar 2026' },
  { id: 'nlp-2', matkul: 'Pemrosesan Bahasa Alami', pertemuan: 2, topik: 'OpenClaw', tanggal: '31 Mar 2026' },
  { id: 'nlp-3', matkul: 'Pemrosesan Bahasa Alami', pertemuan: 3, topik: 'Qwen3 Fine Tuning', tanggal: '8 Apr 2026' },

  // Switching Routing dan Jaringan Nirkabel (Rabu)
  { id: 'srwe-1', matkul: 'Switching Routing dan Jaringan Nirkabel', pertemuan: 1, topik: 'Basic Device Configuration & Tugas 1 ', tanggal: '24 Feb 2026' },
  { id: 'srwe-2', matkul: 'Switching Routing dan Jaringan Nirkabel', pertemuan: 2, topik: 'Switching Concepts & Tugas 2', tanggal: '3 Mar 2026' },
  { id: 'srwe-3', matkul: 'Switching Routing dan Jaringan Nirkabel', pertemuan: 3, topik: 'VLANs', tanggal: '10 Mar 2026' },
  
  // Implementasi dan Pengujian Perangkat Lunak (Jumat)
  { id: 'ippl-1', matkul: 'Implementasi dan Pengujian Perangkat Lunak', pertemuan: 1, topik: 'Project Kelompok & Project Individu (Web/AI/IoT/Jaringan)', tanggal: '27 Feb - 26 Jun 2026' },

  // Kerja Praktek
  { id: 'kp-1', matkul: 'Kerja Praktek', pertemuan: 1, topik: 'Pelaksanaan Libur Semester Genap', tanggal: 'Semester Genap 2025/2026' },
];
