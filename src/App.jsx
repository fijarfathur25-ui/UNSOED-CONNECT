import React, { useState, useEffect } from "react";
import {
  Home,
  FileText,
  Calendar,
  User,
  Bell,
  Moon,
  Sun,
  CreditCard,
  QrCode,
  BookOpen,
  LogOut,
  ChevronRight,
  Award,
  AlertCircle,
  MapPin,
  Clock,
  Info,
  ChevronDown,
  Check,
  X,
} from "lucide-react";

const App = () => {
  // --- State Management ---
  const [activeTab, setActiveTab] = useState("home");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showKTM, setShowKTM] = useState(false);
  const [showUKT, setShowUKT] = useState(false);
  const [selectedSemester, setSelectedSemester] = useState(3);
  const [activeGradeDetail, setActiveGradeDetail] = useState(null);
  const [activeKRSDetail, setActiveKRSDetail] = useState(null);

  // --- Data Profil Mahasiswa ---
  const profile = {
    nama: "FIJAR MUHAMAD FATHUROHMAN",
    nim: "A1I024028",
    prodi: "S1 Proteksi Tanaman",
    fakultas: "Fakultas Pertanian",
    universitas: "Universitas Jenderal Soedirman",
    angkatan: "2024",
    dosenPA: "Dr. (Cand). Nur Kholida Wulansari, S.P., M.P.",
    status: "Aktif",
    pembiayaan: "KIP KULIAH (Bidikmisi/KIPK)",
    foto: "https://registrasi.unsoed.ac.id/infomhs/foto/A1I024028",
  };

  // --- Data Akademik & Nilai ---
  const academicData = {
    1: {
      label: "2024/2025 Ganjil",
      ips: 4.0,
      ipk: 4.0,
      status: "Selesai",
      courses: [
        {
          kode: "PNP241101",
          nama: "Ilmu Hama Tanaman",
          sks: 3,
          hm: "A",
          am: 4.0,
        },
        {
          kode: "PNA231101",
          nama: "Biologi Pertanian",
          sks: 3,
          hm: "A",
          am: 4.0,
        },
        {
          kode: "PNU231101",
          nama: "Pengantar Ilmu Pertanian",
          sks: 3,
          hm: "A",
          am: 4.0,
        },
        {
          kode: "PNA231103",
          nama: "Dasar Ilmu Tanah",
          sks: 3,
          hm: "A",
          am: 4.0,
        },
        {
          kode: "UNO1002",
          nama: "Pendidikan Agama Islam",
          sks: 2,
          hm: "A",
          am: 4.0,
        },
        { kode: "UNO1010", nama: "Bahasa Indonesia", sks: 2, hm: "A", am: 4.0 },
        { kode: "UNO1008", nama: "Jatidiri Unsoed", sks: 2, hm: "A", am: 4.0 },
        { kode: "UNO1001", nama: "Pancasila", sks: 2, hm: "A", am: 4.0 },
      ],
    },
    2: {
      label: "2024/2025 Genap",
      ips: 3.78,
      ipk: 3.89,
      status: "Selesai",
      courses: [
        {
          kode: "PNA231206",
          nama: "Statistika Pertanian",
          sks: 2,
          hm: "A",
          am: 4.0,
        },
        { kode: "UNO1007", nama: "Kewarganegaraan", sks: 2, hm: "A", am: 4.0 },
        { kode: "PNU231202", nama: "Bahasa Inggris", sks: 2, hm: "A", am: 4.0 },
        {
          kode: "PNA232204",
          nama: "Fisiologi Tumbuhan",
          sks: 2,
          hm: "A",
          am: 4.0,
        },
        {
          kode: "PNA231208",
          nama: "Genetika Tumbuhan",
          sks: 3,
          hm: "A",
          am: 4.0,
        },
        { kode: "PNA231209", nama: "Agronomi", sks: 3, hm: "AB", am: 3.5 },
        {
          kode: "PNA231207",
          nama: "Agroklimatologi",
          sks: 3,
          hm: "AB",
          am: 3.5,
        },
        {
          kode: "PNA231210",
          nama: "Mikrobiologi Pertanian",
          sks: 3,
          hm: "AB",
          am: 3.5,
        },
      ],
    },
    3: {
      label: "2025/2026 Ganjil",
      ips: 3.92, // Estimasi dengan masuknya nilai baru
      ipk: 3.9,
      status: "Aktif",
      courses: [
        {
          kode: "PNP241302",
          nama: "Ilmu Penyakit Tanaman",
          sks: 3,
          hm: "A",
          am: 4.0,
          jadwal: "Rabu, 10.40 - 12.25",
          ruang: "Gedung C-234",
        },
        {
          kode: "PNP242305",
          nama: "Patogen Tanaman",
          sks: 4,
          hm: "A",
          am: 4.0,
          jadwal: "Kamis, 13.50 - 16.40",
          ruang: "Gedung IAB M-505",
        },
        {
          kode: "PNP242303",
          nama: "Invertebrata dan Vertebrata Hama",
          sks: 4,
          hm: "A",
          am: 4.0,
          jadwal: "Jum'at, 13.00 - 15.40",
          ruang: "Gedung C-232",
        },
        {
          kode: "PNP241304",
          nama: "Ilmu & Teknik Pengendalian Gulma",
          sks: 3,
          hm: "*",
          am: 0,
          jadwal: "Kamis, 08.50 - 10.35",
          ruang: "Gedung B-211",
        },
        {
          kode: "PNS241301",
          nama: "Sosiologi Pertanian",
          sks: 3,
          hm: "*",
          am: 0,
          jadwal: "Selasa, 07.00 - 08.45",
          ruang: "Gedung C-234",
        },
        {
          kode: "PNA241301",
          nama: "Perancangan Percobaan",
          sks: 3,
          hm: "*",
          am: 0,
          jadwal: "Rabu, 13.00 - 15.40",
          ruang: "Gedung B-208",
        },
        {
          kode: "PNA241302",
          nama: "Kesuburan Tanah dan Pemupukan",
          sks: 3,
          hm: "*",
          am: 0,
          jadwal: "Jumat, 08.50 - 10.35",
          ruang: "Gedung C-234",
        },
      ],
    },
  };

  // --- Detail Komponen Nilai ---
  const gradeDetails = {
    "Biologi Pertanian": [
      { item: "Tugas Terstruktur", weight: "20%", score: 82.0 },
      { item: "Praktikum", weight: "30%", score: 75.6 },
      { item: "UTS", weight: "25%", score: 90.0 },
      { item: "UAS", weight: "25%", score: 75.0 },
    ],
    "Dasar Ilmu Tanah": [
      { item: "Tugas Terstruktur", weight: "20%", score: 82.5 },
      { item: "Praktikum", weight: "30%", score: 88.2 },
      { item: "UTS", weight: "25%", score: 82.0 },
      { item: "UAS", weight: "25%", score: 92.5 },
    ],
    "Ilmu Hama Tanaman": [
      { item: "Aktivitas Partisipatif", weight: "10%", score: 82.0 },
      { item: "Tugas Terstruktur", weight: "10%", score: 83.0 },
      { item: "Praktikum", weight: "30%", score: 83.0 },
      { item: "UTS", weight: "25%", score: 90.0 },
      { item: "UAS", weight: "25%", score: 95.0 },
    ],
    "Pengantar Ilmu Pertanian": [
      { item: "Aktivitas Partisipatif", weight: "5%", score: 80.0 },
      { item: "Kuis", weight: "5%", score: 80.0 },
      { item: "Hasil Proyek", weight: "50%", score: 80.0 },
      { item: "UTS", weight: "20%", score: 78.0 },
      { item: "UAS", weight: "20%", score: 85.8 },
    ],
    Pancasila: [
      { item: "Aktivitas Partisipatif", weight: "5%", score: 90.0 },
      { item: "Kuis", weight: "5%", score: 90.0 },
      { item: "Hasil Proyek", weight: "50%", score: 90.0 },
      { item: "UTS", weight: "20%", score: 82.0 },
      { item: "UAS", weight: "20%", score: 75.0 },
    ],
    "Pendidikan Agama Islam": [
      { item: "Aktivitas Partisipatif", weight: "25%", score: 84.0 },
      { item: "Diskusi", weight: "10%", score: 80.0 },
      { item: "Hasil Proyek", weight: "25%", score: 74.0 },
      { item: "UTS", weight: "20%", score: 80.0 },
      { item: "UAS", weight: "20%", score: 79.0 },
    ],
    "Jatidiri UNSOED": [
      { item: "Aktivitas Partisipatif", weight: "5%", score: 90.0 },
      { item: "Kuis", weight: "5%", score: 80.0 },
      { item: "Hasil Proyek", weight: "50%", score: 90.0 },
      { item: "UTS", weight: "20%", score: 75.0 },
      { item: "UAS", weight: "20%", score: 75.0 },
    ],
    "Bahasa Indonesia": [
      { item: "Tugas Terstruktur 1", weight: "20%", score: 80.0 },
      { item: "Tugas Terstruktur 2", weight: "20%", score: 84.0 },
      { item: "UTS", weight: "30%", score: 84.0 },
      { item: "UAS", weight: "30%", score: 82.0 },
    ],
    "Statistika Pertanian": [
      { item: "Tugas Terstruktur", weight: "30%", score: 80.0 },
      { item: "UTS", weight: "35%", score: 80.0 },
      { item: "UAS", weight: "35%", score: 83.0 },
    ],
    Agroklimatologi: [
      { item: "Tugas Terstruktur", weight: "20%", score: 80.0 },
      { item: "Praktikum", weight: "30%", score: 78.0 },
      { item: "UTS", weight: "25%", score: 71.0 },
      { item: "UAS", weight: "25%", score: 80.0 },
    ],
    "Genetika Tumbuhan": [
      { item: "Praktikum", weight: "30%", score: 78.18 },
      { item: "Case Method", weight: "20%", score: 82.0 },
      { item: "UTS", weight: "25%", score: 90.0 },
      { item: "UAS", weight: "25%", score: 83.0 },
    ],
    Agronomi: [
      { item: "Tugas Terstruktur", weight: "15%", score: 85.0 },
      { item: "Praktikum", weight: "35%", score: 81.0 },
      { item: "UTS", weight: "25%", score: 82.0 },
      { item: "UAS", weight: "25%", score: 73.0 },
    ],
    "Mikrobiologi Pertanian": [
      { item: "Kuis", weight: "10%", score: 76.88 },
      { item: "Praktikum", weight: "30%", score: 80.44 },
      { item: "Case Method", weight: "20%", score: 84.75 },
      { item: "UTS", weight: "20%", score: 62.0 },
      { item: "UAS", weight: "20%", score: 82.0 },
    ],
    "Fisiologi Tumbuhan": [
      { item: "Tugas Terstruktur", weight: "5%", score: 80.0 },
      { item: "Quiz", weight: "5%", score: 81.0 },
      { item: "Case Method", weight: "25%", score: 78.0 },
      { item: "Hasil Proyek", weight: "25%", score: 84.5 },
      { item: "UTS", weight: "20%", score: 87.0 },
      { item: "UAS", weight: "20%", score: 78.8 },
    ],
    "Bahasa Inggris": [
      { item: "Aktivitas Partisipatif", weight: "10%", score: 100.0 },
      { item: "Hasil Proyek", weight: "50%", score: 87.0 },
      { item: "UTS", weight: "20%", score: 87.0 },
      { item: "UAS", weight: "20%", score: 90.0 },
    ],
    Kewarganegaraan: [
      { item: "Aktivitas Partisipatif", weight: "10%", score: 80.0 },
      { item: "Case Method", weight: "50%", score: 83.75 },
      { item: "UTS", weight: "20%", score: 87.0 },
      { item: "UAS", weight: "20%", score: 88.0 },
    ],
    "Ilmu Penyakit Tanaman": [
      { item: "Aktivitas Partisipatif", weight: "10%", score: 80.0 },
      { item: "Case Method", weight: "20%", score: 80.0 },
      { item: "Praktikum", weight: "30%", score: 86.02 },
      { item: "UTS", weight: "20%", score: 90.0 },
      { item: "UAS", weight: "20%", score: 89.0 },
    ],
    "Patogen Tanaman": [
      { item: "Aktivitas Partisipatif", weight: "10%", score: 87.0 },
      { item: "Case Method", weight: "15%", score: 88.0 },
      { item: "Praktikum", weight: "25%", score: 83.26 },
      { item: "UTS", weight: "25%", score: 97.0 },
      { item: "UAS", weight: "25%", score: 89.0 },
    ],
    "Invertebrata dan Vertebrata Hama": [
      { item: "Aktivitas Partisipatif", weight: "5.00%", score: 88.0 },
      { item: "Quiz", weight: "5.00%", score: 85.0 },
      { item: "Tugas Terstruktur", weight: "20.00%", score: 80.0 },
      { item: "Praktikum", weight: "30.00%", score: 87.19 },
      { item: "UTS", weight: "20.00%", score: 82.0 },
      { item: "UAS", weight: "20.00%", score: 100.0 },
    ],
  };

  // --- Helper Functions ---
  const getFirstName = (fullName) => fullName.split(" ")[0];

  const calculateConversion = (score, weightStr) => {
    const weight = parseFloat(weightStr.replace("%", "")) / 100;
    return (score * weight).toFixed(2);
  };

  const calculateTotal = (components) => {
    return components
      .reduce((acc, curr) => {
        const weight = parseFloat(curr.weight.replace("%", "")) / 100;
        return acc + curr.score * weight;
      }, 0)
      .toFixed(2);
  };

  const handleKRSClick = () => {
    alert(
      "Pengisian KRS belum dibuka. Silakan hubungi Bapendik untuk informasi jadwal akademik."
    );
  };

  // --- Components ---
  const Modal = ({ title, children, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className={`w-full max-w-sm ${
          isDarkMode ? "bg-slate-900 border-slate-700" : "bg-white"
        } border rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200`}
      >
        <div
          className={`p-5 flex justify-between items-center border-b ${
            isDarkMode ? "border-slate-800" : "border-gray-100"
          }`}
        >
          <h3
            className={`font-bold text-lg ${
              isDarkMode ? "text-white" : "text-slate-800"
            }`}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X size={20} className="text-red-500" />
          </button>
        </div>
        <div className="p-5 max-h-[75vh] overflow-y-auto scrollbar-hide">
          {children}
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen ${
        isDarkMode
          ? "bg-slate-950 text-slate-100"
          : "bg-slate-50 text-slate-900"
      } font-sans pb-28`}
    >
      <div className="max-w-md mx-auto min-h-screen bg-inherit relative shadow-2xl">
        {/* Header */}
        <div
          className={`sticky top-0 z-40 px-6 py-4 flex justify-between items-center ${
            isDarkMode ? "bg-slate-950/80" : "bg-slate-50/80"
          } backdrop-blur-md`}
        >
          <div className="flex items-center gap-3">
            <img
              src="https://unsoed.ac.id/wp-content/uploads/2025/08/Logo-Resmi-Unsoed.png"
              onError={(e) => {
                // Fallback jika logo 2025 belum tersedia/error, kembali ke logo lama
                e.target.onerror = null;
                e.target.src =
                  "https://unsoed.ac.id/wp-content/uploads/2021/04/Logo-Unsoed-300x300.png";
              }}
              alt="Logo Unsoed"
              className="w-10 h-10 object-contain"
            />
            <div className="flex flex-col">
              <h1 className="text-lg font-bold leading-none">UNSOED</h1>
              <span className="text-xs font-medium text-slate-500 italic leading-none mt-0.5">
                Connect
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl transition-all ${
                isDarkMode
                  ? "bg-slate-800 text-yellow-400"
                  : "bg-white text-slate-600 shadow-sm"
              }`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="relative">
              <Bell size={20} className="text-slate-500" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-2">
          {/* HOME */}
          {activeTab === "home" && (
            <div className="space-y-6 animate-in slide-in-from-right duration-300">
              <div className="mt-2">
                <h2 className="text-2xl font-bold">
                  Halo, {getFirstName(profile.nama)}! 👋
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Lets start, stay connected!
                </p>
              </div>

              <div
                onClick={() => setShowKTM(true)}
                className="relative h-52 w-full rounded-3xl overflow-hidden cursor-pointer shadow-xl transition-transform active:scale-95 bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800"
              >
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-bold tracking-widest uppercase opacity-70">
                        Kartu Tanda Mahasiswa
                      </p>
                      <h3 className="text-lg font-bold">UNSOED CONNECT</h3>
                    </div>
                    <QrCode size={28} className="opacity-80" />
                  </div>
                  <div className="flex items-end gap-4">
                    <img
                      src={profile.foto}
                      className="w-16 h-16 rounded-2xl border-2 border-white/30 object-cover"
                      alt="Profile"
                    />
                    <div>
                      <p className="font-bold text-sm truncate w-40">
                        {profile.nama}
                      </p>
                      <p className="text-xs opacity-80">{profile.nim}</p>
                      <div className="mt-1 px-2 py-0.5 bg-yellow-400 text-slate-900 font-bold rounded-full text-[9px] inline-block">
                        AKTIF
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  {
                    id: "presensi",
                    icon: <QrCode />,
                    label: "Absensi",
                    color: "bg-orange-500",
                  },
                  {
                    id: "khs",
                    icon: <FileText />,
                    label: "Nilai",
                    color: "bg-blue-500",
                  },
                  {
                    id: "krs",
                    icon: <Calendar />,
                    label: "KRS",
                    color: "bg-purple-500",
                  },
                  {
                    id: "ukt",
                    icon: <Award />,
                    label: "KIP-K",
                    color: "bg-green-500",
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === "khs" || item.id === "krs")
                        setActiveTab(item.id);
                      if (item.id === "ukt") setShowUKT(true);
                    }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div
                      className={`${
                        item.color
                      } p-3 rounded-2xl text-white shadow-lg shadow-${
                        item.color.split("-")[1]
                      }-500/20`}
                    >
                      {React.cloneElement(item.icon, { size: 24 })}
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-tighter">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>

              <div
                className={`p-5 rounded-3xl border ${
                  isDarkMode
                    ? "bg-slate-900 border-slate-800"
                    : "bg-white border-slate-100 shadow-sm"
                } flex items-center justify-between`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium uppercase">
                      IP Kumulatif
                    </p>
                    <p className="text-xl font-black text-indigo-600 dark:text-indigo-400">
                      {academicData[3].ipk.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">
                    Semester
                  </p>
                  <p className="text-xs font-bold text-green-500">
                    Ganjil 2025/2026
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* KHS */}
          {activeTab === "khs" && (
            <div className="space-y-6 animate-in slide-in-from-right duration-300">
              <div className="mt-2">
                <h2 className="text-2xl font-bold">Kartu Hasil Studi</h2>
                <p className="text-sm text-slate-500">
                  Transkrip nilai per semester
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-600 p-4 rounded-3xl text-white shadow-lg">
                  <p className="text-[10px] font-bold opacity-70 uppercase">
                    IP Semester
                  </p>
                  <p className="text-2xl font-black">
                    {academicData[selectedSemester].ips.toFixed(2)}
                  </p>
                </div>
                <div className="bg-indigo-600 p-4 rounded-3xl text-white shadow-lg">
                  <p className="text-[10px] font-bold opacity-70 uppercase">
                    Total SKS
                  </p>
                  <p className="text-2xl font-black">
                    {academicData[selectedSemester].courses.reduce(
                      (acc, c) => acc + c.sks,
                      0
                    )}
                  </p>
                </div>
              </div>

              <div className="flex bg-slate-200 dark:bg-slate-800 p-1 rounded-2xl overflow-x-auto no-scrollbar">
                {[1, 2, 3].map((sem) => (
                  <button
                    key={sem}
                    onClick={() => setSelectedSemester(sem)}
                    className={`flex-1 min-w-[80px] py-2 rounded-xl text-xs font-bold transition-all ${
                      selectedSemester === sem
                        ? isDarkMode
                          ? "bg-slate-700 text-white"
                          : "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500"
                    }`}
                  >
                    Smt {sem}
                  </button>
                ))}
              </div>

              <div
                className={`rounded-3xl border overflow-hidden ${
                  isDarkMode
                    ? "bg-slate-900 border-slate-800"
                    : "bg-white border-slate-100"
                }`}
              >
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {academicData[selectedSemester].courses.map((course, idx) => (
                    <div
                      key={idx}
                      onClick={() =>
                        gradeDetails[course.nama] &&
                        setActiveGradeDetail(course)
                      }
                      className={`p-4 flex items-center justify-between active:bg-slate-50 dark:active:bg-slate-800 transition-colors ${
                        gradeDetails[course.nama] ? "cursor-pointer" : ""
                      }`}
                    >
                      <div className="flex-1 min-w-0 pr-4">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                          {course.kode}
                        </p>
                        <h4 className="text-sm font-bold truncate text-slate-800 dark:text-slate-200">
                          {course.nama}
                        </h4>
                        <p className="text-[10px] text-slate-500 font-medium">
                          {course.sks} SKS
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-black ${
                            course.hm === "A"
                              ? "bg-green-50 text-green-600"
                              : course.hm === "*"
                              ? "bg-slate-100 text-slate-400"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          {course.hm === "*" ? "-" : course.hm}
                        </div>
                        {gradeDetails[course.nama] && (
                          <ChevronRight size={16} className="text-slate-300" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* KRS */}
          {activeTab === "krs" && (
            <div className="space-y-6 animate-in slide-in-from-right duration-300">
              <div className="mt-2">
                <h2 className="text-2xl font-bold">Rencana Studi</h2>
                <p className="text-sm text-slate-500">
                  Mata kuliah yang sedang ditempuh
                </p>
              </div>

              <button
                onClick={handleKRSClick}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-4 rounded-3xl font-bold shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                Isi KRS Semester Depan
              </button>

              <div className="space-y-4">
                <h3 className="font-bold px-1 text-slate-500 text-xs uppercase tracking-widest">
                  Riwayat Studi
                </h3>
                {[3, 2, 1].map((sem) => (
                  <div
                    key={sem}
                    onClick={() => setActiveKRSDetail(academicData[sem])}
                    className={`p-5 rounded-3xl border transition-all active:scale-98 cursor-pointer ${
                      isDarkMode
                        ? "bg-slate-900 border-slate-800"
                        : "bg-white border-slate-100 shadow-sm"
                    } flex items-center justify-between`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                          sem === 3
                            ? "bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                            : "bg-slate-100 text-slate-400 dark:bg-slate-800"
                        }`}
                      >
                        <FileText size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-bold">Semester {sem}</p>
                        <p className="text-[10px] text-slate-500 uppercase font-medium">
                          {academicData[sem].label}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">
                        {academicData[sem].courses.reduce(
                          (acc, curr) => acc + curr.sks,
                          0
                        )}{" "}
                        SKS
                      </span>
                      <ChevronRight size={18} className="text-slate-300" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-in slide-in-from-right duration-300">
              <div className="flex flex-col items-center py-8">
                <img
                  src={profile.foto}
                  className="w-28 h-28 rounded-full border-4 border-white dark:border-slate-800 shadow-2xl object-cover"
                  alt="Profile"
                />
                <h2 className="mt-4 text-xl font-bold">{profile.nama}</h2>
                <p className="text-sm text-slate-500">{profile.nim}</p>
                <div className="mt-3 px-4 py-1 bg-green-500 text-white rounded-full text-[10px] font-black uppercase tracking-tighter">
                  Status: {profile.status}
                </div>
              </div>

              <div
                className={`rounded-3xl border ${
                  isDarkMode
                    ? "bg-slate-900 border-slate-800"
                    : "bg-white border-slate-100 shadow-sm"
                }`}
              >
                <div className="p-4 divide-y divide-slate-50 dark:divide-slate-800">
                  {[
                    { label: "Fakultas", value: profile.fakultas },
                    { label: "Prodi", value: profile.prodi },
                    { label: "Angkatan", value: profile.angkatan },
                    { label: "Dosen PA", value: profile.dosenPA },
                    { label: "Pembiayaan", value: profile.pembiayaan },
                  ].map((item, idx) => (
                    <div key={idx} className="py-3 flex flex-col">
                      <span className="text-[9px] font-bold text-slate-400 uppercase">
                        {item.label}
                      </span>
                      <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full py-4 text-red-500 font-bold bg-red-50 dark:bg-red-900/10 rounded-3xl transition-all active:scale-95 flex items-center justify-center gap-2 mb-10">
                <LogOut size={20} />
                Keluar Sistem
              </button>
            </div>
          )}
        </div>

        {/* Navigation Bar */}
        <div className="fixed bottom-6 left-0 right-0 px-6 z-40 pointer-events-none">
          <div
            className={`pointer-events-auto mx-auto max-w-sm p-2 rounded-3xl border ${
              isDarkMode
                ? "bg-slate-900/90 border-slate-800"
                : "bg-white/90 border-slate-200 shadow-2xl"
            } backdrop-blur-xl flex justify-between`}
          >
            {[
              { id: "home", icon: <Home />, label: "Home" },
              { id: "khs", icon: <FileText />, label: "Nilai" },
              { id: "krs", icon: <Calendar />, label: "KRS" },
              { id: "profile", icon: <User />, label: "Profil" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center w-14 h-14 rounded-2xl transition-all ${
                  activeTab === tab.id
                    ? isDarkMode
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "bg-slate-900 text-white shadow-lg"
                    : "text-slate-400"
                }`}
              >
                {React.cloneElement(tab.icon, { size: 20 })}
                <span className="text-[8px] font-bold mt-1 uppercase tracking-tighter">
                  {tab.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* MODALS */}

        {/* Grade Detail Modal */}
        {activeGradeDetail && (
          <Modal
            title="Detail Transparansi Nilai"
            onClose={() => setActiveGradeDetail(null)}
          >
            <div className="space-y-5">
              <div className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                <h4 className="text-base font-black text-blue-600 dark:text-blue-400 leading-tight">
                  {activeGradeDetail.nama}
                </h4>
                <div className="flex justify-center items-center gap-2 mt-2">
                  <span className="text-[10px] bg-white dark:bg-slate-700 px-2 py-0.5 rounded-full font-bold shadow-sm">
                    {activeGradeDetail.kode}
                  </span>
                  <span className="text-[10px] bg-white dark:bg-slate-700 px-2 py-0.5 rounded-full font-bold shadow-sm">
                    {activeGradeDetail.sks} SKS
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-12 gap-2 text-[9px] font-bold text-slate-400 uppercase px-2">
                  <div className="col-span-5">Komponen</div>
                  <div className="col-span-2 text-center">Bobot</div>
                  <div className="col-span-2 text-center">Nilai</div>
                  <div className="col-span-3 text-right">Konversi</div>
                </div>

                <div className="space-y-2">
                  {gradeDetails[activeGradeDetail.nama].map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 gap-2 items-center p-2 rounded-xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-50 dark:border-slate-800"
                    >
                      <div className="col-span-5 text-[10px] font-bold text-slate-700 dark:text-slate-300 truncate">
                        {item.item}
                      </div>
                      <div className="col-span-2 text-center text-[10px] font-medium text-slate-500">
                        {item.weight}
                      </div>
                      <div className="col-span-2 text-center text-[11px] font-black text-slate-800 dark:text-slate-100">
                        {item.score.toFixed(1)}
                      </div>
                      <div className="col-span-3 text-right text-[11px] font-black text-blue-600 dark:text-blue-400">
                        {calculateConversion(item.score, item.weight)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`mt-6 p-4 rounded-3xl border-2 border-indigo-500/20 bg-indigo-50 dark:bg-indigo-900/10 flex justify-between items-center`}
              >
                <div>
                  <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                    Nilai Akumulasi
                  </p>
                  <p className="text-2xl font-black text-slate-900 dark:text-white">
                    {calculateTotal(gradeDetails[activeGradeDetail.nama])}
                  </p>
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    Indeks
                  </p>
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-xl font-black shadow-lg shadow-indigo-600/30">
                    {activeGradeDetail.hm}
                  </div>
                </div>
              </div>
            </div>
          </Modal>
        )}

        {/* UKT / KIP-K Modal */}
        {showUKT && (
          <Modal title="Detail Beasiswa" onClose={() => setShowUKT(false)}>
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-green-600 to-green-500 rounded-3xl text-white shadow-xl shadow-green-500/20">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <Award size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest">
                    Status Pembiayaan
                  </p>
                  <p className="text-lg font-black tracking-tight">
                    KIP KULIAH MERDEKA
                  </p>
                </div>
              </div>

              <div
                className={`p-5 rounded-3xl border-2 border-dashed ${
                  isDarkMode
                    ? "border-slate-800 bg-slate-800/40"
                    : "border-slate-100 bg-slate-50"
                } flex flex-col items-center text-center`}
              >
                <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-2">
                  <Check size={20} />
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">
                  Status Pembayaran UKT
                </p>
                <p className="text-xl font-black text-green-600">
                  DIBIAYAI NEGARA
                </p>
                <p className="text-[10px] text-slate-500 mt-2">
                  Masa aktif s/d Semester 8 (Lulus Tepat Waktu)
                </p>
              </div>

              <div
                className={`p-5 rounded-3xl border ${
                  isDarkMode
                    ? "border-indigo-900 bg-indigo-950/20"
                    : "border-indigo-100 bg-indigo-50"
                }`}
              >
                <h5 className="text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase flex items-center gap-2 mb-4">
                  <AlertCircle size={14} /> Kewajiban Penerima
                </h5>
                <ul className="space-y-3">
                  {[
                    "Mempertahankan IPK minimal 3.00",
                    "Tidak menikah selama masa studi",
                    "Wajib lapor monitoring evaluasi (Monev)",
                    "Menyelesaikan studi maksimal 8 semester",
                  ].map((text, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 text-[10px] font-bold text-slate-600 dark:text-slate-400"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1"></div>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Modal>
        )}

        {/* KTM Modal */}
        {showKTM && (
          <Modal title="ID Card Mahasiswa" onClose={() => setShowKTM(false)}>
            <div className="flex flex-col items-center text-center">
              <div className="w-40 h-40 bg-white p-3 rounded-3xl shadow-lg mb-6 flex items-center justify-center">
                <QrCode size={130} />
              </div>
              <h4 className="text-lg font-black">{profile.nama}</h4>
              <p className="text-slate-500 font-bold mb-6">{profile.nim}</p>
              <div className="w-full grid grid-cols-2 gap-3 mb-6">
                <div
                  className={`p-3 rounded-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-slate-50"
                  }`}
                >
                  <p className="text-[8px] text-slate-400 font-black uppercase">
                    Fakultas
                  </p>
                  <p className="text-[10px] font-bold truncate">PERTANIAN</p>
                </div>
                <div
                  className={`p-3 rounded-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-slate-50"
                  }`}
                >
                  <p className="text-[8px] text-slate-400 font-black uppercase">
                    Angkatan
                  </p>
                  <p className="text-[10px] font-bold">2024</p>
                </div>
              </div>
              <div className="text-[10px] text-slate-400 font-medium leading-relaxed italic border-t border-slate-100 dark:border-slate-800 pt-4 w-full">
                Tunjukkan QR Code ini kepada petugas atau pindai pada mesin
                absensi untuk verifikasi identitas di lingkungan Universitas
                Jenderal Soedirman.
              </div>
            </div>
          </Modal>
        )}

        {/* KRS Detail Modal */}
        {activeKRSDetail && (
          <Modal
            title="Detail Rencana Studi"
            onClose={() => setActiveKRSDetail(null)}
          >
            <div className="space-y-4">
              <p className="text-xs font-bold text-slate-400 uppercase px-1">
                {activeKRSDetail.label}
              </p>
              {activeKRSDetail.courses.map((course, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-3xl border ${
                    isDarkMode
                      ? "bg-slate-800/50 border-slate-700"
                      : "bg-slate-50 border-slate-200 shadow-sm"
                  } flex flex-col gap-2 transition-transform active:scale-95`}
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-black text-slate-800 dark:text-white leading-tight flex-1 pr-4">
                      {course.nama}
                    </h4>
                    <span className="text-[10px] font-black text-blue-500 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-lg">
                      {course.sks} SKS
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold">
                      <Clock size={12} className="text-indigo-500" />
                      {course.jadwal || "Waktu Belum Rilis"}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold">
                      <MapPin size={12} className="text-red-500" />
                      {course.ruang || "TBA"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};

export default App;
