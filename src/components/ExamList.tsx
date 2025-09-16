import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, Users, Trophy } from "lucide-react";

interface ExamListProps {
  onStartExam: (examId: string) => void;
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
  }
];

export function ExamList({ onStartExam }: ExamListProps) {
  const levels = ["N5", "N4", "N3", "N2", "N1"];
  
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="mb-4">Đề Thi JLPT Chính Thức</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tập hợp đầy đủ các đề thi JLPT chính thức từ những năm gần đây. 
          Luyện tập với đề thi thực tế để chuẩn bị tốt nhất cho kỳ thi.
        </p>
      </div>

      {levels.map(level => {
        const levelExams = examData.filter(exam => exam.level === level);
        if (levelExams.length === 0) return null;

        return (
          <div key={level} className="space-y-4">
            <div className="flex items-center space-x-3">
              <Badge 
                variant="secondary" 
                className={`text-white ${levelExams[0].color} px-4 py-2`}
              >
                {level}
              </Badge>
              <h3>Level {level}</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {levelExams.map((exam) => (
                <Card key={exam.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{exam.year}</Badge>
                      {exam.completed && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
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
                          <Calendar className="h-4 w-4 text-muted-foreground" />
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
        );
      })}
    </div>
  );
}