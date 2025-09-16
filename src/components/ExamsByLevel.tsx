import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, Users, Trophy, ArrowLeft, BookOpen, Target } from "lucide-react";

interface ExamsByLevelProps {
  level: string;
  onStartExam: (examId: string) => void;
  onBackToLevels: () => void;
}

const examData = [
  {
    id: "2024-12-n5",
    year: "2024",
    month: "Tháng 12",
    level: "N5",
    title: "JLPT N5 - Tháng 12, 2024",
    description: "Đề thi JLPT N5 chính thức năm 2024",
    duration: "105 phút",
    questions: 120,
    participants: 1250,
    difficulty: "Dễ",
    color: "bg-green-500",
    completed: false,
    score: null
  },
  {
    id: "2024-07-n5",
    year: "2024", 
    month: "Tháng 7",
    level: "N5",
    title: "JLPT N5 - Tháng 7, 2024",
    description: "Đề thi JLPT N5 chính thức năm 2024",
    duration: "105 phút",
    questions: 120,
    participants: 980,
    difficulty: "Dễ",
    color: "bg-green-500",
    completed: true,
    score: 142
  },
  {
    id: "2023-12-n5",
    year: "2023",
    month: "Tháng 12",
    level: "N5", 
    title: "JLPT N5 - Tháng 12, 2023",
    description: "Đề thi JLPT N5 chính thức năm 2023",
    duration: "105 phút",
    questions: 120,
    participants: 1100,
    difficulty: "Dễ",
    color: "bg-green-500",
    completed: false,
    score: null
  },
  {
    id: "2024-12-n4",
    year: "2024",
    month: "Tháng 12", 
    level: "N4",
    title: "JLPT N4 - Tháng 12, 2024",
    description: "Đề thi JLPT N4 chính thức năm 2024",
    duration: "125 phút",
    questions: 135,
    participants: 850,
    difficulty: "Trung bình",
    color: "bg-blue-500",
    completed: false,
    score: null
  },
  {
    id: "2024-07-n4",
    year: "2024",
    month: "Tháng 7",
    level: "N4", 
    title: "JLPT N4 - Tháng 7, 2024",
    description: "Đề thi JLPT N4 chính thức năm 2024",
    duration: "125 phút",
    questions: 135,
    participants: 720,
    difficulty: "Trung bình", 
    color: "bg-blue-500",
    completed: true,
    score: 98
  },
  {
    id: "2023-12-n4",
    year: "2023",
    month: "Tháng 12",
    level: "N4",
    title: "JLPT N4 - Tháng 12, 2023", 
    description: "Đề thi JLPT N4 chính thức năm 2023",
    duration: "125 phút",
    questions: 135,
    participants: 920,
    difficulty: "Trung bình",
    color: "bg-blue-500",
    completed: true,
    score: 125
  },
  {
    id: "2024-12-n3",
    year: "2024",
    month: "Tháng 12",
    level: "N3",
    title: "JLPT N3 - Tháng 12, 2024", 
    description: "Đề thi JLPT N3 chính thức năm 2024",
    duration: "140 phút",
    questions: 145,
    participants: 650,
    difficulty: "Khó",
    color: "bg-yellow-500",
    completed: false,
    score: null
  },
  {
    id: "2024-07-n3",
    year: "2024",
    month: "Tháng 7",
    level: "N3",
    title: "JLPT N3 - Tháng 7, 2024",
    description: "Đề thi JLPT N3 chính thức năm 2024", 
    duration: "140 phút",
    questions: 145,
    participants: 580,
    difficulty: "Khó",
    color: "bg-yellow-500",
    completed: true,
    score: 87
  },
  {
    id: "2023-12-n3",
    year: "2023",
    month: "Tháng 12",
    level: "N3",
    title: "JLPT N3 - Tháng 12, 2023",
    description: "Đề thi JLPT N3 chính thức năm 2023",
    duration: "140 phút", 
    questions: 145,
    participants: 730,
    difficulty: "Khó",
    color: "bg-yellow-500",
    completed: false,
    score: null
  },
  {
    id: "2024-12-n2",
    year: "2024",
    month: "Tháng 12",
    level: "N2",
    title: "JLPT N2 - Tháng 12, 2024",
    description: "Đề thi JLPT N2 chính thức năm 2024",
    duration: "155 phút",
    questions: 160,
    participants: 480,
    difficulty: "Rất khó",
    color: "bg-orange-500",
    completed: false,
    score: null
  },
  {
    id: "2024-07-n2", 
    year: "2024",
    month: "Tháng 7",
    level: "N2",
    title: "JLPT N2 - Tháng 7, 2024",
    description: "Đề thi JLPT N2 chính thức năm 2024",
    duration: "155 phút",
    questions: 160,
    participants: 420,
    difficulty: "Rất khó",
    color: "bg-orange-500",
    completed: true,
    score: 156
  },
  {
    id: "2024-12-n1",
    year: "2024",
    month: "Tháng 12",
    level: "N1",
    title: "JLPT N1 - Tháng 12, 2024",
    description: "Đề thi JLPT N1 chính thức năm 2024",
    duration: "170 phút",
    questions: 175,
    participants: 320,
    difficulty: "Cực khó",
    color: "bg-red-500", 
    completed: false,
    score: null
  },
  {
    id: "2024-07-n1",
    year: "2024",
    month: "Tháng 7", 
    level: "N1",
    title: "JLPT N1 - Tháng 7, 2024",
    description: "Đề thi JLPT N1 chính thức năm 2024",
    duration: "170 phút",
    questions: 175,
    participants: 280,
    difficulty: "Cực khó",
    color: "bg-red-500",
    completed: false,
    score: null
  }
];

