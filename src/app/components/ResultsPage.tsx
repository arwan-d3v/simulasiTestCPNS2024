import { useMemo } from 'react';
import { Question, Answer } from '@/app/App';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { CheckCircle2, XCircle, TrendingUp, Award } from 'lucide-react';

interface ResultsPageProps {
  questions: Question[];
  answers: Map<number, Answer>;
  participantName: string;
}

interface CategoryScore {
  category: string;
  fullName: string;
  score: number;
  maxScore: number;
  passingGrade: number;
  passed: boolean;
  answeredCount: number;
  totalQuestions: number;
}

export function ResultsPage({ questions, answers, participantName }: ResultsPageProps) {
  // Calculate scores
  const scores = useMemo(() => {
    const twkQuestions = questions.filter(q => q.type === 'TWK');
    const tiuQuestions = questions.filter(q => q.type === 'TIU');
    const tkpQuestions = questions.filter(q => q.type === 'TKP');

    // TWK Scoring: Check correct answers
    let twkScore = 0;
    let twkAnswered = 0;
    twkQuestions.forEach(q => {
      const answer = answers.get(q.id);
      if (answer?.selectedOption) {
        twkAnswered++;
        const selectedOpt = q.options.find(opt => opt.value === answer.selectedOption);
        if (selectedOpt?.isCorrect) {
          twkScore += 5; // +5 for correct
        }
      }
    });

    // TIU Scoring: Check correct answers
    let tiuScore = 0;
    let tiuAnswered = 0;
    tiuQuestions.forEach(q => {
      const answer = answers.get(q.id);
      if (answer?.selectedOption) {
        tiuAnswered++;
        const selectedOpt = q.options.find(opt => opt.value === answer.selectedOption);
        if (selectedOpt?.isCorrect) {
          tiuScore += 5; // +5 for correct
        }
      }
    });

    // TKP Scoring: Based on option scores (1-5)
    let tkpScore = 0;
    let tkpAnswered = 0;
    tkpQuestions.forEach(q => {
      const answer = answers.get(q.id);
      if (answer?.selectedOption) {
        tkpAnswered++;
        const option = q.options.find(opt => opt.value === answer.selectedOption);
        if (option?.score) {
          tkpScore += option.score;
        }
      }
    });

    const categoryScores: CategoryScore[] = [
      {
        category: 'TWK',
        fullName: 'Tes Wawasan Kebangsaan',
        score: twkScore,
        maxScore: 150,
        passingGrade: 65,
        passed: twkScore >= 65,
        answeredCount: twkAnswered,
        totalQuestions: 30,
      },
      {
        category: 'TIU',
        fullName: 'Tes Intelegensia Umum',
        score: tiuScore,
        maxScore: 175,
        passingGrade: 80,
        passed: tiuScore >= 80,
        answeredCount: tiuAnswered,
        totalQuestions: 35,
      },
      {
        category: 'TKP',
        fullName: 'Tes Karakteristik Pribadi',
        score: tkpScore,
        maxScore: 225,
        passingGrade: 166,
        passed: tkpScore >= 166,
        answeredCount: tkpAnswered,
        totalQuestions: 45,
      },
    ];

    const totalScore = twkScore + tiuScore + tkpScore;
    const totalMaxScore = 550;
    const overallPassed = categoryScores.every(cat => cat.passed);

    return {
      categories: categoryScores,
      totalScore,
      totalMaxScore,
      overallPassed,
    };
  }, [questions, answers]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-[#0060AF] mb-2">
            Hasil Simulasi CAT CPNS 2024
          </h1>
          <p className="text-gray-600">
            Peserta: <strong>{participantName}</strong>
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Tanggal: {new Date().toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        {/* Overall Status Card */}
        <Card className={`border-4 ${scores.overallPassed ? 'border-[#27AE60] bg-green-50' : 'border-[#EB5757] bg-red-50'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center gap-4 py-6">
              {scores.overallPassed ? (
                <>
                  <CheckCircle2 className="w-20 h-20 text-[#27AE60]" />
                  <div>
                    <h2 className="text-4xl font-bold text-[#27AE60] mb-2">LULUS SKD</h2>
                    <p className="text-lg text-gray-700">
                      Selamat! Anda memenuhi seluruh ambang batas nilai
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-20 h-20 text-[#EB5757]" />
                  <div>
                    <h2 className="text-4xl font-bold text-[#EB5757] mb-2">TIDAK LULUS</h2>
                    <p className="text-lg text-gray-700">
                      Anda belum memenuhi seluruh ambang batas nilai
                    </p>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Total Score Summary */}
        <Card className="border-2 border-[#0060AF]">
          <CardHeader className="bg-[#0060AF] text-white">
            <div className="flex items-center gap-2">
              <Award className="w-6 h-6" />
              <CardTitle>Total Skor SKD</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Total Skor Anda</p>
                <p className="text-5xl font-bold text-[#0060AF]">{scores.totalScore}</p>
              </div>
              <div className="text-4xl text-gray-400">/</div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Skor Maksimal</p>
                <p className="text-5xl font-bold text-gray-400">{scores.totalMaxScore}</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-6">
              <div className="h-6 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0060AF] to-[#27AE60] transition-all duration-500 flex items-center justify-end pr-3"
                  style={{ width: `${(scores.totalScore / scores.totalMaxScore) * 100}%` }}
                >
                  <span className="text-xs font-semibold text-white">
                    {((scores.totalScore / scores.totalMaxScore) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Scores Table */}
        <Card className="border-2 border-gray-200">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-[#0060AF]" />
              <CardTitle className="text-[#0060AF]">Rincian Skor Per Kategori</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#0060AF] hover:bg-[#0060AF]">
                  <TableHead className="text-white font-semibold">Kategori</TableHead>
                  <TableHead className="text-white font-semibold">Nama Tes</TableHead>
                  <TableHead className="text-white font-semibold text-center">Soal Dijawab</TableHead>
                  <TableHead className="text-white font-semibold text-center">Skor Anda</TableHead>
                  <TableHead className="text-white font-semibold text-center">Skor Maksimal</TableHead>
                  <TableHead className="text-white font-semibold text-center">Ambang Batas</TableHead>
                  <TableHead className="text-white font-semibold text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scores.categories.map((cat) => (
                  <TableRow key={cat.category} className="hover:bg-blue-50">
                    <TableCell className="font-bold text-[#0060AF]">{cat.category}</TableCell>
                    <TableCell className="text-[#333333]">{cat.fullName}</TableCell>
                    <TableCell className="text-center">
                      <span className="font-semibold">{cat.answeredCount}</span>
                      <span className="text-gray-500"> / {cat.totalQuestions}</span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-2xl font-bold text-[#0060AF]">{cat.score}</span>
                    </TableCell>
                    <TableCell className="text-center text-gray-500 font-semibold">
                      {cat.maxScore}
                    </TableCell>
                    <TableCell className="text-center font-semibold text-[#F2994A]">
                      {cat.passingGrade}
                    </TableCell>
                    <TableCell className="text-center">
                      {cat.passed ? (
                        <div className="inline-flex items-center gap-1 bg-[#27AE60] text-white px-3 py-1 rounded-full font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          Memenuhi
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1 bg-[#EB5757] text-white px-3 py-1 rounded-full font-semibold">
                          <XCircle className="w-4 h-4" />
                          Tidak Memenuhi
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {/* Category Score Cards */}
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              {scores.categories.map((cat) => (
                <Card key={cat.category} className={`border-2 ${cat.passed ? 'border-[#27AE60]' : 'border-[#EB5757]'}`}>
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <h3 className="font-bold text-lg text-[#0060AF] mb-2">{cat.category}</h3>
                      <div className="mb-3">
                        <span className="text-3xl font-bold text-[#333333]">{cat.score}</span>
                        <span className="text-gray-500"> / {cat.maxScore}</span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-3">
                        <div
                          className={`h-full transition-all duration-500 ${
                            cat.passed ? 'bg-[#27AE60]' : 'bg-[#EB5757]'
                          }`}
                          style={{ width: `${(cat.score / cat.maxScore) * 100}%` }}
                        />
                      </div>
                      <div className="text-sm text-gray-600">
                        Ambang Batas: <strong>{cat.passingGrade}</strong>
                      </div>
                      {cat.score >= cat.passingGrade ? (
                        <div className="mt-2 text-[#27AE60] font-semibold text-sm">
                          +{cat.score - cat.passingGrade} di atas ambang batas
                        </div>
                      ) : (
                        <div className="mt-2 text-[#EB5757] font-semibold text-sm">
                          {cat.passingGrade - cat.score} di bawah ambang batas
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="space-y-3 text-sm text-gray-700">
              <p className="font-semibold text-[#0060AF]">Catatan Penting:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Hasil ini adalah simulasi dan <strong>bukan hasil resmi</strong> dari BKN</li>
                <li>Soal dan jawaban dalam simulasi ini dibuat untuk keperluan latihan dan pembelajaran</li>
                <li>Kelulusan SKD ditentukan dengan memenuhi <strong>SEMUA</strong> ambang batas (TWK ≥ 65, TIU ≥ 80, TKP ≥ 166)</li>
                <li>Untuk TKP, setiap opsi memiliki bobot nilai 1-5 (tidak ada jawaban salah mutlak)</li>
                <li>Untuk TWK dan TIU, jawaban benar mendapat +5 poin, salah/kosong mendapat 0 poin</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-gray-600 pb-6">
          <p className="mb-2">Platform Simulasi CAT CPNS 2024 - High-Fidelity Prototype</p>
          <p>Dikembangkan sesuai standar BKN untuk keperluan latihan</p>
        </div>
      </div>
    </div>
  );
}