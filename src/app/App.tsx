import { useState, useEffect } from 'react';
import { LoginPage } from '@/app/components/LoginPage';
import { RulesPage } from '@/app/components/RulesPage';
import { ExamPage } from '@/app/components/ExamPage';
import { ResultsPage } from '@/app/components/ResultsPage';
import { getAllQuestions } from '@/app/data/questions-data';

export type QuestionType = 'TWK' | 'TIU' | 'TKP';

export interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options: { label: string; value: string; text?: string; isCorrect?: boolean; score?: number }[];
}

export interface Answer {
  questionId: number;
  selectedOption: string;
  isDoubtful: boolean;
}

export type Page = 'login' | 'rules' | 'exam' | 'results';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [participantName, setParticipantName] = useState('');
  const [participantNIK, setParticipantNIK] = useState('');
  const [questions] = useState<Question[]>(getAllQuestions());
  const [answers, setAnswers] = useState<Map<number, Answer>>(new Map());
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(6000); // 100 minutes in seconds
  const [examStarted, setExamStarted] = useState(false);

  // Timer logic
  useEffect(() => {
    if (!examStarted || currentPage !== 'exam') return;

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Auto submit when time runs out
          setCurrentPage('results');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examStarted, currentPage]);

  const handleLogin = (nik: string, name: string) => {
    setParticipantNIK(nik);
    setParticipantName(name);
    setCurrentPage('rules');
  };

  const handleStartExam = () => {
    setExamStarted(true);
    setCurrentPage('exam');
  };

  const handleAnswerQuestion = (questionId: number, selectedOption: string, isDoubtful: boolean) => {
    const newAnswers = new Map(answers);
    newAnswers.set(questionId, { questionId, selectedOption, isDoubtful });
    setAnswers(newAnswers);
  };

  const handleFinishExam = () => {
    setCurrentPage('results');
  };

  return (
    <div className="size-full bg-white">
      {currentPage === 'login' && (
        <LoginPage onLogin={handleLogin} />
      )}
      {currentPage === 'rules' && (
        <RulesPage onStartExam={handleStartExam} />
      )}
      {currentPage === 'exam' && (
        <ExamPage
          questions={questions}
          answers={answers}
          currentQuestionIndex={currentQuestionIndex}
          setCurrentQuestionIndex={setCurrentQuestionIndex}
          onAnswerQuestion={handleAnswerQuestion}
          onFinishExam={handleFinishExam}
          timeRemaining={timeRemaining}
          participantName={participantName}
        />
      )}
      {currentPage === 'results' && (
        <ResultsPage
          questions={questions}
          answers={answers}
          participantName={participantName}
        />
      )}
    </div>
  );
}