const levelInfo = {
  N5: {
    color: "bg-green-500",
    borderColor: "border-green-200",
    bgColor: "bg-green-50",
    name: "Cơ Bản",
    passingScore: 80
  },
  N4: {
    color: "bg-blue-500", 
    borderColor: "border-blue-200",
    bgColor: "bg-blue-50",
    name: "Sơ Cấp",
    passingScore: 90
  },
  N3: {
    color: "bg-yellow-500",
    borderColor: "border-yellow-200", 
    bgColor: "bg-yellow-50",
    name: "Trung Cấp",
    passingScore: 95
  },
  N2: {
    color: "bg-orange-500",
    borderColor: "border-orange-200",
    bgColor: "bg-orange-50",
    name: "Trung Cấp Cao", 
    passingScore: 90
  },
  N1: {
    color: "bg-red-500",
    borderColor: "border-red-200",
    bgColor: "bg-red-50",
    name: "Cao Cấp",
    passingScore: 100
  }
};

export function ExamsByLevel({ level, onStartExam, onBackToLevels }: ExamsByLevelProps) {
  const levelExams = examData.filter(exam => exam.level === level);
  const currentLevelInfo = levelInfo[level as keyof typeof levelInfo];
  
  const completedExams = levelExams.filter(exam => exam.completed);
  const averageScore = completedExams.length > 0 
    ? Math.round(completedExams.reduce((sum, exam) => sum + (exam.score || 0), 0) / completedExams.length)
    : 0;

  return (
    <div className="space-y-8">
      {/* Header with back button */}
      <div className="flex items-center space-x-4">
        <Button 
          variant="outline" 
          onClick={onBackToLevels}
          className="flex items-center space-x-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại</span>
        </Button>
        
        <div className="flex items-center space-x-3">
          <Badge className={`text-white ${currentLevelInfo.color} px-4 py-2 text-lg`}>
            {level}
          </Badge>
          <div>
            <h2>JLPT {level} - {currentLevelInfo.name}</h2>
            <p className="text-muted-foreground">
              {levelExams.length} đề thi có sẵn
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className={`${currentLevelInfo.bgColor} rounded-lg p-6 ${currentLevelInfo.borderColor} border`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-medium text-primary">{levelExams.length}</div>
            <p className="text-sm text-muted-foreground">Tổng đề thi</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-medium text-primary">{completedExams.length}</div>
            <p className="text-sm text-muted-foreground">Đã hoàn thành</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-medium text-primary">{averageScore}</div>
            <p className="text-sm text-muted-foreground">Điểm trung bình</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-medium text-primary">{currentLevelInfo.passingScore}</div>
            <p className="text-sm text-muted-foreground">Điểm đậu</p>
          </div>
        </div>
      </div>

      {/* Exam List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3>Danh Sách Đề Thi</h3>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Target className="h-4 w-4" />
            <span>Sắp xếp theo năm mới nhất</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {levelExams
            .sort((a, b) => {
              if (a.year !== b.year) return parseInt(b.year) - parseInt(a.year);
              return a.month.includes("12") ? -1 : 1;
            })
            .map((exam) => (
              <Card key={exam.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{exam.year}</Badge>
                    {exam.completed && (
                      <Badge 
                        variant="secondary" 
                        className={`${exam.score && exam.score >= currentLevelInfo.passingScore 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                        }`}
                      >
                        <Trophy className="h-3 w-3 mr-1" />
                        {exam.score}/180
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{exam.title}</CardTitle>
                  <CardDescription>{exam.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{exam.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                        <span>{exam.questions} câu</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{exam.participants} thí sinh</span>
                      </div>
                      <div>
                        <Badge variant="outline" className="text-xs">
                          {exam.difficulty}
                        </Badge>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      onClick={() => onStartExam(exam.id)}
                      variant={exam.completed ? "outline" : "default"}
                    >
                      {exam.completed ? "Thi lại" : "Bắt đầu thi"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-muted/30 rounded-lg p-6">
        <div className="text-center mb-4">
          <h3 className="mb-2">Gợi Ý Luyện Tập</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="mb-2">📚 Chuẩn bị trước thi:</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Ôn tập từ vựng và ngữ pháp trước khi làm bài</li>
              <li>• Làm đề thi cũ trước để làm quen với cấu trúc</li>
              <li>• Luyện tập quản lý thời gian</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-2">🎯 Trong khi thi:</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Đọc kỹ đề bài trước khi trả lời</li>
              <li>• Đánh dấu từ vựng khó để ôn tập sau</li>
              <li>• Để lại thời gian kiểm tra lại bài</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}