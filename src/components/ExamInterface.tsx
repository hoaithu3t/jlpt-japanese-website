import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Clock, ArrowLeft, ArrowRight, Flag, Bookmark, BookmarkCheck } from "lucide-react";

interface Question {
  id: string;
  type: 'vocabulary' | 'grammar' | 'reading' | 'listening';
  section: string;
  question: string;
  options: string[];
  correctAnswer: number;
  word?: string;
  reading?: string;
  meaning?: string;
}

interface ExamInterfaceProps {
  examId: string;
  onFinishExam: (results: any) => void;
  onBackToList: () => void;
}

// Sample exam questions
const sampleQuestions: Question[] = [
  {
    id: "q1",
    type: "vocabulary",
    section: "Vocabulary - Reading",
    question: "次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。\n\n昨日は友達と一緒に映画を（　　）。",
    options: ["1. 見ました", "2. 見えました", "3. 見られました", "4. 見せました"],
    correctAnswer: 0,
    word: "見る",
    reading: "みる",
    meaning: "to see, to watch"
  },
  {
    id: "q2", 
    type: "vocabulary",
    section: "Vocabulary - Reading",
    question: "次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。\n\n毎朝７時に（　　）います。",
    options: ["1. 起きて", "2. 起こして", "3. 起きれて", "4. 起こられて"],
    correctAnswer: 0,
    word: "起きる",
    reading: "おきる", 
    meaning: "to wake up, to get up"
  },
  {
    id: "q3",
    type: "grammar",
    section: "Grammar",
    question: "次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つ選びなさい。\n\n田中さんは日本語（　　）上手です。",
    options: ["1. を", "2. が", "3. に", "4. で"],
    correctAnswer: 1
  },
  {
    id: "q4",
    type: "reading",
    section: "Reading Comprehension", 
    question: "次の文章を読んで、質問に答えなさい。\n\n私は毎日学校に行きます。学校で友達と話したり、勉強したりします。今日は数学のテストがありました。とても難しかったです。\n\n質問：今日は何がありましたか。",
    options: ["1. 友達と話しました", "2. 数学のテストがありました", "3. 学校に行きました", "4. 勉強しました"],
    correctAnswer: 1
  }
];

export function ExamInterface({ examId, onFinishExam, onBackToList }: ExamInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [timeLeft, setTimeLeft] = useState(6300); // 105 minutes in seconds
  const [markedWords, setMarkedWords] = useState<Set<string>>(new Set());
  const [showConfirmFinish, setShowConfirmFinish] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Auto submit when time runs out
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, answerIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const handleMarkWord = (question: Question) => {
    if (question.word) {
      const newMarked = new Set(markedWords);
      if (markedWords.has(question.word)) {
        newMarked.delete(question.word);
      } else {
        newMarked.add(question.word);
      }
      setMarkedWords(newMarked);
    }
  };

  const handleFinishExam = () => {
    const score = calculateScore();
    const results = {
      examId,
      answers,
      score,
      totalQuestions: sampleQuestions.length,
      timeUsed: 6300 - timeLeft,
      markedWords: Array.from(markedWords),
      date: new Date().toISOString()
    };
    
    onFinishExam(results);
  };

  const calculateScore = () => {
    let correct = 0;
    sampleQuestions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / sampleQuestions.length) * 180); // JLPT scoring out of 180
  };

  const currentQ = sampleQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / sampleQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Header */}
      <div className="sticky top-0 z-50 bg-card border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={onBackToList}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Trở về
              </Button>
              <div>
                <h3 className="font-medium">JLPT N5 - Tháng 12, 2024</h3>
                <p className="text-sm text-muted-foreground">
                  Câu {currentQuestion + 1} / {sampleQuestions.length}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-mono">{formatTime(timeLeft)}</span>
              </div>
              <Button 
                variant="destructive" 
                onClick={() => setShowConfirmFinish(true)}
              >
                <Flag className="h-4 w-4 mr-2" />
                Nộp bài
              </Button>
            </div>
          </div>
          
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Question Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">{currentQ.section}</Badge>
                    {currentQ.word && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleMarkWord(currentQ)}
                        className={markedWords.has(currentQ.word) ? "text-yellow-600" : ""}
                      >
                        {markedWords.has(currentQ.word) ? (
                          <BookmarkCheck className="h-4 w-4" />
                        ) : (
                          <Bookmark className="h-4 w-4" />
                        )}
                      </Button>
                    )}
                  </div>
                  <Badge variant="outline">
                    {currentQuestion + 1} / {sampleQuestions.length}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="bg-muted/30 p-6 rounded-lg">
                  <p className="whitespace-pre-line leading-relaxed">
                    {currentQ.question}
                  </p>
                </div>
                
                <RadioGroup
                  value={answers[currentQ.id]?.toString()}
                  onValueChange={(value) => handleAnswerChange(currentQ.id, parseInt(value))}
                >
                  {currentQ.options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted/50">
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                
                {currentQ.word && (
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Thông tin từ vựng:</h4>
                    <div className="space-y-1 text-sm">
                      <p><span className="font-medium">Từ:</span> {currentQ.word}</p>
                      <p><span className="font-medium">Đọc:</span> {currentQ.reading}</p>
                      <p><span className="font-medium">Nghĩa:</span> {currentQ.meaning}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-32">
              <CardHeader>
                <CardTitle className="text-lg">Điều hướng</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-5 gap-2">
                  {sampleQuestions.map((_, index) => (
                    <Button
                      key={index}
                      variant={index === currentQuestion ? "default" : answers[sampleQuestions[index].id] !== undefined ? "secondary" : "outline"}
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={() => setCurrentQuestion(index)}
                    >
                      {index + 1}
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Đã trả lời:</span>
                    <span className="font-medium">{Object.keys(answers).length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Còn lại:</span>
                    <span className="font-medium">{sampleQuestions.length - Object.keys(answers).length}</span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    disabled={currentQuestion === 0}
                    onClick={() => setCurrentQuestion(prev => prev - 1)}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    disabled={currentQuestion === sampleQuestions.length - 1}
                    onClick={() => setCurrentQuestion(prev => prev + 1)}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Confirm Finish Dialog */}
      {showConfirmFinish && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Xác nhận nộp bài</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Bạn có chắc chắn muốn nộp bài không? Bạn sẽ không thể quay lại chỉnh sửa sau khi nộp.</p>
              <div className="text-sm text-muted-foreground">
                <p>Đã trả lời: {Object.keys(answers).length} / {sampleQuestions.length} câu</p>
                <p>Thời gian còn lại: {formatTime(timeLeft)}</p>
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setShowConfirmFinish(false)}
                  className="flex-1"
                >
                  Hủy
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleFinishExam}
                  className="flex-1"
                >
                  Nộp bài
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}