export type ScheduleItem = {
  id: string;
  matkul: string;
  ruang: string;
  jamMulai: string;
  jamSelesai: string;
};

export type ScheduleSection = {
  title: string;
  data: ScheduleItem[];
};

// Data statis (hardcode) jadwal kuliah mingguan, dikelompokkan per hari.
// Kerja Praktek tidak punya jadwal ruang/jam tetap sehingga tidak dimasukkan.
export const scheduleByDay: ScheduleSection[] = [
  {
    title: 'Senin',
    data: [
      {
        id: 'sen-1',
        matkul: 'Big Data',
        ruang: '3C.2.08',
        jamMulai: '08.45',
        jamSelesai: '11.15',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 'sel-1',
        matkul: 'Pemrograman Mobile',
        ruang: '3C.2.07',
        jamMulai: '13.00',
        jamSelesai: '15.30',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'rab-1',
        matkul: 'Pembelajaran Mesin',
        ruang: '3A.1.09',
        jamMulai: '08.45',
        jamSelesai: '11.15',
      },
      {
        id: 'rab-2',
        matkul: 'Pemrosesan Bahasa Alami',
        ruang: '3C.1.03',
        jamMulai: '10.30',
        jamSelesai: '13.00',
      },
      {
        id: 'rab-3',
        matkul: 'Switching Routing dan Jaringan Nirkabel',
        ruang: '3C.2.08',
        jamMulai: '13.00',
        jamSelesai: '15.30',
      },
    ],
  },
  {
    title: 'Jumat',
    data: [
      {
        id: 'jum-1',
        matkul: 'Implementasi dan Pengujian Perangkat Lunak',
        ruang: '3C.2.06',
        jamMulai: '08.45',
        jamSelesai: '11.15',
      },
    ],
  },
];
