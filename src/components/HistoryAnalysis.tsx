import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { Trophy, TrendingUp, Calendar, Target, BookOpen, Clock, Star, AlertCircle } from "lucide-react";

interface HistoryAnalysisProps {
  onViewVocabulary: () => void;
}

// Sample historical data
const examHistory = [
  { date: "2024-12-01", exam: "N5 Jul 2024", score: 142, level: "N5", time: 95 },
  { date: "2024-12-05", exam: "N4 Jul 2024", score: 98, level: "N4", time: 118 },
  { date: "2024-12-10", exam: "N5 Dec 2023", score: 156, level: "N5", time: 87 },
  { date: "2024-12-15", exam: "N5 Dec 2024", score: 165, level: "N5", time: 82 }
];

const progressData = [
  { month: "Tháng 9", n5: 125, n4: 0, n3: 0 },
  { month: "Tháng 10", n5: 142, n4: 85, n3: 0 },
  { month: "Tháng 11", n5: 156, n4: 98, n3: 72 },
  { month: "Tháng 12", n5: 165, n4: 112, n3: 89 }
];

const sectionPerformance = [
  { section: "Từ vựng", score: 85, color: "#3b82f6" },
  { section: "Ngữ pháp", score: 70, color: "#10b981" },
  { section: "Đọc hiểu", score: 65, color: "#f59e0b" },
  { section: "Nghe hiểu", score: 60, color: "#ef4444" }
];

const levelDistribution = [
  { name: "N5", value: 8, color: "#22c55e" },
  { name: "N4", value: 3, color: "#3b82f6" },
  { name: "N3", value: 1, color: "#f59e0b" },
  { name: "N2", value: 0, color: "#ef4444" },
  { name: "N1", value: 0, color: "#8b5cf6" }
];

const recommendations = [
  {
    title: "Tăng cường nghe hiểu",
    description: "Điểm nghe hiểu của bạn thấp nhất. Hãy luyện tập thêm với audio N4-N5.",
    priority: "high",
    icon: <AlertCircle className="h-4 w-4" />
  },
  {
    title: "Ôn tập ngữ pháp N4",
    description: "Kết quả ngữ pháp N4 chưa ổn định. Cần ôn lại các cấu trúc cơ bản.",
    priority: "medium",
    icon: <BookOpen className="h-4 w-4" />
  },
  {
    title: "Thử thách level N3",
    description: "Bạn đã đạt kết quả tốt ở N4. Hãy thử sức với đề N3.",
    priority: "low",
    icon: <Target className="h-4 w-4" />
  }
];

export function HistoryAnalysis({ onViewVocabulary }: HistoryAnalysisProps) {
  const totalExams = examHistory.length;
  const averageScore = Math.round(examHistory.reduce((sum, exam) => sum + exam.score, 0) / totalExams);
  const bestScore = Math.max(...examHistory.map(exam => exam.score));
  const improvement = examHistory.length > 1 
    ? examHistory[examHistory.length - 1].score - examHistory[0].score 
    : 0;

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-blue-200 bg-blue-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="mb-2">Phân Tích Lịch Sử Học Tập</h1>
            <p className="text-muted-foreground">
              Theo dõi tiến độ và nhận gợi ý cá nhân hóa dựa trên kết quả của bạn
            </p>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tổng số bài thi</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{totalExams}</div>
                <p className="text-xs text-muted-foreground">bài đã hoàn thành</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Điểm trung bình</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{averageScore}</div>
                <p className="text-xs text-muted-foreground">/ 180 điểm</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Điểm cao nhất</CardTitle>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{bestScore}</div>
                <p className="text-xs text-muted-foreground">cá nhân tốt nhất</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cải thiện</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">+{improvement}</div>
                <p className="text-xs text-muted-foreground">điểm so với đầu</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Progress Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Tiến Độ Theo Thời Gian</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={progressData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 180]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="n5" stroke="#22c55e" strokeWidth={2} name="N5" />
                    <Line type="monotone" dataKey="n4" stroke="#3b82f6" strokeWidth={2} name="N4" />
                    <Line type="monotone" dataKey="n3" stroke="#f59e0b" strokeWidth={2} name="N3" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Section Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Hiệu Suất Theo Phần</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={sectionPerformance} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="section" type="category" width={80} />
                    <Tooltip />
                    <Bar dataKey="score" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Exams */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Lịch Sử Bài Thi Gần Đây</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {examHistory.slice().reverse().map((exam, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Badge 
                          variant="secondary" 
                          className={`text-white ${
                            exam.level === 'N5' ? 'bg-green-500' : 
                            exam.level === 'N4' ? 'bg-blue-500' : 'bg-yellow-500'
                          }`}
                        >
                          {exam.level}
                        </Badge>
                        <div>
                          <p className="font-medium">{exam.exam}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(exam.date).toLocaleDateString('vi-VN')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{exam.score}/180</p>
                        <p className="text-sm text-muted-foreground">{exam.time} phút</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Level Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Phân Bố Bài Thi</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={levelDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {levelDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {levelDistribution.map((level, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: level.color }}
                        />
                        <span>{level.name}</span>
                      </div>
                      <span className="font-medium">{level.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500" />
                <span>Gợi Ý Cá Nhân Hóa</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.map((rec, index) => (
                  <div 
                    key={index} 
                    className={`border rounded-lg p-4 ${getPriorityColor(rec.priority)}`}
                  >
                    <div className="flex items-start space-x-3">
                      <Badge 
                        variant="secondary" 
                        className={`${getPriorityBadge(rec.priority)} text-white`}
                      >
                        {rec.priority === 'high' ? 'Cao' : rec.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                      </Badge>
                      {rec.icon}
                    </div>
                    <h4 className="font-medium mt-2 mb-1">{rec.title}</h4>
                    <p className="text-sm text-muted-foreground">{rec.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={onViewVocabulary}>
              <BookOpen className="h-4 w-4 mr-2" />
              Xem từ vựng đã đánh dấu
            </Button>
            <Button size="lg" variant="outline">
              <Target className="h-4 w-4 mr-2" />
              Đặt mục tiêu mới
            </Button>
            <Button size="lg" variant="outline">
              <TrendingUp className="h-4 w-4 mr-2" />
              Xem báo cáo chi tiết
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}