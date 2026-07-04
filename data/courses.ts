export type Course = {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  kelas: string;
  dosen: string;
};

// Data statis (hardcode) daftar mata kuliah semester ini
export const courses: Course[] = [
  {
    id: '1',
    kode: 'STI2546168',
    nama: 'Big Data',
    sks: 3,
    kelas: 'D',
    dosen: 'Mulyanto, S.T., M.Cs., Ph.D',
  },
  {
    id: '2',
    kode: 'STI2545167',
    nama: 'Implementasi dan Pengujian Perangkat Lunak',
    sks: 3,
    kelas: 'C',
    dosen: 'Dr. Akmar Efendi, S.Kom., M.Kom',
  },
  {
    id: '3',
    kode: 'STI2540165',
    nama: 'Kerja Praktek',
    sks: 2,
    kelas: 'A',
    dosen: 'Team Teaching',
  },
  {
    id: '4',
    kode: 'STI2546141',
    nama: 'Pembelajaran Mesin',
    sks: 3,
    kelas: 'B',
    dosen: 'Ause Labellapansa, S.T., M.Cs., M.Kom',
  },
  {
    id: '5',
    kode: 'STI2546142',
    nama: 'Pemrograman Mobile',
    sks: 3,
    kelas: 'B',
    dosen: 'Panji Rachmat Setiawan, S.Kom., MMSI',
  },
  {
    id: '6',
    kode: 'STI2545250',
    nama: 'Pemrosesan Bahasa Alami',
    sks: 3,
    kelas: 'B',
    dosen: 'Prof. Dr. Arbi Haza Nasution, B.IT.(Hons), M.IT',
  },
  {
    id: '7',
    kode: 'STI2546143',
    nama: 'Switching Routing dan Jaringan Nirkabel',
    sks: 3,
    kelas: 'B',
    dosen: 'Yudhi Arta, S.T., M.Kom',
  },
];
