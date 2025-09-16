import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Trophy, Clock, Target, BookOpen, TrendingUp, Star } from "lucide-react";

interface ExamResultsProps {
  results: {
    examId: string;
    score: number;
    totalQuestions: number;
    timeUsed: number;
    markedWords: string[];
    date: string;
    answers: { [key: string]: number };
  };
  onBackToList: () => void;
  onViewVocabulary: () => void;
}

export function ExamResults({ results, onBackToList, onViewVocabulary }: ExamResultsProps) {
  const { score, totalQuestions, timeUsed, markedWords } = results;
  
  const percentage = Math.round((score / 180) * 100);
  const correctAnswers = Math.round((score / 180) * totalQuestions);
  
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getScoreLevel = (score: number) => {
    if (score >= 150) return { level: "Xuất sắc", color: "bg-green-500", description: "Kết quả rất tốt! Bạn đã sẵn sàng cho kỳ thi thật." };
    if (score >= 120) return { level: "Tốt", color: "bg-blue-500", description: "Kết quả khá tốt. Hãy ôn tập thêm một chút." };
    if (score >= 90) return { level: "Đạt", color: "bg-yellow-500", description: "Bạn đã đạt điểm tối thiểu. Cần cố gắng thêm." };
    return { level: "Chưa đạt", color: "bg-red-500", description: "Cần ôn tập thêm nhiều để cải thiện kết quả." };
  };

  const scoreInfo = getScoreLevel(score);

  const recommendations = [
    "Ôn tập lại những từ vựng đã đánh dấu",
    "Luyện thêm phần ngữ pháp N5",
    "Thực hành đọc hiểu với các bài đọc ngắn",
    "Luyện nghe với tài liệu âm thanh cơ bản"
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-500" />
            <h1 className="mb-2">Kết Quả Bài Thi</h1>
            <p className="text-muted-foreground">JLPT N5 - Tháng 12, 2024</p>
          </div>

          {/* Score Overview */}
          <Card className="text-center">
            <CardHeader>
              <Badge 
                variant="secondary" 
                className={`${scoreInfo.color} text-white mx-auto w-fit`}
              >
                {scoreInfo.level}
              </Badge>
              <CardTitle className="text-4xl">
                {score}/180
              </CardTitle>
              <p className="text-muted-foreground">{scoreInfo.description}</p>
            </CardHeader>
            
            <CardContent>
              <div className="mb-6">
                <Progress value={percentage} className="h-4" />
                <p className="text-sm text-muted-foreground mt-2">{percentage}% điểm số</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <Target className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-2xl font-semibold">{correctAnswers}</p>
                  <p className="text-sm text-muted-foreground">Câu đúng</p>
                </div>
                
                <div className="text-center">
                  <Clock className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <p className="text-2xl font-semibold">{formatTime(timeUsed)}</p>
                  <p className="text-sm text-muted-foreground">Thời gian</p>
                </div>
                
                <div className="text-center">
                  <BookOpen className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
                  <p className="text-2xl font-semibold">{markedWords.length}</p>
                  <p className="text-sm text-muted-foreground">Từ đánh dấu</p>
                </div>
                
                <div className="text-center">
                  <Star className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                  <p className="text-2xl font-semibold">{percentage}%</p>
                  <p className="text-sm text-muted-foreground">Độ chính xác</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Detailed Analysis */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Phân Tích Chi Tiết</span>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Từ vựng - Đọc</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={85} className="w-20 h-2" />
                      <span className="text-sm text-muted-foreground">85%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Ngữ pháp</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={70} className="w-20 h-2" />
                      <span className="text-sm text-muted-foreground">70%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Đọc hiểu</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={65} className="w-20 h-2" />
                      <span className="text-sm text-muted-foreground">65%</span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span>Nghe hiểu</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={60} className="w-20 h-2" />
                      <span className="text-sm text-muted-foreground">60%</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <p className="font-medium mb-2">Điểm mạnh:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Từ vựng cơ bản tốt</li>
                    <li>• Hiragana và Katakana thành thạo</li>
                  </ul>
                </div>

                <div>
                  <p className="font-medium mb-2">Cần cải thiện:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Ngữ pháp cấu trúc câu</li>
                    <li>• Kỹ năng nghe hiểu</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Gợi Ý Học Tập</span>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mt-0.5">
                        {index + 1}
                      </div>
                      <p className="text-sm">{rec}</p>
                    </div>
                  ))}
                </div>

                {markedWords.length > 0 && (
                  <div className="pt-4 border-t">
                    <p className="font-medium mb-2">Từ vựng cần ôn:</p>
                    <div className="flex flex-wrap gap-2">
                      {markedWords.slice(0, 5).map((word, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {word}
                        </Badge>
                      ))}
                      {markedWords.length > 5 && (
                        <Badge variant="outline" className="text-xs">
                          +{markedWords.length - 5} từ khác
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                <Button 
                  className="w-full mt-4" 
                  onClick={onViewVocabulary}
                  disabled={markedWords.length === 0}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Ôn tập từ vựng đã đánh dấu
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={onBackToList}>
              Quay về danh sách đề thi
            </Button>
            <Button size="lg" variant="outline">
              Thi lại đề này
            </Button>
            <Button size="lg" variant="outline">
              Xem đáp án chi tiết
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}