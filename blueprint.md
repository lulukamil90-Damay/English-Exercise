BLUEPRINT APLIKASI LATIHAN SOAL BAHASA INGGRIS (FASE E & F)
1. 🎯 Tujuan Aplikasi

Aplikasi ini dirancang untuk:

Melatih kompetensi Bahasa Inggris siswa Fase E (kelas X) dan Fase F (kelas XI–XII)
Menyediakan soal berbasis:
Reading
Writing
Listening
Grammar & Vocabulary
Mendukung pembelajaran mandiri dan evaluasi formatif
2. 👥 Target Pengguna
Siswa SMK/SMA (Fase E & F)
Guru Bahasa Inggris
(Opsional) Orang tua untuk monitoring
3. 🧩 Fitur Utama
A. Untuk Siswa
🔐 Login/Register
📚 Pilih fase (E / F)
📝 Latihan soal per topik:
Descriptive Text
Narrative Text
Analytical Exposition
Procedure Text
Report Text
⏱️ Mode latihan:
Practice (tanpa batas waktu)
Test (berwaktu)
📊 Hasil & skor otomatis
🔁 Review jawaban + pembahasan
🏆 Progress tracking
B. Untuk Guru
➕ Input soal (MCQ, Essay, True/False)
🗂️ Kategori soal (fase, topik, level)
📈 Analisis hasil siswa
👥 Manajemen kelas
C. Fitur Tambahan
🔊 Audio untuk listening
🎯 Level kesulitan (easy, medium, hard)
🧠 Bank soal adaptif (opsional AI)
4. 🏗️ Struktur Konten (Kurikulum)
Fase E
Greeting & Introduction
Descriptive Text
Recount Text
Simple Present & Past Tense
Asking & Giving Opinion
Fase F
Analytical Exposition
Hortatory Exposition
Report Text
Passive Voice
Complex Sentences
5. 🧱 Arsitektur Sistem
Frontend
Web / Mobile (React / Flutter)
UI sederhana & ramah siswa
Backend
Node.js / Laravel / Firebase
API untuk:
Soal
User
Skor
Database
MySQL / NoSQL
Tabel utama:
Users
Questions
Answers
Scores
6. 🗄️ Struktur Database (Sederhana)
Users
- id
- name
- role (student/teacher)
- email
- password

Questions
- id
- phase (E/F)
- type (MCQ/Essay)
- question_text
- options
- correct_answer
- explanation

Scores
- id
- user_id
- score
- date
7. 🎨 UI/UX Flow
Login
Pilih fase
Pilih materi
Kerjakan soal
Lihat hasil
Review pembahasan
8. 📊 Sistem Penilaian
Pilihan ganda: otomatis
Essay: semi-manual / AI-assisted
Feedback langsung:
Benar / Salah
Penjelasan
9. 🚀 Roadmap Pengembangan
Tahap 1
Login
Latihan soal sederhana
Skor otomatis
Tahap 2
Dashboard guru
Bank soal
Tahap 3
AI rekomendasi soal
Gamifikasi
⚡ MVP (MINIMUM VIABLE PRODUCT)
🎯 Fokus Utama

Versi awal yang bisa langsung digunakan siswa.

✅ Fitur MVP
1. User
Login sederhana (tanpa verifikasi rumit)
2. Soal
2 jenis soal:
Multiple Choice
True/False
2 topik:
Descriptive Text (Fase E)
Analytical Exposition (Fase F)
3. Fungsi Utama
Kerjakan soal
Submit jawaban
Lihat skor
🧩 Struktur Sederhana MVP
Halaman
Login
Home (pilih fase)
Quiz
Result
🗄️ Database MVP
Users
Questions
Scores