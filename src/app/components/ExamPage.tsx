import { useState } from 'react';
import { Question, Answer } from '@/app/App';
import { Button } from '@/app/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Label } from '@/app/components/ui/label';
import { Checkbox } from '@/app/components/ui/checkbox';
import { Card, CardContent } from '@/app/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/app/components/ui/alert-dialog';
import { Clock, User, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

interface ExamPageProps {
  questions: Question[];
  answers: Map<number, Answer>;
  currentQuestionIndex: number;
  setCurrentQuestionIndex: (index: number) => void;
  onAnswerQuestion: (questionId: number, selectedOption: string, isDoubtful: boolean) => void;
  onFinishExam: () => void;
  timeRemaining: number;
  participantName: string;
}

export function ExamPage({
  questions,
  answers,
  currentQuestionIndex,
  setCurrentQuestionIndex,
  onAnswerQuestion,
  onFinishExam,
  timeRemaining,
  participantName,
}: ExamPageProps) {
  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers.get(currentQuestion.id);
  
  const [selectedOption, setSelectedOption] = useState(currentAnswer?.selectedOption || '');
  const [isDoubtful, setIsDoubtful] = useState(currentAnswer?.isDoubtful || false);

  // Format time as HH:MM:SS
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Timer color based on remaining time
  const getTimerColor = () => {
    if (timeRemaining <= 300) return 'text-[#EB5757]'; // Red if <= 5 minutes
    return 'text-[#27AE60]'; // Green otherwise
  };

  // Get question status color
  const getQuestionStatusColor = (questionId: number) => {
    const answer = answers.get(questionId);
    if (!answer) return 'bg-[#EB5757] hover:bg-[#d64545] text-white'; // Unanswered - Red
    if (answer.isDoubtful) return 'bg-[#F2994A] hover:bg-[#e08839] text-white'; // Doubtful - Yellow
    return 'bg-[#27AE60] hover:bg-[#229954] text-white'; // Answered - Green
  };

  // Check if question is current
  const isCurrentQuestion = (index: number) => {
    return index === currentQuestionIndex;
  };

  // Update state when changing questions
  const handleQuestionChange = (newIndex: number) => {
    // Save current answer before changing
    if (selectedOption) {
      onAnswerQuestion(currentQuestion.id, selectedOption, isDoubtful);
    }
    
    // Load new question
    setCurrentQuestionIndex(newIndex);
    const newQuestion = questions[newIndex];
    const newAnswer = answers.get(newQuestion.id);
    setSelectedOption(newAnswer?.selectedOption || '');
    setIsDoubtful(newAnswer?.isDoubtful || false);
  };

  const handleSaveAndNext = () => {
    if (selectedOption) {
      onAnswerQuestion(currentQuestion.id, selectedOption, isDoubtful);
    }
    
    if (currentQuestionIndex < questions.length - 1) {
      handleQuestionChange(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      handleQuestionChange(currentQuestionIndex - 1);
    }
  };

  // Calculate progress
  const answeredCount = Array.from(answers.values()).filter(a => a.selectedOption).length;

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header - Sticky */}
      <div className="sticky top-0 z-10 bg-[#0060AF] text-white px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between max-w-[1440px] mx-auto">
          {/* Left: Logo & Participant Info */}
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 rounded">
              <img 
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect fill='%230060AF' width='40' height='40'/%3E%3Ctext x='20' y='26' font-family='Arial' font-size='20' font-weight='bold' fill='white' text-anchor='middle'%3EBKN%3C/text%3E%3C/svg%3E"
                alt="BKN Logo"
                className="w-10 h-10"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="font-semibold">{participantName}</span>
              </div>
              <p className="text-sm text-blue-100">Simulasi SKD CPNS 2024</p>
            </div>
          </div>

          {/* Right: Timer */}
          <div className="flex items-center gap-3 bg-white text-[#333333] px-6 py-3 rounded-lg shadow-md">
            <Clock className="w-6 h-6 text-[#0060AF]" />
            <div>
              <p className="text-xs text-gray-600">Sisa Waktu</p>
              <p className={`text-2xl font-bold ${getTimerColor()}`}>
                {formatTime(timeRemaining)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side - Question Area (70%) */}
        <div className="flex-[7] overflow-y-auto p-6 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            {/* Question Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="bg-[#0060AF] text-white px-4 py-2 rounded-lg font-bold">
                    {currentQuestion.type}
                  </span>
                  <h2 className="text-2xl font-bold text-[#333333]">
                    Soal No. {currentQuestion.id}
                  </h2>
                </div>
                <div className="text-sm text-gray-600">
                  Soal {currentQuestion.id} dari {questions.length}
                </div>
              </div>
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#27AE60] transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <Card className="mb-6 border-2 border-gray-200">
              <CardContent className="pt-6">
                <p className="text-lg leading-relaxed text-[#333333]">
                  {currentQuestion.text}
                </p>
              </CardContent>
            </Card>

            {/* Answer Options */}
            <Card className="mb-6 border-2 border-blue-100">
              <CardContent className="pt-6">
                <RadioGroup value={selectedOption} onValueChange={setSelectedOption}>
                  <div className="space-y-4">
                    {currentQuestion.options.map((option) => (
                      <div
                        key={option.value}
                        className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                          selectedOption === option.value
                            ? 'bg-blue-50 border-[#0060AF]'
                            : 'bg-white border-gray-200 hover:border-blue-300'
                        }`}
                        onClick={() => setSelectedOption(option.value)}
                      >
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label
                          htmlFor={option.value}
                          className="flex-1 text-base cursor-pointer text-[#333333]"
                        >
                          <span className="font-semibold mr-2">{option.label}.</span>
                          {option.text || `Pilihan jawaban ${option.label}`}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Doubtful Checkbox */}
            <div className="mb-6 flex items-center gap-2 p-4 bg-yellow-50 border-2 border-[#F2994A] rounded-lg">
              <Checkbox
                id="doubtful"
                checked={isDoubtful}
                onCheckedChange={(checked) => setIsDoubtful(checked as boolean)}
              />
              <Label htmlFor="doubtful" className="text-[#333333] cursor-pointer font-semibold">
                Tandai soal ini sebagai Ragu-ragu
              </Label>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                variant="outline"
                className="border-2 border-gray-300 text-[#333333] px-6 py-6"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Kembali
              </Button>

              <div className="flex gap-3">
                {currentQuestionIndex === questions.length - 1 ? (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button className="bg-[#EB5757] hover:bg-[#d64545] text-white px-8 py-6 font-semibold">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Selesai Ujian
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Konfirmasi Selesai Ujian</AlertDialogTitle>
                        <AlertDialogDescription>
                          Anda telah menjawab {answeredCount} dari {questions.length} soal.
                          <br /><br />
                          Apakah Anda yakin ingin mengakhiri ujian? Setelah dikonfirmasi, Anda tidak dapat mengubah jawaban.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Batal</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={onFinishExam}
                          className="bg-[#EB5757] hover:bg-[#d64545]"
                        >
                          Ya, Selesai Ujian
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                ) : (
                  <Button
                    onClick={handleSaveAndNext}
                    disabled={!selectedOption}
                    className="bg-[#0060AF] hover:bg-[#004d8f] text-white px-8 py-6 font-semibold"
                  >
                    Simpan & Lanjutkan
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Navigation Grid (30%) */}
        <div className="flex-[3] bg-white border-l-2 border-gray-200 overflow-y-auto">
          <div className="p-6 sticky top-0 bg-white border-b-2 border-gray-200">
            <h3 className="font-bold text-[#0060AF] text-lg mb-2">Navigasi Soal</h3>
            <div className="text-sm text-gray-600 mb-4">
              <p><strong>{answeredCount}</strong> / {questions.length} Soal Terjawab</p>
            </div>
            
            {/* Legend */}
            <div className="space-y-2 text-xs mb-4 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#27AE60] rounded"></div>
                <span>Sudah dijawab</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#F2994A] rounded"></div>
                <span>Ragu-ragu</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-[#EB5757] rounded"></div>
                <span>Belum dijawab</span>
              </div>
            </div>
          </div>

          {/* Question Grid */}
          <div className="p-6">
            {/* TWK Section */}
            <div className="mb-6">
              <h4 className="font-semibold text-sm text-[#0060AF] mb-3">TWK (1-30)</h4>
              <div className="grid grid-cols-5 gap-2">
                {questions.slice(0, 30).map((q, index) => (
                  <button
                    key={q.id}
                    onClick={() => handleQuestionChange(index)}
                    className={`
                      aspect-square rounded font-semibold text-sm transition-all
                      ${isCurrentQuestion(index) ? 'ring-4 ring-[#0060AF] ring-offset-2 scale-110' : ''}
                      ${getQuestionStatusColor(q.id)}
                    `}
                  >
                    {q.id}
                  </button>
                ))}
              </div>
            </div>

            {/* TIU Section */}
            <div className="mb-6">
              <h4 className="font-semibold text-sm text-[#0060AF] mb-3">TIU (31-65)</h4>
              <div className="grid grid-cols-5 gap-2">
                {questions.slice(30, 65).map((q, index) => (
                  <button
                    key={q.id}
                    onClick={() => handleQuestionChange(index + 30)}
                    className={`
                      aspect-square rounded font-semibold text-sm transition-all
                      ${isCurrentQuestion(index + 30) ? 'ring-4 ring-[#0060AF] ring-offset-2 scale-110' : ''}
                      ${getQuestionStatusColor(q.id)}
                    `}
                  >
                    {q.id}
                  </button>
                ))}
              </div>
            </div>

            {/* TKP Section */}
            <div className="mb-6">
              <h4 className="font-semibold text-sm text-[#0060AF] mb-3">TKP (66-110)</h4>
              <div className="grid grid-cols-5 gap-2">
                {questions.slice(65, 110).map((q, index) => (
                  <button
                    key={q.id}
                    onClick={() => handleQuestionChange(index + 65)}
                    className={`
                      aspect-square rounded font-semibold text-sm transition-all
                      ${isCurrentQuestion(index + 65) ? 'ring-4 ring-[#0060AF] ring-offset-2 scale-110' : ''}
                      ${getQuestionStatusColor(q.id)}
                    `}
                  >
                    {q.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}