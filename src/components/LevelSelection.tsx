import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { BookOpen, Clock, Users, Trophy, ArrowRight } from "lucide-react";

interface LevelSelectionProps {
  onSelectLevel: (level: string) => void;
}

const levelData = [
  {
    level: "N5",
    title: "JLPT N5 - Cơ Bản",
    description: "Dành cho người mới bắt đầu học tiếng Nhật. Kiểm tra kiến thức cơ bản về từ vựng, ngữ pháp và Kanji.",
    color: "bg-green-500",
    borderColor: "border-green-200",
    bgColor: "bg-green-50",
    duration: "105 phút",
    questions: 120,
    examCount: 2,
    difficulty: "Dễ",
    vocabularyCount: "800 từ",
    kanjiCount: "100 ký tự"
  },
  {
    level: "N4", 
    title: "JLPT N4 - Sơ Cấp",
    description: "Kiểm tra khả năng hiểu và sử dụng tiếng Nhật ở mức độ sơ cấp trong các tình huống hàng ngày.",
    color: "bg-blue-500",
    borderColor: "border-blue-200", 
    bgColor: "bg-blue-50",
    duration: "125 phút",
    questions: 135,
    examCount: 2,
    difficulty: "Trung bình",
    vocabularyCount: "1.500 từ",
    kanjiCount: "300 ký tự"
  },
  {
    level: "N3",
    title: "JLPT N3 - Trung Cấp",
    description: "Kiểm tra khả năng hiểu tiếng Nhật được sử dụng trong các tình huống hàng ngày ở mức độ nhất định.",
    color: "bg-yellow-500",
    borderColor: "border-yellow-200",
    bgColor: "bg-yellow-50", 
    duration: "140 phút",
    questions: 145,
    examCount: 2,
    difficulty: "Khó",
    vocabularyCount: "3.750 từ",
    kanjiCount: "650 ký tự"
  },
  {
    level: "N2",
    title: "JLPT N2 - Trung Cấp Cao",
    description: "Kiểm tra khả năng hiểu tiếng Nhật được sử dụng trong các tình huống hàng ngày và nhiều tình huống khác nhau.",
    color: "bg-orange-500",
    borderColor: "border-orange-200",
    bgColor: "bg-orange-50",
    duration: "155 phút", 
    questions: 160,
    examCount: 2,
    difficulty: "Rất khó",
    vocabularyCount: "6.000 từ",
    kanjiCount: "1.000 ký tự"
  },
  {
    level: "N1",
    title: "JLPT N1 - Cao Cấp",
    description: "Kiểm tra khả năng hiểu tiếng Nhật được sử dụng trong nhiều tình huống khác nhau ở mức độ cao.",
    color: "bg-red-500",
    borderColor: "border-red-200",
    bgColor: "bg-red-50",
    duration: "170 phút",
    questions: 175,
    examCount: 2, 
    difficulty: "Cực khó",
    vocabularyCount: "10.000 từ",
    kanjiCount: "2.000 ký tự"
  }
];

export function LevelSelection({ onSelectLevel }: LevelSelectionProps) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="mb-4">Chọn Cấp Độ JLPT</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Chọn cấp độ JLPT phù hợp với trình độ của bạn để bắt đầu luyện tập với các đề thi chính thức.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {levelData.map((level) => (
          <Card 
            key={level.level} 
            className={`hover:shadow-lg transition-all duration-300 cursor-pointer group ${level.borderColor} border-2 hover:border-opacity-60`}
            onClick={() => onSelectLevel(level.level)}
          >
            <CardHeader className={`${level.bgColor} rounded-t-lg`}>
              <div className="flex items-center justify-between">
                <Badge className={`text-white ${level.color} px-3 py-1 text-sm`}>
                  {level.level}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {level.examCount} đề thi
                </Badge>
              </div>
              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                {level.title}
              </CardTitle>
              <CardDescription className="text-sm">
                {level.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{level.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span>{level.questions} câu</span>
                </div>
                <div className="col-span-2">
                  <Badge variant="outline" className="text-xs">
                    {level.difficulty}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Từ vựng:</span>
                  <span>{level.vocabularyCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Kanji:</span>
                  <span>{level.kanjiCount}</span>
                </div>
              </div>
              
              <Button 
                className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                variant="outline"
              >
                Chọn cấp độ này
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Information Section */}
      <div className="bg-muted/30 rounded-lg p-6 mt-8">
        <div className="text-center mb-6">
          <h3 className="mb-2">Thông Tin Về Các Cấp Độ JLPT</h3>
          <p className="text-muted-foreground text-sm">
            JLPT được chia thành 5 cấp độ từ N5 (dễ nhất) đến N1 (khó nhất)
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
            <h4 className="mb-1">Đề Thi Chính Thức</h4>
            <p className="text-muted-foreground">
              Tất cả đề thi đều được lấy từ các kỳ thi JLPT chính thức
            </p>
          </div>
          <div className="text-center">
            <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <h4 className="mb-1">Thời Gian Thực Tế</h4>
            <p className="text-muted-foreground">
              Luyện tập với thời gian giống như kỳ thi thực tế
            </p>
          </div>
          <div className="text-center">
            <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <h4 className="mb-1">Chấm Điểm Chuẩn</h4>
            <p className="text-muted-foreground">
              Hệ thống chấm điểm theo tiêu chuẩn JLPT chính thức
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}