import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { AlertCircle, CheckCircle2, Clock, FileText } from 'lucide-react';

interface RulesPageProps {
  onStartExam: () => void;
}

export function RulesPage({ onStartExam }: RulesPageProps) {
  const rules = [
    "Waktu ujian akan berjalan mundur secara otomatis segera setelah Anda klik tombol 'Mulai Ujian'",
    "Ujian akan otomatis berakhir (auto-submit) ketika waktu habis",
    "Anda dapat menandai soal sebagai 'Ragu-ragu' untuk ditinjau kembali",
    "Setiap soal hanya dapat dijawab satu kali, tetapi Anda dapat mengubah jawaban sebelum submit",
    "Pastikan koneksi internet Anda stabil selama ujian berlangsung",
    "Tidak diperkenankan membuka tab/aplikasi lain selama ujian",
    "Klik tombol 'Simpan & Lanjutkan' untuk menyimpan jawaban sebelum pindah soal",
    "Anda dapat menavigasi antar soal dengan mengklik nomor soal di panel navigasi",
  ];

  const examSummary = [
    {
      category: 'TWK',
      fullName: 'Tes Wawasan Kebangsaan',
      numQuestions: 30,
      passingGrade: 65,
      maxScore: 150,
      description: 'Benar: +5 poin | Salah/Kosong: 0 poin',
    },
    {
      category: 'TIU',
      fullName: 'Tes Intelegensia Umum',
      numQuestions: 35,
      passingGrade: 80,
      maxScore: 175,
      description: 'Benar: +5 poin | Salah/Kosong: 0 poin',
    },
    {
      category: 'TKP',
      fullName: 'Tes Karakteristik Pribadi',
      numQuestions: 45,
      passingGrade: 166,
      maxScore: 225,
      description: 'Bobot nilai 1-5 per opsi (tidak ada jawaban salah)',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#0060AF] mb-2">
            Tata Tertib & Informasi Ujian
          </h1>
          <p className="text-gray-600">
            Harap baca dengan seksama sebelum memulai ujian
          </p>
        </div>

        {/* Rules Card */}
        <Card className="border-2 border-[#0060AF]">
          <CardHeader className="bg-[#0060AF] text-white">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-6 h-6" />
              <CardTitle>Tata Tertib Ujian</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {rules.map((rule, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#0060AF] text-white rounded-full flex items-center justify-center font-semibold">
                    {index + 1}
                  </div>
                  <p className="text-[#333333] pt-1">{rule}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Exam Summary Table */}
        <Card className="border-2 border-gray-200">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100">
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#0060AF]" />
              <CardTitle className="text-[#0060AF]">Ringkasan Soal & Penilaian</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#0060AF] hover:bg-[#0060AF]">
                  <TableHead className="text-white font-semibold">Kategori</TableHead>
                  <TableHead className="text-white font-semibold">Nama Lengkap</TableHead>
                  <TableHead className="text-white font-semibold text-center">Jumlah Soal</TableHead>
                  <TableHead className="text-white font-semibold text-center">Passing Grade</TableHead>
                  <TableHead className="text-white font-semibold text-center">Skor Maksimal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {examSummary.map((item) => (
                  <TableRow key={item.category} className="hover:bg-blue-50">
                    <TableCell className="font-bold text-[#0060AF]">{item.category}</TableCell>
                    <TableCell className="text-[#333333]">{item.fullName}</TableCell>
                    <TableCell className="text-center font-semibold">{item.numQuestions}</TableCell>
                    <TableCell className="text-center font-semibold text-[#27AE60]">{item.passingGrade}</TableCell>
                    <TableCell className="text-center font-semibold">{item.maxScore}</TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-gray-100 font-bold hover:bg-gray-100">
                  <TableCell colSpan={2} className="text-[#0060AF]">TOTAL</TableCell>
                  <TableCell className="text-center">110</TableCell>
                  <TableCell className="text-center">311</TableCell>
                  <TableCell className="text-center">550</TableCell>
                </TableRow>
              </TableBody>
            </Table>

            {/* Scoring Details */}
            <div className="mt-6 grid md:grid-cols-3 gap-4">
              {examSummary.map((item) => (
                <div key={item.category} className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-bold text-[#0060AF] mb-1">{item.category}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="border-2 border-[#F2994A] bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex gap-3">
              <AlertCircle className="w-6 h-6 text-[#F2994A] flex-shrink-0" />
              <div className="space-y-2">
                <p className="font-semibold text-[#333333]">
                  Catatan Penting:
                </p>
                <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                  <li>Anda dinyatakan <strong>LULUS</strong> jika memenuhi <strong>SEMUA</strong> passing grade (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166)</li>
                  <li>Durasi total ujian: <strong>100 menit</strong> (tidak dapat di-pause)</li>
                  <li>Untuk soal TKP, tidak ada jawaban benar atau salah mutlak (sistem poin 1-5)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Time Info */}
        <Card className="border-2 border-[#27AE60] bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-[#27AE60]" />
                <div>
                  <p className="font-semibold text-[#333333]">Durasi Ujian</p>
                  <p className="text-2xl font-bold text-[#27AE60]">100 Menit</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-[#0060AF]" />
                <div>
                  <p className="font-semibold text-[#333333]">Total Soal</p>
                  <p className="text-2xl font-bold text-[#0060AF]">110 Soal</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Start Button */}
        <div className="flex justify-center pt-4">
          <Button
            onClick={onStartExam}
            className="bg-[#27AE60] hover:bg-[#229954] text-white font-bold text-lg px-12 py-8 rounded-lg shadow-lg transform transition hover:scale-105"
          >
            <CheckCircle2 className="w-6 h-6 mr-2" />
            Saya Sudah Membaca, Mulai Ujian
          </Button>
        </div>

        <div className="text-center text-sm text-gray-600">
          <p>Dengan klik tombol di atas, Anda menyatakan telah memahami tata tertib ujian</p>
        </div>
      </div>
    </div>
  );
}
