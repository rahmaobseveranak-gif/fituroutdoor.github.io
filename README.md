# Damping Student Experience — One Global Journey

Satu pengalaman permainan petualangan global (**Story → Game → Real World → Discovery → Reflection**) untuk seluruh siswa dan seluruh kegiatan Damping (termasuk **Damping Outdoor** dan **Damping Season**).

Proyek ini terpisah sepenuhnya dari **Damping Student Global** (`damping-student-journey` di `localhost:5176`).

## Menjalankan Secara Lokal

```powershell
cd C:\Users\User\Downloads\founder-skill-main\founder-skill-main\damping-student-experience
npm install
npm run dev
```

Buka di browser:
- **http://localhost:5177/**

## Fitur Utama
- **One Global Journey (`src/components/OneJourneyView.tsx`)**:
  1. `registered` — Sapaan personal, jadwal, lokasi, kalimat pemantik, dan tombol `Mulai Persiapan`.
  2. `preparing` — Checklist perlengkapan berikon (**Wajib** vs **Opsional**), 1 pertanyaan rasa penasaran, dan tombol `AKU SIAP!`.
  3. `ready` — Pengingat keberangkatan dengan hitung mundur aktual menuju jadwal berkumpul.
  4. `in_progress` — Story pembuka, ilustrasi 2D (`src/components/SceneIllustration.tsx`), zona tantangan nyata bertahap, opsi dengan konsekuensi aman & coba lagi, petunjuk bertingkat **Level 0–3**, pengulangan temuan lintas zona, dan **Save Point** otomatis.
  5. `reflection` — Unggah foto temuan (opsional), temuan paling menarik, 3 pertanyaan refleksi singkat, dan 1 aksi nyata sepulang kegiatan.
  6. `completed` — Apresiasi eksplorasi anak dan ringkasan jejak Save Point.
- **Multi-Student & Multi-Enrollment (`src/services/progressStore.ts`, `src/components/ProgramHubView.tsx`)**:
  - Progres tersimpan per `(studentId, enrollmentId)` di `localStorage`.
  - Siap menerima data pendaftaran dari sistem Damping melalui kontrak `DampingRegistrationApiContract` di `src/services/registrationAdapter.ts`.
