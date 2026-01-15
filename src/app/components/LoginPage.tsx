import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Button } from '@/app/components/ui/button';
import { Shield } from 'lucide-react';

interface LoginPageProps {
  onLogin: (nik: string, name: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [nik, setNik] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nik && password) {
      // For demo purposes, we'll use a mock name
      onLogin(nik, 'Peserta Simulasi');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-[#0060AF] p-4 rounded-full">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-[#333333] mb-2">
            Simulasi CAT CPNS 2024
          </h1>
          <p className="text-gray-600">
            Sistem Computer Assisted Test - Badan Kepegawaian Negara
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Login Form */}
          <Card className="border-2 border-[#0060AF]">
            <CardHeader>
              <CardTitle className="text-[#0060AF]">Login Peserta</CardTitle>
              <CardDescription>
                Masukkan data Anda untuk memulai simulasi ujian
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nik">NIK (Nomor Induk Kependudukan)</Label>
                  <Input
                    id="nik"
                    type="text"
                    placeholder="Masukkan NIK 16 digit"
                    value={nik}
                    onChange={(e) => setNik(e.target.value)}
                    maxLength={16}
                    className="border-gray-300"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Nomor Peserta / Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Masukkan nomor peserta"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border-gray-300"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full bg-[#0060AF] hover:bg-[#004d8f] text-white font-semibold py-6"
                >
                  Login
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Exam Info */}
          <Card className="border-2 border-gray-200 bg-gradient-to-br from-white to-blue-50">
            <CardHeader>
              <CardTitle className="text-[#333333]">Informasi Simulasi Ujian</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-[#0060AF] mb-2">Nama Ujian</h3>
                <p className="text-[#333333]">SKD (Seleksi Kompetensi Dasar) CPNS 2024</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-[#0060AF] mb-2">Durasi Ujian</h3>
                <p className="text-[#333333] text-2xl font-bold">100 Menit</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-[#0060AF] mb-2">Jumlah Soal</h3>
                <p className="text-[#333333] text-2xl font-bold">110 Soal</p>
                <div className="mt-3 space-y-1 text-sm text-gray-600">
                  <p>• TWK (Wawasan Kebangsaan): 30 soal</p>
                  <p>• TIU (Intelegensia Umum): 35 soal</p>
                  <p>• TKP (Karakteristik Pribadi): 45 soal</p>
                </div>
              </div>

              <div className="bg-[#0060AF] text-white p-3 rounded-lg text-center text-sm">
                <p className="font-semibold">Pastikan koneksi internet stabil</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer Note */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Platform Simulasi - Bukan Ujian Resmi BKN</p>
        </div>
      </div>
    </div>
  );
}
