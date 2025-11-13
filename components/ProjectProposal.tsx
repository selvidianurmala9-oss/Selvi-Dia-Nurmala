import React, { useState } from 'react';

interface ProposalData {
  projectTitle: string;
  background: string;
  dataSource: string;
  dataSize: string;
  dataFormat: string;
  questions: string[];
  etlPlan: string;
  analysisPlan: string;
  visualizationPlan: string;
  teamMembers: { name: string; role: string }[];
}

const ProjectProposal: React.FC = () => {
  const [proposal, setProposal] = useState<ProposalData>({
    projectTitle: '',
    background: '',
    dataSource: '',
    dataSize: '',
    dataFormat: '',
    questions: ['', '', ''],
    etlPlan: '',
    analysisPlan: '',
    visualizationPlan: '',
    teamMembers: [{ name: '', role: '' }],
  });

  const updateQuestion = (index: number, value: string) => {
    const newQuestions = [...proposal.questions];
    newQuestions[index] = value;
    setProposal({ ...proposal, questions: newQuestions });
  };

  const addQuestion = () => {
    setProposal({ ...proposal, questions: [...proposal.questions, ''] });
  };

  const removeQuestion = (index: number) => {
    const newQuestions = proposal.questions.filter((_, i) => i !== index);
    setProposal({ ...proposal, questions: newQuestions });
  };

  const updateTeamMember = (index: number, field: 'name' | 'role', value: string) => {
    const newMembers = [...proposal.teamMembers];
    newMembers[index][field] = value;
    setProposal({ ...proposal, teamMembers: newMembers });
  };

  const addTeamMember = () => {
    setProposal({ ...proposal, teamMembers: [...proposal.teamMembers, { name: '', role: '' }] });
  };

  const removeTeamMember = (index: number) => {
    const newMembers = proposal.teamMembers.filter((_, i) => i !== index);
    setProposal({ ...proposal, teamMembers: newMembers });
  };

  const exportProposal = () => {
    const proposalText = `
# PROPOSAL PROYEK ANALISIS DATA TERDISTRIBUSI

## 1. Judul Proyek & Latar Belakang

### Judul Proyek
${proposal.projectTitle}

### Latar Belakang
${proposal.background}

## 2. Sumber Data

### Dataset
${proposal.dataSource}

### Ukuran Data
${proposal.dataSize}

### Format Data
${proposal.dataFormat}

## 3. Pertanyaan Analisis

${proposal.questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}

## 4. Rencana Alur Kerja

### Fase 1: ETL (Extract, Transform, Load)
${proposal.etlPlan}

### Fase 2: Analisis
${proposal.analysisPlan}

### Fase 3: Visualisasi
${proposal.visualizationPlan}

## 5. Pembagian Tugas

${proposal.teamMembers.map((member, i) => `${i + 1}. ${member.name} - ${member.role}`).join('\n')}

---
Dibuat dengan Modul Praktikum Pemrosesan Data Terdistribusi
    `.trim();

    const blob = new Blob([proposalText], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'proposal-proyek.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Checklist Proposal Proyek
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Gunakan formulir ini untuk menyusun proposal proyek analisis data terdistribusi Anda.
        </p>
      </div>

      {/* Section 1: Judul & Latar Belakang */}
      <section className="mb-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          1. Judul Proyek & Latar Belakang
        </h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Judul Proyek
          </label>
          <input
            type="text"
            value={proposal.projectTitle}
            onChange={(e) => setProposal({ ...proposal, projectTitle: e.target.value })}
            placeholder="Contoh: Analisis Pola Keterlambatan Penerbangan di AS Tahun 2008"
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Latar Belakang (Mengapa masalah ini penting?)
          </label>
          <textarea
            value={proposal.background}
            onChange={(e) => setProposal({ ...proposal, background: e.target.value })}
            placeholder="Jelaskan mengapa masalah ini penting atau menarik untuk dianalisis..."
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
      </section>

      {/* Section 2: Sumber Data */}
      <section className="mb-8 p-6 bg-green-50 dark:bg-green-900/20 rounded-lg border-l-4 border-green-500">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          2. Sumber Data
        </h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Dataset (Sertakan link jika ada)
          </label>
          <input
            type="text"
            value={proposal.dataSource}
            onChange={(e) => setProposal({ ...proposal, dataSource: e.target.value })}
            placeholder="Contoh: https://www.kaggle.com/datasets/..."
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Ukuran Data
            </label>
            <input
              type="text"
              value={proposal.dataSize}
              onChange={(e) => setProposal({ ...proposal, dataSize: e.target.value })}
              placeholder="Contoh: ~500 MB"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Format Data
            </label>
            <input
              type="text"
              value={proposal.dataFormat}
              onChange={(e) => setProposal({ ...proposal, dataFormat: e.target.value })}
              placeholder="Contoh: CSV, JSON, Parquet"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
            />
          </div>
        </div>
      </section>

      {/* Section 3: Pertanyaan Analisis */}
      <section className="mb-8 p-6 bg-purple-50 dark:bg-purple-900/20 rounded-lg border-l-4 border-purple-500">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          3. Pertanyaan Analisis (Minimal 3)
        </h2>
        
        {proposal.questions.map((question, index) => (
          <div key={index} className="mb-4 flex gap-2">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Pertanyaan {index + 1}
              </label>
              <input
                type="text"
                value={question}
                onChange={(e) => updateQuestion(index, e.target.value)}
                placeholder={`Contoh: Maskapai mana yang memiliki rata-rata keterlambatan terburuk?`}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            {proposal.questions.length > 3 && (
              <button
                onClick={() => removeQuestion(index)}
                className="mt-7 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Hapus
              </button>
            )}
          </div>
        ))}
        
        <button
          onClick={addQuestion}
          className="mt-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
        >
          + Tambah Pertanyaan
        </button>
      </section>

      {/* Section 4: Rencana Alur Kerja */}
      <section className="mb-8 p-6 bg-orange-50 dark:bg-orange-900/20 rounded-lg border-l-4 border-orange-500">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          4. Rencana Alur Kerja (Sesuai Peta Konsep)
        </h2>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Fase 1: ETL (Extract, Transform, Load)
          </label>
          <textarea
            value={proposal.etlPlan}
            onChange={(e) => setProposal({ ...proposal, etlPlan: e.target.value })}
            placeholder="Operasi pembersihan apa yang perlu dilakukan? (misal: menghapus kolom yang tidak perlu, mengisi nilai NaN)"
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Fase 2: Analisis (Operasi Dask/Spark)
          </label>
          <textarea
            value={proposal.analysisPlan}
            onChange={(e) => setProposal({ ...proposal, analysisPlan: e.target.value })}
            placeholder="Operasi apa yang akan digunakan? Identifikasi mana yang memicu shuffle! (misal: groupby('UniqueCarrier').ArrDelay.mean())"
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Fase 3: Visualisasi
          </label>
          <textarea
            value={proposal.visualizationPlan}
            onChange={(e) => setProposal({ ...proposal, visualizationPlan: e.target.value })}
            placeholder="Grafik apa yang akan dibuat? (misal: Bar chart untuk rata-rata keterlambatan per maskapai)"
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
      </section>

      {/* Section 5: Pembagian Tugas */}
      <section className="mb-8 p-6 bg-pink-50 dark:bg-pink-900/20 rounded-lg border-l-4 border-pink-500">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          5. Pembagian Tugas
        </h2>
        
        {proposal.teamMembers.map((member, index) => (
          <div key={index} className="mb-4 flex gap-2">
            <div className="flex-1 grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nama Anggota {index + 1}
                </label>
                <input
                  type="text"
                  value={member.name}
                  onChange={(e) => updateTeamMember(index, 'name', e.target.value)}
                  placeholder="Nama lengkap"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pink-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tanggung Jawab
                </label>
                <input
                  type="text"
                  value={member.role}
                  onChange={(e) => updateTeamMember(index, 'role', e.target.value)}
                  placeholder="Contoh: ETL, Analisis, Visualisasi"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-pink-500 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>
            {proposal.teamMembers.length > 1 && (
              <button
                onClick={() => removeTeamMember(index)}
                className="mt-7 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Hapus
              </button>
            )}
          </div>
        ))}
        
        <button
          onClick={addTeamMember}
          className="mt-2 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
        >
          + Tambah Anggota Tim
        </button>
      </section>

      {/* Example Workflow */}
      <section className="mb-8 p-6 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-300 dark:border-gray-600">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          📚 Contoh Alur Kerja Singkat (Studi Kasus: Analisis Data Taksi)
        </h2>
        
        <div className="space-y-3 text-gray-700 dark:text-gray-300">
          <p><strong>Tujuan:</strong> Menemukan 5 lokasi penjemputan (pickup location) paling populer.</p>
          
          <div className="pl-4 border-l-2 border-gray-300 dark:border-gray-600">
            <p className="mb-2"><strong>Langkah 1 (ETL):</strong> Baca dataset taksi (format Parquet) menggunakan <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">dd.read_parquet()</code>. Pastikan tipe data kolom lokasi sudah benar.</p>
            
            <p className="mb-2"><strong>Langkah 2 (Analisis):</strong> Buat "rencana" untuk menghitung frekuensi setiap lokasi: <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">rencana = ddf['pickup_location_id'].value_counts()</code>. Operasi <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">value_counts()</code> ini melibatkan groupBy dan count, jadi ini adalah operasi shuffle.</p>
            
            <p className="mb-2"><strong>Langkah 3 (Finalisasi):</strong> Eksekusi rencana dan ambil 5 teratas: <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">top_5 = rencana.compute().head(5)</code>. Hasil top_5 adalah objek Pandas yang kecil.</p>
            
            <p><strong>Langkah 4 (Visualisasi):</strong> Buat bar chart dari top_5 menggunakan Matplotlib untuk menunjukkan 5 lokasi terpopuler. Selesai!</p>
          </div>
        </div>
      </section>

      {/* Export Button */}
      <div className="flex justify-center">
        <button
          onClick={exportProposal}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
        >
          📥 Export Proposal (Markdown)
        </button>
      </div>
    </div>
  );
};

export default ProjectProposal;
